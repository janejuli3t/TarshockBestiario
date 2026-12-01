#!/usr/bin/env python3
"""Gera os enfeites do site a partir das imagens em imgs/: o ícone da aba
(favicon) e a fita marcadora de página.

Os dois nascem de arquivos com fundo branco ou com sobra em volta. O trabalho
aqui é recortar o que interessa, devolver a transparência e gravar no tamanho
em que o site usa, para o navegador não ter que redimensionar nada.

Uso (na raiz do projeto):  python3 scripts/gerar-icones.py
Requer: Pillow
"""
import math
import random
from collections import deque
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "imgs"
ASSETS = RAIZ / "src" / "assets"
PUBLICO = RAIZ / "public"

ICONE = "Tw3_icon_monsters.png"
FITA = "Red Bookmark PNG & SVG Design For T-Shirts.png"

COURO = (51, 32, 15)      # o marrom da capa do livro, para o ícone do iPhone


def recortar_vazio(img: Image.Image, margem: int = 0) -> Image.Image:
    """Corta a sobra transparente em volta, deixando a margem pedida."""
    caixa = img.getchannel("A").point(lambda v: 255 if v > 8 else 0).getbbox()
    if not caixa:
        return img
    e, t, d, b = caixa
    return img.crop((max(0, e - margem), max(0, t - margem),
                     min(img.width, d + margem), min(img.height, b + margem)))


def em_quadrado(img: Image.Image, lado: int, folga: float = 0.06, fundo=None) -> Image.Image:
    """Centra a imagem num quadrado, deixando uma folga proporcional em volta."""
    util = round(lado * (1 - 2 * folga))
    fator = min(util / img.width, util / img.height)
    menor = img.resize((max(1, round(img.width * fator)), max(1, round(img.height * fator))), Image.LANCZOS)
    tela = Image.new("RGBA", (lado, lado), (*fundo, 255) if fundo else (0, 0, 0, 0))
    tela.alpha_composite(menor, ((lado - menor.width) // 2, (lado - menor.height) // 2))
    return tela


def sem_fundo(img: Image.Image, limite: int = 244) -> Image.Image:
    """Devolve a imagem com o fundo fora, seja ele transparência ou branco.

    Se o arquivo já tem transparência de verdade, é ela que vale e não há nada a
    fazer. Só quando o fundo é branco chapado (um JPEG, por exemplo) é que ele
    precisa ser achado e recortado, do jeito descrito abaixo.

    O branco é achado por alagamento a partir da borda, e não por cor: assim o
    branco que está *dentro* do desenho (o ponto do costurado, por exemplo)
    continua lá. No fim a máscara encolhe um pixel, para não sobrar o halo claro
    que o JPEG deixa na borda, e leva meio pixel de borrão para não serrilhar.
    """
    if img.mode in ("RGBA", "LA") and min(img.getchannel("A").getdata()) < 250:
        pronta = img.convert("RGBA")
        # a borda do PNG ainda traz meio pixel claro do fundo em que foi
        # recortado: a máscara encolhe um fio e ele sai junto
        pronta.putalpha(pronta.getchannel("A").filter(ImageFilter.MinFilter(3)))
        return pronta

    img = img.convert("RGB")
    px = img.load()
    larg, alt = img.size
    claro = lambda x, y: min(px[x, y]) >= limite

    fora = bytearray(larg * alt)
    fila = deque()
    for x in range(larg):
        for y in (0, alt - 1):
            if claro(x, y) and not fora[y * larg + x]:
                fora[y * larg + x] = 1
                fila.append((x, y))
    for y in range(alt):
        for x in (0, larg - 1):
            if claro(x, y) and not fora[y * larg + x]:
                fora[y * larg + x] = 1
                fila.append((x, y))
    while fila:
        x, y = fila.popleft()
        for vx, vy in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
            if 0 <= vx < larg and 0 <= vy < alt and not fora[vy * larg + vx] and claro(vx, vy):
                fora[vy * larg + vx] = 1
                fila.append((vx, vy))

    alfa = Image.frombytes("L", (larg, alt), bytes(0 if f else 255 for f in fora))
    alfa = alfa.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(0.5))
    saida = img.convert("RGBA")
    saida.putalpha(alfa)
    return saida


def gerar_favicon() -> None:
    icone = recortar_vazio(Image.open(ORIGEM / ICONE).convert("RGBA"))
    PUBLICO.mkdir(exist_ok=True)
    # a aba do navegador: fundo transparente, que serve em tema claro e escuro
    em_quadrado(icone, 96).save(PUBLICO / "favicon.png")
    # o atalho do iPhone não aceita transparência: vai sobre o couro da capa
    em_quadrado(icone, 180, folga=0.14, fundo=COURO).convert("RGB").save(PUBLICO / "apple-touch-icon.png")
    for nome in ("favicon.png", "apple-touch-icon.png"):
        arq = PUBLICO / nome
        print(f"public/{nome}  {Image.open(arq).size[0]}px  {arq.stat().st_size // 1024} kB")


def tecido(largura, altura, escala, rng):
    """O brilho de um pano de fita, como um fator multiplicador (1.0 = sem mudança).

    Três coisas somadas. Os fios da urdidura, que correm no comprimento e fazem
    o canelado fino que se vê de perto. A trama, que cruza e quebra o canelado
    para ele não virar listra de impressora. E, por cima das duas, o brilho: a
    fita não é chapada porque o pano não é plano — ele pega a luz de um lado e
    some no outro.

    Os períodos estão em pixels do tamanho FINAL, multiplicados pela escala do
    desenho. Um fio de meio pixel no fim não é um fio: é um cinza parelho.
    """
    urdidura = 3.4 * escala
    trama = 4.2 * escala
    grao = [[rng.uniform(0.955, 1.045) for _ in range(largura // escala + 2)]
            for _ in range(altura // escala + 2)]
    linhas = []
    for y in range(altura):
        linha = []
        for x in range(largura):
            t = x / (largura - 1)
            # brilho ao longo da largura: a dobra viva perto do terço esquerdo
            luz = 0.62 + 0.46 * math.exp(-((t - 0.32) / 0.27) ** 2) + 0.14 * math.exp(-((t - 0.80) / 0.20) ** 2)
            luz -= 0.20 * t ** 3                                   # a borda direita cai na sombra
            fio = 1 + 0.11 * math.sin(x * 2 * math.pi / urdidura)
            cruz = 1 + 0.055 * math.sin(y * 2 * math.pi / trama + x * 0.9 / escala)
            linha.append(max(0.08, luz * fio * cruz) * grao[y // escala][x // escala])
        linhas.append(linha)
    return linhas


def costurar(fita, escala, rng):
    """O ponto branco que corre pelas duas bordas da fita, como no original."""
    larg, alt = fita.size
    pontos = Image.new("L", (larg, alt), 0)
    d = ImageDraw.Draw(pontos)
    passo = round(3.2 * escala)
    for x in (round(2.6 * escala), larg - round(2.6 * escala)):
        for y in range(round(1.5 * escala), alt, passo):
            d.line((x, y, x, y + round(1.8 * escala)), fill=215, width=max(1, round(escala * 0.8)))
    pontos = pontos.filter(ImageFilter.GaussianBlur(escala * 0.3))
    linha = Image.new("RGBA", (larg, alt), (236, 222, 198, 255))
    linha.putalpha(ImageChops.multiply(pontos, fita.getchannel("A")))
    fita.alpha_composite(linha)


def ponta_em_v(alfa, profundidade):
    """Corta a ponta da fita em V, como se tivesse sido cortada na tesoura."""
    larg, alt = alfa.size
    fundo = round(alt - profundidade * larg)
    ImageDraw.Draw(alfa).polygon(
        [(0, alt), (larg // 2, fundo), (larg, alt), (larg, alt + 2), (0, alt + 2)], fill=0
    )


def gerar_fita() -> None:
    """A fita marcadora: a cor do pano de imgs/, com o corpo que o pano não tem.

    A imagem de origem é uma fita chapada — um retângulo de uma cor só, com o
    costurado branco e um V raso embaixo. Na tela ela não lia como pano: lia
    como um retângulo vermelho. O que falta é o que uma foto de fita teria
    sozinha, e aqui é construído sobre a cor dela: o canelado do tecido, o
    brilho que corre pela largura, o ponto da costura, a ponta cortada em V de
    verdade, a curva de quem está pendurado e não colado, e a dobra por cima do
    corte da capa — é de lá que a fita sai, não do nada.

    O desenho é feito em quatro vezes o tamanho final e reduzido no fim, senão a
    curva serrilha; mas os fios do pano são medidos no tamanho final, senão
    somem na redução e a fita volta a ser um retângulo chapado.
    """
    rng = random.Random(7)
    origem = recortar_vazio(sem_fundo(Image.open(ORIGEM / FITA)))
    # a cor do pano: a mediana do que está bem dentro da fita, longe da costura
    miolo = origem.crop((origem.width // 3, origem.height // 3,
                         origem.width * 2 // 3, origem.height * 2 // 3)).convert("RGB")
    cores = sorted(miolo.getdata(), key=lambda c: c[0] * 299 + c[1] * 587 + c[2] * 114)
    pano = cores[len(cores) // 2]

    escala = 4
    larg, alt = 34 * escala, 128 * escala
    fita = Image.new("RGBA", (larg, alt), (*pano, 255))

    # ---- o pano: brilho, urdidura e trama
    brilho = tecido(larg, alt, escala, rng)
    px = fita.load()
    for y in range(alt):
        # a ponta, mais longe da luz da vela, fica um fio mais escura
        fundo = 1 - 0.1 * (y / alt) ** 2
        for x in range(larg):
            f = brilho[y][x] * fundo
            px[x, y] = (min(255, round(pano[0] * f)), min(255, round(pano[1] * f)),
                        min(255, round(pano[2] * f)), 255)

    costurar(fita, escala, rng)

    # ---- a dobra que passa por cima do corte da capa
    # a fita não começa no ar: ela vem de dentro do livro, dobra no canto de cima
    # da capa e cai sobre as páginas. A parte dobrada fica na sombra da própria
    # dobra, e o vinco é a linha clara onde o pano vira.
    dobra = round(alt * 0.085)
    for y in range(dobra + escala * 2):
        k = 0.38 + 0.47 * (y / dobra) if y < dobra else 1.0 + 0.3 * (1 - (y - dobra) / (escala * 2))
        for x in range(larg):
            r, g, b, a = px[x, y]
            px[x, y] = (min(255, round(r * k)), min(255, round(g * k)), min(255, round(b * k)), a)

    # ---- a ponta cortada em V e os cantos de cima arredondados pela dobra
    alfa = fita.getchannel("A")
    ponta_em_v(alfa, 0.55)
    d = ImageDraw.Draw(alfa)
    raio = round(larg * 0.3)
    d.rectangle((0, 0, raio, raio), fill=0)
    d.rectangle((larg - raio, 0, larg, raio), fill=0)
    d.pieslice((0, 0, raio * 2, raio * 2), 180, 270, fill=255)
    d.pieslice((larg - raio * 2, 0, larg, raio * 2), 270, 360, fill=255)
    fita.putalpha(alfa)

    # ---- a curva: pano pendurado não desce em linha reta
    folga = round(larg * 0.34)
    curvada = Image.new("RGBA", (larg + folga * 2, alt), (0, 0, 0, 0))
    for y in range(alt):
        t = y / (alt - 1)
        desvio = folga * (0.62 * math.sin(t * 2.6) - 0.3 * math.sin(t * 5.4))
        curvada.paste(fita.crop((0, y, larg, y + 1)), (folga + round(desvio), y))

    final = curvada.resize((curvada.width // escala, alt // escala), Image.LANCZOS)
    saida = ASSETS / "fita.webp"
    final.save(saida, "WEBP", quality=94, method=6)
    print(f"{saida.relative_to(RAIZ)}  {final.width}x{final.height}  {saida.stat().st_size // 1024} kB")


if __name__ == "__main__":
    gerar_favicon()
    gerar_fita()
