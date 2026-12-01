#!/usr/bin/env python3
"""Gera os sons de virar a página, em src/assets/som/.

São duas famílias, porque virar uma página e folhear o livro inteiro não soam
igual:

  virar-pagina — a virada com calma. Tem três camadas, na ordem em que a orelha
                 as ouve: o roçar (ruído filtrado descendo de agudo para médio,
                 que é o ar correndo entre duas folhas), os estalos (pulsos
                 secos, a fibra do papel cedendo) e a batida (um golpe grave e
                 curto, a folha assentando do outro lado).

  folhear      — quando as páginas passam depressa, uma atrás da outra. É curto
                 e seco: só o roçar, mais agudo e mais rápido, e um estalo ou
                 outro. Sem a batida, que não daria tempo de acontecer. Mais
                 baixo também, senão vira matraca.

Cada família tem três variações e o tocador sorteia; assim nenhuma virada soa
exatamente igual à anterior.

Para usar gravações de verdade no lugar da síntese: ponha os arquivos em sons/
com nome começando em "virar-pagina" ou em "folhear" (wav, mp3, m4a, ogg, opus,
flac). Havendo arquivos lá para uma família, o script só converte e normaliza
esses, e não sintetiza aquela família. Vários arquivos = várias variações.

Uso (na raiz do projeto):  python3 scripts/gerar-sons.py
Requer: ffmpeg (para fechar em mp3)
"""
import math
import random
import struct
import subprocess
import tempfile
import wave
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "sons"                      # gravações de verdade, se houver
DESTINO = RAIZ / "src" / "assets" / "som"
EXTENSOES = (".wav", ".mp3", ".m4a", ".ogg", ".opus", ".flac", ".webm")

TAXA = 32000        # agudo de papel não passa de ~12 kHz: 32 kHz basta
VARIACOES = 3

# duração (s) e acerto de volume de cada família.
# A virada vai por medida de sonoridade (loudnorm), que é o certo para um som
# com corpo. O folhear é curto demais para essa medida fazer sentido (ela pede
# meio segundo de som) e sairia com picos altos, então leva só um ganho fixo: a
# síntese já entrega o pico em 0,85 e isto o abaixa para perto de um quinto.
FAMILIAS = {
    "virar-pagina": {"duracao": 0.46, "ajuste": "loudnorm=I=-18:TP=-2"},
    "folhear": {"duracao": 0.20, "ajuste": "volume=0.18"},
}


def filtro_banda(amostras, centro_inicial, centro_final, ressonancia=0.7, etapas=2):
    """Filtro passa-banda cujo centro desce de uma frequência para outra.

    Deixar o centro cair durante o som é o que dá a sensação de movimento: o
    roçar começa sibilante (folha de pé, raspando) e termina abafado (folha
    deitada). É o filtro de variáveis de estado clássico, amostra por amostra.
    """
    baixo = banda = 0.0
    saida = []
    n = max(1, len(amostras) - 1)
    for i, x in enumerate(amostras):
        centro = centro_inicial + (centro_final - centro_inicial) * (i / n)
        f = 2 * math.sin(math.pi * centro / TAXA)
        baixo += f * banda
        alto = x - baixo - ressonancia * banda
        banda += f * alto
        saida.append(banda)
    return saida


def envelope(t, ataque, queda):
    """Sobe rápido até o ataque e decai depois; sempre entre 0 e 1."""
    if t < ataque:
        return (t / ataque) ** 1.6
    return math.exp(-(t - ataque) / queda)


def sintetizar(semente, rapido=False):
    r = random.Random(semente)
    duracao = FAMILIAS["folhear" if rapido else "virar-pagina"]["duracao"]
    n = int(TAXA * duracao)
    som = [0.0] * n

    # 1. o roçar: ruído moldado pelo filtro que desce
    ataque = r.uniform(0.012, 0.022) if rapido else r.uniform(0.045, 0.075)
    queda = r.uniform(0.045, 0.065) if rapido else r.uniform(0.085, 0.13)
    roçar = filtro_banda(
        [r.uniform(-1.0, 1.0) for _ in range(n)],
        r.uniform(3400, 4400) if rapido else r.uniform(2300, 3200),
        r.uniform(1100, 1500) if rapido else r.uniform(520, 760),
    )
    for i, v in enumerate(roçar):
        som[i] += 9.0 * v * envelope(i / TAXA, ataque, queda)

    if rapido:
        # um estalo ou dois, e nada de batida: a folha nem chega a assentar
        for _ in range(r.randint(1, 3)):
            inicio = int(TAXA * r.uniform(0.005, 0.09))
            comprimento = int(TAXA * r.uniform(0.003, 0.007))
            forca = r.uniform(0.08, 0.18)
            anterior = 0.0
            for k in range(comprimento):
                if inicio + k >= n:
                    break
                bruto = r.uniform(-1.0, 1.0)
                som[inicio + k] += forca * (bruto - anterior) * math.exp(-k / (TAXA * 0.003))
                anterior = bruto
        return acabar(som, n)

    # 2. os estalos: pulsos curtos e secos espalhados pelo meio do roçar
    for _ in range(r.randint(5, 9)):
        inicio = int(TAXA * r.uniform(0.03, 0.30))
        comprimento = int(TAXA * r.uniform(0.004, 0.011))
        forca = r.uniform(0.10, 0.26)
        anterior = 0.0
        for k in range(comprimento):
            if inicio + k >= n:
                break
            # a diferença entre ruídos vizinhos corta o grave: sobra o "tec"
            bruto = r.uniform(-1.0, 1.0)
            som[inicio + k] += forca * (bruto - anterior) * math.exp(-k / (TAXA * 0.004))
            anterior = bruto

    # 3. a batida: a folha assentando, grave e abafada
    inicio = int(TAXA * r.uniform(0.21, 0.29))
    base = r.uniform(96, 132)
    for k in range(n - inicio):
        t = k / TAXA
        corpo = math.sin(2 * math.pi * base * t) + 0.4 * math.sin(2 * math.pi * base * 2 * t)
        som[inicio + k] += 0.17 * corpo * math.exp(-t / 0.045)

    return acabar(som, n)


def acabar(som, n):
    """Achata os picos, normaliza e tira o clique das pontas."""
    som = [math.tanh(v * 1.4) for v in som]
    pico = max(abs(v) for v in som) or 1.0
    som = [v * 0.85 / pico for v in som]
    entrada, saida = int(TAXA * 0.004), int(TAXA * min(0.045, n / TAXA * 0.25))
    for k in range(entrada):
        som[k] *= k / entrada
    for k in range(saida):
        som[n - 1 - k] *= k / saida
    return som


def salvar_wav(caminho, som):
    with wave.open(str(caminho), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(TAXA)
        w.writeframes(b"".join(struct.pack("<h", int(max(-1.0, min(1.0, v)) * 32767)) for v in som))


def para_mp3(entrada, nome, ajuste="loudnorm=I=-18:TP=-2", aparar=False):
    DESTINO.mkdir(parents=True, exist_ok=True)
    saida = DESTINO / f"{nome}.mp3"
    subprocess.run(
        ["ffmpeg", "-y", "-loglevel", "error", "-i", str(entrada),
         "-ac", "1", "-ar", str(TAXA),
         # tira silêncio das pontas e deixa todas as variações no mesmo volume
         # só gravação de verdade precisa ter o silêncio da ponta cortado; cortar
         # o que o script sintetiza comeria o ataque macio e deixaria um clique
         "-af", (f"silenceremove=start_periods=1:start_threshold=-50dB,{ajuste}" if aparar else ajuste),
         "-codec:a", "libmp3lame", "-b:a", "96k", str(saida)],
        check=True,
    )
    print(f"{saida.relative_to(RAIZ)}  {saida.stat().st_size // 1024} kB")


if __name__ == "__main__":
    with tempfile.TemporaryDirectory() as tmp:
        for familia, ajuste in FAMILIAS.items():
            gravacoes = sorted(
                p for p in ORIGEM.glob(f"{familia}*") if p.suffix.lower() in EXTENSOES
            ) if ORIGEM.is_dir() else []

            if gravacoes:
                print(f"{familia}: usando as gravações de {ORIGEM.name}/")
                for i, arquivo in enumerate(gravacoes, start=1):
                    para_mp3(arquivo, f"{familia}-{i}", ajuste["ajuste"], aparar=True)
                continue

            rapido = familia == "folhear"
            for i in range(1, VARIACOES + 1):
                bruto = Path(tmp) / f"{familia}-{i}.wav"
                salvar_wav(bruto, sintetizar(semente=1000 + i, rapido=rapido))
                para_mp3(bruto, f"{familia}-{i}", ajuste["ajuste"])
