#!/usr/bin/env python3
"""Gera as pranchas (ilustrações) do bestiário a partir das imagens em imgs/.

Cada imagem vira um desenho em tinta preta. O arquivo final não tem fundo: o
que era branco sai transparente e o que era escuro sai como tinta cheia, com
todos os meios-tons entre um e outro. Assim o desenho assenta direto no papel
da página, sem precisar de `mix-blend-mode` no navegador (que o Chrome desliga
dentro de elementos girando em 3D, como a folha que vira, e aí a gravura virava
um retângulo branco no meio da página).

Todas as pranchas passam pelo mesmo filtro preto e branco (tons de cinza +
tinta neutra), para que o bestiário inteiro fique padronizado, não importa se a
origem é foto colorida, pintura digital ou desenho a caneta.

Uso (na raiz do projeto):  python3 scripts/gerar-pranchas.py
Requer: Pillow  (sudo apt install python3-pil  ou  pip install pillow)

Para adicionar uma criatura nova: coloque a imagem em imgs/ e acrescente uma
entrada em PRANCHAS abaixo. A chave deve ser igual ao `id` da criatura em
src/data/creatures.js.
"""
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "imgs"
DESTINO = RAIZ / "src" / "assets" / "creatures"

LARGURA_MAX = 900
TINTA = (24, 22, 20)      # preto da tinta (levíssimo calor, para não ficar digital)
PAPEL = (255, 255, 255)   # branco puro: some ao multiplicar sobre a página

# Opções por prancha (todas opcionais menos "arquivo"):
#   cru      — a imagem já está em preto e branco do jeito certo: só redimensiona e salva,
#              sem contraste, sem tinta, sem granulação. Aceita "inverter" junto; os
#              demais ajustes são ignorados.
#   recorte  — (esq, topo, dir, base) em pixels da imagem original; corta antes de tudo.
#   inverter — para imagens de traço claro sobre fundo preto: vira tinta escura no papel.
#   sobre    — a cor que a transparência assume: "papel" (o padrão) ou "preto". Recorte de
#              desenho de traço claro pede "preto" junto com "inverter": aí o vazio ao
#              redor da criatura vira papel em vez de uma mancha preta.
#   niveis   — (preto, branco): tudo abaixo de "preto" vira tinta cheia e tudo acima de
#              "branco" vira papel. Serve para limpar fundos sujos (xadrez de
#              transparência, papel acinzentado) e para separar bicho de cenário em fotos.
#              Sem "niveis", a prancha usa contraste automático.
#   suavizar — raio de desfoque antes do contraste; apaga granulado de foto ruidosa.
#   nitidez  — (raio, força) de máscara de nitidez; recupera textura depois dos níveis.
#   esmaecer — dissolve as bordas no papel; use para imagens com fundo escuro/opaco.
#   gama     — > 1 escurece os meios-tons, < 1 clareia (fotos escuras). 1.0 = sem ajuste.
PRANCHAS = {
    "crocman": {"arquivo": "crocman.png", "gama": 0.85},
    "mortalia": {"arquivo": "mortalia.jpeg", "gama": 1.0},
    # o PNG do Afogado tem o xadrez de transparência "chapado" nos pixels: níveis o apagam
    "afogado": {"arquivo": "afogado.png", "niveis": (0, 238)},
    # desenho a caneta fotografado: o papel acinzentado precisa voltar a ser branco
    "darko": {"arquivo": "darko.png", "niveis": (0, 220)},
    "rei-dos-ratos": {"arquivo": "rei-dos-ratos.png", "gama": 0.9},
    # estas quatro já vêm em preto e branco do Obsidian: qualquer ajuste as distorce.
    # as duas de traço claro vêm recortadas, sem fundo: o vazio entra como preto e o
    # negativo devolve a criatura em tinta sobre papel, sem moldura ao redor
    "escavador": {"arquivo": "escavador.png", "cru": True, "sobre": "preto", "inverter": True},
    "colgado": {"arquivo": "colgado.png", "cru": True, "sobre": "preto", "inverter": True},
    "ursos": {"arquivo": "ursos.png", "cru": True},
    "lobos": {"arquivo": "lobos.png", "cru": True},
}


def achatar(img: Image.Image, sobre: str = "papel") -> Image.Image:
    """Tira a transparência, pondo a imagem sobre papel (branco) ou sobre preto."""
    img = img.convert("RGBA")
    cor = (0, 0, 0, 255) if sobre == "preto" else (255, 255, 255, 255)
    return Image.alpha_composite(Image.new("RGBA", img.size, cor), img).convert("RGB")


def mascara_oval(tamanho, margem=0.16, suavidade=0.12) -> Image.Image:
    """Máscara branca no centro que esmaece até preto nas bordas."""
    w, h = tamanho
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).ellipse(
        (w * margem, h * margem, w * (1 - margem), h * (1 - margem)), fill=255
    )
    return m.filter(ImageFilter.GaussianBlur(min(w, h) * suavidade))


def aplicar_niveis(cinza: Image.Image, preto: int, branco: int) -> Image.Image:
    """Estica a faixa [preto, branco] para [0, 255]; o resto satura."""
    faixa = max(1, branco - preto)
    return cinza.point(
        lambda v: 0 if v <= preto else 255 if v >= branco else round(255 * (v - preto) / faixa)
    )


def gerar(
    nome,
    arquivo,
    cru=False,
    recorte=None,
    sobre="papel",
    inverter=False,
    niveis=None,
    suavizar=0.0,
    nitidez=None,
    esmaecer=False,
    gama=1.0,
) -> None:
    img = achatar(Image.open(ORIGEM / arquivo), sobre)
    if recorte:
        img = img.crop(recorte)
    if img.width > LARGURA_MAX:
        img = img.resize(
            (LARGURA_MAX, round(img.height * LARGURA_MAX / img.width)), Image.LANCZOS
        )
    elif img.width < 500:  # imagens pequenas: amplia um pouco para não ficarem minúsculas
        fator = 500 / img.width
        img = img.resize((500, round(img.height * fator)), Image.LANCZOS)
        if not (cru or suavizar):  # não afiar o que será desfocado nem o que vai cru
            img = img.filter(ImageFilter.UnsharpMask(radius=1.2, percent=60))

    if cru:
        # já está em preto e branco como deve ser: nada de contraste, tinta ou granulação.
        # "inverter" aqui é só o negativo exato, que devolve o traço claro como tinta.
        cinza = img.convert("L")
        salvar(nome, (ImageOps.invert(cinza) if inverter else cinza).convert("RGB"))
        return

    # filtro preto e branco: tudo vira tom de cinza antes de receber a tinta
    cinza = img.convert("L")
    if suavizar:
        cinza = cinza.filter(ImageFilter.GaussianBlur(suavizar))
    if nitidez:
        cinza = cinza.filter(ImageFilter.UnsharpMask(radius=nitidez[0], percent=nitidez[1]))
    cinza = aplicar_niveis(cinza, *niveis) if niveis else ImageOps.autocontrast(cinza, cutoff=1)
    if inverter:
        cinza = ImageOps.invert(cinza)
    if gama != 1.0:
        cinza = cinza.point(lambda v: round(255 * (v / 255) ** gama))
    tinta = ImageOps.colorize(cinza, black=TINTA, white=PAPEL)

    if esmaecer:
        papel = Image.new("RGB", tinta.size, PAPEL)
        tinta = Image.composite(tinta, papel, mascara_oval(tinta.size, margem=0.15, suavidade=0.075))

    # leve granulação para parecer impresso, não digital
    # (só onde há tinta, para o fundo continuar branco puro e sumir na página)
    grao = Image.effect_noise(tinta.size, 18).convert("RGB").point(lambda v: 200 + v // 5)
    granulado = ImageChops.blend(tinta, ImageChops.multiply(tinta, grao), 0.35)
    onde_ha_tinta = ImageOps.invert(tinta.convert("L")).point(lambda v: min(255, v * 3))
    tinta = Image.composite(granulado, tinta, onde_ha_tinta)

    salvar(nome, tinta)


# ---------- padronização do tamanho ----------
# As pranchas chegam aqui de origens que não têm nada a ver uma com a outra: foto
# em pé, desenho quadrado, pintura deitada, recorte pequeno do Obsidian. O desenho
# de cada uma ocupa uma parte diferente do arquivo, e o arquivo tem uma proporção
# diferente do outro — e era isso que fazia o Crocodiliano aparecer com pouco mais
# da metade do tamanho do Escavador na mesma tela. A página mostra a prancha
# inteira dentro da caixa que tem (object-fit: contain), então quem manda no
# tamanho que o olho vê não é a prancha: é o retângulo em volta dela. Prancha em
# pé dentro de caixa baixa e larga fica estreita; prancha deitada dentro de caixa
# alta fica curta; e a caixa muda de proporção de um monitor para o outro, o que
# fazia o mesmo bicho ter tamanhos diferentes em máquinas diferentes.
#
# A correção é tirar a proporção da conta: toda prancha sai daqui quadrada, com a
# tinta no meio ocupando sempre a mesma fração do quadrado. Aí a caixa da página
# trata todas do mesmo jeito, e o tamanho na tela passa a ser só o tamanho da
# caixa — que é o que escala com o monitor.
#
# A fração é medida pela média geométrica dos lados do desenho (√(largura×altura)),
# não pelo maior lado: é ela que acompanha a área, e área é o que o olho lê como
# "tamanho". Por largura, um bicho deitado ficaria com a mesma largura de um bicho
# em pé e metade da área aparente.
LADO_MAX = 900            # lado do quadrado final; prancha de origem pequena fica menor
FOLGA = 0.10              # vazio em volta da tinta antes de esfumar, para a borda ter onde se dissolver
FRACAO_TINTA = 0.76       # média geométrica do desenho, em fração do lado do quadrado
EXTENSAO_MAX = 0.95       # nenhum lado do desenho passa disto, para nada tocar a borda
LIMIAR_RECORTE = 8        # abaixo disto é papel, não tinta esmaecida: pode cortar
LIMIAR_MEDIDA = 40        # o halo esmaecido não conta como tamanho do desenho

# o cinza da tinta cheia: abaixo disso não há como escurecer mais
PISO = round(0.299 * TINTA[0] + 0.587 * TINTA[1] + 0.114 * TINTA[2])
# Quanto da borda se dissolve no papel, em fração do lado menor da prancha.
# O segundo valor é a sobretaxa das pranchas que chegam quase opacas de ponta a
# ponta (as que vieram de imagem de fundo escuro): nessas a borda reta é o que
# mais denuncia o retângulo, e por isso elas se dissolvem bem mais longe.
ESFUMADO = 0.05
ESFUMADO_OPACA = 0.10
# Quantos níveis de tinta o arquivo guarda. O WebP comprime o canal alfa sem
# perdas, então cada nível a mais pesa: 64 degraus já são mais do que o olho
# distingue por cima da textura do papel, e o arquivo encolhe uns 30%.
NIVEIS_DE_TINTA = 64


def media_da_borda(alfa: Image.Image) -> float:
    """Quanta tinta há encostada na borda da prancha (0 = nenhuma)."""
    w, h = alfa.size
    linhas = [alfa.crop((0, 0, w, 1)), alfa.crop((0, h - 1, w, h)),
              alfa.crop((0, 0, 1, h)), alfa.crop((w - 1, 0, w, h))]
    pontos = [v for faixa in linhas for v in faixa.getdata()]
    return sum(pontos) / len(pontos)


def esfumar(alfa: Image.Image, semente: int, borda: float) -> Image.Image:
    """Dissolve a borda da prancha no papel, em vez de cortá-la na reta.

    Uma prancha que termina numa linha perfeitamente reta lê-se como um
    retângulo colado na página, por mais que o fundo dela seja transparente: o
    olho acha o canto antes de achar o bicho. As que vieram de imagem de fundo
    escuro são o caso extremo — chegam aqui quase opacas de borda a borda, e na
    página viram um quadrado preto.

    A máscara é um polígono um pouco menor que a prancha, com os lados ondulando
    para dentro e para fora, e depois borrado. Assim a tinta vai rareando até
    sumir, e some a distâncias diferentes em cada ponto, como a de algo impresso
    num papel que já bebeu a tinta.
    """
    w, h = alfa.size
    raio = max(6, round(min(w, h) * (ESFUMADO + ESFUMADO_OPACA * borda / 255)))
    rng = random.Random(semente)

    def lado(de, para, quantos):
        """Pontos de um lado do retângulo, cada um recuado um tanto diferente."""
        recuos = [rng.uniform(0.9, 2.0) for _ in range(quantos + 1)]
        suave = [sum(recuos[max(0, i - 1):i + 2]) / len(recuos[max(0, i - 1):i + 2])
                 for i in range(quantos + 1)]
        pontos = []
        for i, r in enumerate(suave):
            t = i / quantos
            x = de[0] + (para[0] - de[0]) * t
            y = de[1] + (para[1] - de[1]) * t
            # o recuo é sempre para dentro da prancha
            dx = raio * r * (1 if x < w / 2 else -1) if de[0] == para[0] else 0
            dy = raio * r * (1 if y < h / 2 else -1) if de[1] == para[1] else 0
            pontos.append((x + dx, y + dy))
        return pontos

    passos = max(6, round(max(w, h) / raio))
    canto = (0, 0), (w, 0), (w, h), (0, h)
    borda = []
    for i in range(4):
        borda += lado(canto[i], canto[(i + 1) % 4], passos)

    # nos quatro cantos um lado recua na vertical e o outro na horizontal, e o
    # ponto de encontro acaba encostando na borda: todos entram para dentro
    m = raio * 0.9
    borda = [(min(max(x, m), w - m), min(max(y, m), h - m)) for x, y in borda]

    mascara = Image.new("L", (w, h), 0)
    ImageDraw.Draw(mascara).polygon(borda, fill=255)
    mascara = mascara.filter(ImageFilter.GaussianBlur(raio * 0.62))
    # a cauda do borrão ainda chega à borda da imagem com um fio de tinta, e um
    # fio de tinta que vai de canto a canto redesenha o retângulo inteiro:
    # abaixo deste piso a máscara zera de vez
    mascara = mascara.point(lambda v: 0 if v < 30 else round((v - 30) * 255 / 225))
    return ImageChops.multiply(alfa, mascara)


def caixa_da_tinta(alfa: Image.Image, limiar: int):
    """Onde está o desenho dentro da prancha, ignorando o papel em volta."""
    return alfa.point(lambda v: 255 if v > limiar else 0).getbbox()


def recortar_na_tinta(alfa: Image.Image):
    """Corta o papel vazio em volta do desenho, deixando uma folga igual em todas.

    É o que falta para duas pranchas de mesmo tamanho valerem o mesmo: a do
    Crocodiliano tinha o terço de cima quase vazio, então o bicho entrava na
    página menor que o do vizinho mesmo com o arquivo do mesmo tamanho. Depois do
    corte, todas têm a mesma folga, e a folga é o que o esfumado vai comer.
    """
    caixa = caixa_da_tinta(alfa, LIMIAR_RECORTE)
    if not caixa:
        return alfa, media_da_borda(alfa)
    esq, topo, dir, base = caixa
    # A medida sai do recorte justo, antes da folga, e não depois: é ela que diz ao
    # esfumado se esta prancha chega opaca até a borda (e portanto precisa se
    # dissolver bem mais longe) ou se já termina em papel. Medida depois da folga,
    # toda prancha pareceria terminar em papel — e as que vieram de fundo escuro,
    # como os Lobos e os Ursos, voltariam para a página como um quadrado preto.
    borda = media_da_borda(alfa.crop(caixa))
    # A folga fica presa dentro da prancha: corta-se o que está vazio, nunca se
    # inventa vazio onde o desenho já ia até a borda. É o que separa os dois
    # casos. No Crocodiliano sobra papel em cima e o corte o tira; no Darko, cujo
    # papel cinzento da foto cobre a prancha inteira, não há o que cortar e a
    # prancha chega ao esfumado do mesmo tamanho que chegava antes — se ganhasse
    # uma folga transparente em volta, o esfumado se perderia nela e o painel
    # cinzento voltaria para a página como um retângulo de canto vivo.
    folga = round(min(dir - esq, base - topo) * FOLGA)
    recorte = (max(0, esq - folga), max(0, topo - folga),
               min(alfa.width, dir + folga), min(alfa.height, base + folga))
    return alfa.crop(recorte), borda


def padronizar(alfa: Image.Image) -> Image.Image:
    """Põe o desenho no meio de um quadrado, sempre do mesmo tamanho relativo.

    Escala pela média geométrica dos lados, que é a medida que acompanha a área;
    quem for muito deitado ou muito em pé bate antes no limite de extensão e sai
    um pouco menor em área — não há como evitar sem cortar o bicho, e é o caso de
    uma prancha só.
    """
    caixa = caixa_da_tinta(alfa, LIMIAR_MEDIDA) or alfa.getbbox()
    if not caixa:
        return alfa
    larg, alt = caixa[2] - caixa[0], caixa[3] - caixa[1]

    # o quadrado nasce do tamanho que o desenho já tem: prancha de origem pequena
    # não é ampliada aqui (ficaria borrada no arquivo), só ganha um quadrado menor.
    # Na página isso não muda nada: lá quem manda é a fração, não o pixel.
    lado = min(LADO_MAX, round((larg * alt) ** 0.5 / FRACAO_TINTA))

    escala = min(
        lado * FRACAO_TINTA / (larg * alt) ** 0.5,   # iguala a área
        lado * EXTENSAO_MAX / max(larg, alt),        # mas nada toca a borda
    )
    novo = (max(1, round(alfa.width * escala)), max(1, round(alfa.height * escala)))
    alfa = alfa.resize(novo, Image.LANCZOS)

    # centra pela caixa do desenho, não pela da prancha: o que tem que ficar no
    # meio do quadrado é o bicho, e ele raramente está no meio do arquivo de origem
    caixa = caixa_da_tinta(alfa, LIMIAR_MEDIDA) or (0, 0, alfa.width, alfa.height)
    quadrado = Image.new("L", (lado, lado), 0)
    quadrado.paste(alfa, (
        round(lado / 2 - (caixa[0] + caixa[2]) / 2),
        round(lado / 2 - (caixa[1] + caixa[3]) / 2),
    ))
    return quadrado


def salvar(nome: str, prancha: Image.Image) -> None:
    """Grava a prancha como tinta sobre nada: a cor é sempre a mesma e o que
    varia é quanta tinta há em cada ponto (o canal alfa). É o equivalente exato
    de multiplicar o desenho pelo papel, só que resolvido no arquivo."""
    DESTINO.mkdir(parents=True, exist_ok=True)
    cinza = prancha.convert("L")
    degrau = 255 / (NIVEIS_DE_TINTA - 1)
    alfa = cinza.point(
        lambda v: round(round(min(255, (255 - v) * 255 / (255 - PISO)) / degrau) * degrau)
    )
    # a ordem importa: corta o vazio, dissolve a borda do que sobrou (é a borda do
    # desenho que tem que se perder no papel, não a do arquivo) e só então
    # padroniza o tamanho, que leva o esfumado junto na mesma proporção
    alfa, borda = recortar_na_tinta(alfa)
    alfa = esfumar(alfa, semente=sum(nome.encode()), borda=borda)
    alfa = padronizar(alfa)

    camadas = [Image.new("L", alfa.size, c) for c in TINTA]
    saida = DESTINO / f"{nome}.webp"
    Image.merge("RGBA", (*camadas, alfa)).save(saida, "WEBP", quality=84, method=6)
    print(f"{saida.relative_to(RAIZ)}  {alfa.width}x{alfa.height}  {saida.stat().st_size // 1024} kB")


if __name__ == "__main__":
    for nome, opcoes in PRANCHAS.items():
        gerar(nome, **opcoes)
