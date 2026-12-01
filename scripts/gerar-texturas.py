#!/usr/bin/env python3
"""Gera as texturas do site: as folhas de papel, o couro da capa e a mesa.

As texturas são imagens prontas (webp) para o navegador só "colar" no fundo,
sem calcular efeito nenhum. Isso deixa o site leve ao virar páginas e ao
selecionar texto.

Uso (na raiz do projeto):  python3 scripts/gerar-texturas.py
Requer: Pillow

Saída:
  src/assets/papel/folha-1.webp ... folha-N.webp   (o papel das páginas)
  src/assets/couro.webp                             (a capa, por baixo das páginas)
  src/assets/mesa.webp                              (a mesa)

O papel e o couro vêm de fotos (PAPEIS e COURO, em imgs/) e entram praticamente
como estão: são papéis e um couro velhos de verdade, e qualquer desgaste
desenhado por cima só brigava com o que a foto já tem. Só o que a foto não pode
resolver sozinha é feito aqui: o recorte na proporção da página e o acerto de
tom, porque as quatro chegam com claridades bem diferentes (de 157 a 222 de luz
média) e o livro precisa parecer um livro só, com o texto legível em qualquer
página.

Cada foto de papel rende duas folhas, por recortes e espelhamentos diferentes. O
site ainda vira cada folha de cabeça para baixo em metade das páginas, então são
FOLHAS x 2 páginas antes de alguma se repetir.

A mesa continua sendo desenhada aqui, do zero: ela não veio de foto nenhuma.
"""
import math
import random
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageOps

RAIZ = Path(__file__).resolve().parent.parent
ORIGEM = RAIZ / "imgs"
ASSETS = RAIZ / "src" / "assets"

# as fotos de papel, na ordem em que entram; cada uma rende duas folhas
PAPEIS = [
    "Arquivo Rebecca Purcell.jpg",          # creme claro, mancha de água no meio
    "jpg(2)",                               # papel pautado, respingos e cantos rasgados
    "Papel de parede de Harry Potter.jpg",  # bege liso, quase sem marca
    "jpg(3)",                               # encharcado de café, o mais marcado dos quatro
]
COURO = "Couro.png"

FOLHAS = 8               # quantas variações de folha (2 por foto)
LARG, ALT = 900, 1260    # tamanho máximo da folha (o CSS a estica para a página)
LARG_MIN = 640           # e o mínimo, para a folha não sair macia demais
LUZ_DO_PAPEL = 212       # a claridade média que toda folha tem ao sair daqui

# Quanto cada folha foi usada. Oito perfis diferentes: duas folhas quase limpas,
# duas muito marcadas e o resto no meio. Sem isso as oito saem com o mesmo
# envelhecimento e o livro inteiro parece a mesma página repetida.
USO = [
    {"vinco_v": True,  "vinco_h": False, "cantos": True,  "respingos": 3},
    {"vinco_v": False, "vinco_h": True,  "cantos": True,  "respingos": 0},
    {"vinco_v": False, "vinco_h": False, "cantos": False, "respingos": 1},
    {"vinco_v": True,  "vinco_h": True,  "cantos": True,  "respingos": 5},
    {"vinco_v": False, "vinco_h": True,  "cantos": False, "respingos": 2},
    {"vinco_v": True,  "vinco_h": False, "cantos": True,  "respingos": 0},
    {"vinco_v": False, "vinco_h": False, "cantos": True,  "respingos": 0},
    {"vinco_v": True,  "vinco_h": True,  "cantos": True,  "respingos": 4},
]


# ---------------------------------------------------------------- utilidades
def ruido(rng, w, h, escala):
    """Ruído suave (L, 0..255). `escala` grande = manchas grandes."""
    sw, sh = max(2, round(w / escala)), max(2, round(h / escala))
    pequeno = Image.frombytes("L", (sw, sh), rng.randbytes(sw * sh))
    return pequeno.resize((w, h), Image.BICUBIC)


def fractal(rng, w, h, escalas):
    """Soma de vários ruídos: dá um aspecto mais natural, de nuvem."""
    base = ruido(rng, w, h, escalas[0])
    for i, e in enumerate(escalas[1:], start=1):
        base = ImageChops.blend(base, ruido(rng, w, h, e), 0.5 / i)
    return ImageOps.autocontrast(base)


def faixa(img, lo, hi, maximo=255):
    """Remapeia valores: abaixo de lo -> 0, acima de hi -> maximo."""
    def f(v):
        if v <= lo:
            return 0
        if v >= hi:
            return maximo
        return round((v - lo) / (hi - lo) * maximo)
    return img.point(f)


def pintar(base, cor, mascara):
    """Aplica uma cor sobre a imagem, na intensidade da máscara (L)."""
    camada = Image.new("RGB", base.size, cor)
    return Image.composite(camada, base, mascara)


def mancha(w, h, cx, cy, rx, ry, intensidade, desfoque):
    m = Image.new("L", (w, h), 0)
    ImageDraw.Draw(m).ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=intensidade)
    return m.filter(ImageFilter.GaussianBlur(desfoque))


# ---------------------------------------------------------------- o papel da foto
def recorte(foto, rng, espelhar, parte):
    """Recorta um pedaço da foto na proporção da página e o põe no tamanho dela.

    Cada foto rende duas folhas: a `parte` escolhe de que lado da imagem vem o
    recorte, e o espelho troca a borda que fica para fora. São duas páginas que
    vieram do mesmo papel sem parecerem a mesma página.
    """
    if espelhar:
        foto = ImageOps.mirror(foto)
    proporcao = LARG / ALT
    # a segunda folha de cada foto vem de um pedaço menor: a textura sai maior e
    # as manchas que aparecem são outras, então as duas não parecem irmãs
    zoom = 1.0 if parte == 0 else 0.68
    cw = min(foto.width, round(foto.height * proporcao)) * zoom
    ch = min(foto.height, cw / proporcao)
    cw, ch = round(cw), round(ch)
    x = round((foto.width - cw) * (0.08 + 0.84 * parte))
    y = round((foto.height - ch) * (0.9 - 0.8 * parte))
    corte = foto.crop((x, y, x + cw, y + ch))
    # não adianta ampliar a foto além do que ela tem: o papel não ganha detalhe
    # nenhum e o arquivo engorda à toa (a página ocupa uns 470px na tela)
    larg = min(LARG, max(LARG_MIN, cw))
    return corte.resize((larg, round(larg / proporcao)), Image.LANCZOS)


def acertar_tom(papel, rng):
    """Deixa a foto na claridade e no tom do livro, sem apagar o que ela tem.

    Primeiro uma gama que leva a luz média da foto para LUZ_DO_PAPEL: as quatro
    chegam bem diferentes e o texto precisa ser legível em todas. Depois uma
    mistura com a mesma foto tingida no creme do livro, que aproxima os tons sem
    tirar a cor das manchas de cada uma.
    """
    cinza = papel.convert("L")
    media = sum(i * c for i, c in enumerate(cinza.histogram())) / (cinza.width * cinza.height)
    gama = math.log(LUZ_DO_PAPEL / 255) / math.log(max(1.0, media) / 255)
    tabela = [round(255 * (v / 255) ** gama) for v in range(256)]
    papel = papel.point(tabela * 3)

    tingido = ImageOps.colorize(papel.convert("L"), black=(104, 74, 40), white=(250, 242, 224))
    return Image.blend(papel, tingido, 0.42)


# ---------------------------------------------------------------- marcas de uso
def vinco(papel, rng, vertical=True):
    """Um vulto de dobra atravessando a folha.

    Uma dobra não é uma linha: é um sulco. De um lado a crista pega a luz e
    clareia, do outro a fenda fica na sombra. São as duas linhas, encostadas e
    um pouco trêmulas, que o olho lê como papel dobrado — uma linha só lê-se
    como risco de caneta.
    """
    w, h = papel.size
    claro, escuro = Image.new("L", (w, h), 0), Image.new("L", (w, h), 0)
    dc, de = ImageDraw.Draw(claro), ImageDraw.Draw(escuro)
    comprimento = w if not vertical else h
    base = rng.uniform(0.3, 0.7) * (w if vertical else h)
    tremor, fase = rng.uniform(2.5, 7), rng.uniform(0, 6.3)
    pontos = []
    for t in range(0, comprimento + 12, 12):
        desvio = tremor * math.sin(t * 0.004 + fase) + tremor * 0.35 * math.sin(t * 0.017)
        pontos.append((base + desvio, t) if vertical else (t, base + desvio))
    largura = rng.choice([2, 2, 3])
    dc.line(pontos, fill=rng.randint(85, 135), width=largura)
    de.line([(x + (2 if vertical else 0), y + (0 if vertical else 2)) for x, y in pontos],
            fill=rng.randint(100, 155), width=largura)
    papel = pintar(papel, (252, 246, 232), claro.filter(ImageFilter.GaussianBlur(1.4)))
    return pintar(papel, (120, 94, 62), escuro.filter(ImageFilter.GaussianBlur(2.1)))


def cantos(papel, rng):
    """Os quatro cantos escurecem: são eles que a mão pega para virar a página."""
    w, h = papel.size
    sombra = Image.new("L", (w, h), 0)
    for cx, cy in ((0, 0), (w, 0), (0, h), (w, h)):
        r = rng.uniform(0.3, 0.52) * min(w, h)
        sombra = ImageChops.lighter(
            sombra, mancha(w, h, cx, cy, r, r * rng.uniform(0.85, 1.25), rng.randint(115, 185), r * 0.45)
        )
    # o encardido do dedo não é liso: passa por um ruído antes de assentar
    sombra = ImageChops.multiply(sombra, ruido(rng, w, h, 60).point(lambda v: 120 + v // 2))
    return pintar(papel, (104, 76, 44), sombra)


def respingos(papel, rng, quantos):
    """Respingos de tinta: onde a pena bateu no papel antes de chegar à linha."""
    w, h = papel.size
    tinta = Image.new("L", (w, h), 0)
    d = ImageDraw.Draw(tinta)
    for _ in range(quantos):
        # os respingos caem no meio da folha, que é onde a mão escreve
        cx, cy = rng.uniform(0.12, 0.88) * w, rng.uniform(0.1, 0.9) * h
        r = rng.uniform(1.6, 4.5)
        d.ellipse((cx - r, cy - r * rng.uniform(0.7, 1.3), cx + r, cy + r), fill=rng.randint(150, 230))
        # os satélites, bem menores, caem em volta e na direção do golpe
        a = rng.uniform(0, 6.3)
        for _ in range(rng.randint(2, 6)):
            dist = rng.uniform(4, 26)
            px = cx + math.cos(a + rng.gauss(0, 0.5)) * dist
            py = cy + math.sin(a + rng.gauss(0, 0.5)) * dist
            pr = rng.uniform(0.5, 1.5)
            d.ellipse((px - pr, py - pr, px + pr, py + pr), fill=rng.randint(110, 200))
    return pintar(papel, (58, 38, 22), tinta.filter(ImageFilter.GaussianBlur(0.7)))


# ---------------------------------------------------------------- a folha
def gerar_folha(n):
    """Uma folha do livro: a foto de papel, e as marcas que a foto não tem.

    A foto já chega velha, manchada e encardida por conta própria, e qualquer
    desgaste desenhado por cima da textura — borda queimada, rasgo, fibra solta
    — só briga com o que ela já tem. Mas o desgaste que a foto traz é parelho:
    está espalhado por igual, concentrado na borda, e a área onde o texto cai
    continua limpa demais. O que falta não é mais sujeira, é história de uso, e
    isso a foto não tem como dar: a folha foi dobrada, pegada pelos cantos e
    escrita em cima.

    Cada folha recebe uma dose diferente dessas três marcas, e algumas quase não
    recebem nenhuma, para que o livro não vire oito cópias do mesmo gasto.
    """
    rng = random.Random(1000 + n * 7919)
    foto = Image.open(ORIGEM / PAPEIS[(n - 1) % len(PAPEIS)]).convert("RGB")
    papel = acertar_tom(recorte(foto, rng, espelhar=n > len(PAPEIS), parte=(n - 1) // len(PAPEIS)), rng)

    gasto = USO[(n - 1) % len(USO)]
    if gasto["vinco_v"]:
        papel = vinco(papel, rng, vertical=True)
    if gasto["vinco_h"]:
        papel = vinco(papel, rng, vertical=False)
    if gasto["cantos"]:
        papel = cantos(papel, rng)
    if gasto["respingos"]:
        papel = respingos(papel, rng, gasto["respingos"])
    return papel


# ---------------------------------------------------------------- o couro da capa
def gerar_couro():
    """A capa que aparece por baixo e em volta das páginas.

    É a foto de uma capa de couro velha, com o gasto e a luz que ela já tem. A
    foto é um retrato e a capa na tela é deitada, então ela vira de lado (o
    couro gretado da base passa a correr pela lateral) e é recortada no meio.
    Fora isso, nada: o que o couro tem de marca veio com ele.
    """
    w, h = 900, 580
    foto = Image.open(ORIGEM / COURO).convert("RGBA")
    # a foto vem recortada, com transparência em volta: assenta no marrom da capa
    foto = Image.alpha_composite(Image.new("RGBA", foto.size, (46, 27, 14, 255)), foto).convert("RGB")
    foto = foto.rotate(90, expand=True)

    escala = max(w / foto.width, h / foto.height)
    foto = foto.resize((max(w, round(foto.width * escala)), max(h, round(foto.height * escala))), Image.LANCZOS)
    x, y = (foto.width - w) // 2, (foto.height - h) // 2
    return foto.crop((x, y, x + w, y + h))


# ---------------------------------------------------------------- a mesa
def gerar_mesa():
    rng = random.Random(42)
    w, h = 1920, 1200
    mesa = Image.new("RGB", (w, h), (38, 24, 15))

    # tábuas horizontais, cada uma com seu tom
    y, tabuas = 0, []
    while y < h:
        alt = rng.randint(150, 240)
        tabuas.append((y, min(h, y + alt)))
        y += alt
    for y0, y1 in tabuas:
        tom = rng.randint(-8, 8)
        ImageDraw.Draw(mesa).rectangle((0, y0, w, y1), fill=(40 + tom, 26 + tom // 2, 16 + tom // 3))

    # veios da madeira: linhas onduladas ao longo de cada tábua
    escuros = Image.new("L", (w, h), 0)
    claros = Image.new("L", (w, h), 0)
    de, dl = ImageDraw.Draw(escuros), ImageDraw.Draw(claros)
    for y0, y1 in tabuas:
        fase, freq = rng.uniform(0, 6.3), rng.uniform(0.002, 0.005)
        amp = rng.uniform(4, 14)
        y = y0 + rng.uniform(0, 3)
        while y < y1:
            pts, ondula = [], rng.uniform(0.5, 1.5)
            for x in range(-20, w + 40, 16):
                pts.append((x, y + amp * ondula * math.sin(x * freq + fase) + 3 * math.sin(x * 0.013 + y)))
            alvo = de if rng.random() < 0.6 else dl
            alvo.line(pts, fill=rng.randint(30, 160), width=rng.choice([1, 1, 2, 3]))
            y += rng.uniform(2.5, 7)
    escuros = escuros.filter(ImageFilter.GaussianBlur(0.9))
    claros = claros.filter(ImageFilter.GaussianBlur(1.1))
    # limita os veios a cada tábua (não atravessam as frestas)
    corte = Image.new("L", (w, h), 0)
    for y0, y1 in tabuas:
        ImageDraw.Draw(corte).rectangle((0, y0 + 2, w, y1 - 2), fill=255)
    mesa = pintar(mesa, (12, 7, 4), ImageChops.multiply(escuros, corte))
    mesa = pintar(mesa, (82, 56, 36), ImageChops.multiply(faixa(claros, 0, 255, 150), corte))
    # variação de tom e desgaste
    mesa = pintar(mesa, (16, 9, 5), faixa(fractal(rng, w, h, [300, 120, 40]), 110, 255, 150))
    mesa = pintar(mesa, (70, 48, 30), faixa(fractal(rng, w, h, [200, 60]), 190, 255, 70))

    d = ImageDraw.Draw(mesa)
    # frestas entre tábuas + emendas com pregos
    for y0, y1 in tabuas[1:] + [(h, h)]:
        if y0 >= h:
            continue
        d.line((0, y0, w, y0), fill=(6, 3, 2), width=4)
        d.line((0, y0 + 3, w, y0 + 3), fill=(64, 44, 30), width=1)
    for y0, y1 in tabuas:
        for x in rng.sample(range(150, w - 150), rng.randint(0, 2)):
            d.line((x, y0, x, y1), fill=(8, 4, 2), width=3)
            for py in (y0 + 22, y1 - 22):
                d.ellipse((x - 14, py - 5, x - 4, py + 5), fill=(18, 14, 12))
                d.ellipse((x + 4, py - 5, x + 14, py + 5), fill=(18, 14, 12))

    # nós da madeira
    nos = Image.new("L", (w, h), 0)
    dn = ImageDraw.Draw(nos)
    for _ in range(7):
        cx, cy = rng.uniform(0, w), rng.uniform(0, h)
        rx, ry = rng.uniform(14, 30), rng.uniform(7, 14)
        dn.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=200)
        for k in range(1, 5):
            dn.ellipse((cx - rx - k * 12, cy - ry - k * 4, cx + rx + k * 12, cy + ry + k * 4), outline=110 - k * 18, width=2)
    mesa = pintar(mesa, (10, 5, 3), nos.filter(ImageFilter.GaussianBlur(2)))

    # arranhões e cortes de faca
    riscos = Image.new("L", (w, h), 0)
    cortes = Image.new("L", (w, h), 0)
    dr, dc = ImageDraw.Draw(riscos), ImageDraw.Draw(cortes)
    for _ in range(260):
        x, y = rng.uniform(0, w), rng.uniform(0, h)
        a, comp = rng.gauss(0, 0.5), rng.uniform(15, 120)
        dr.line((x, y, x + math.cos(a) * comp, y + math.sin(a) * comp), fill=rng.randint(40, 110), width=1)
    for _ in range(14):
        x, y = rng.uniform(0, w), rng.uniform(0, h)
        a, comp = rng.uniform(0, math.pi), rng.uniform(40, 140)
        dc.line((x, y, x + math.cos(a) * comp, y + math.sin(a) * comp), fill=220, width=3)
    mesa = pintar(mesa, (96, 70, 48), riscos)
    mesa = pintar(mesa, (4, 2, 1), cortes.filter(ImageFilter.GaussianBlur(0.6)))

    # manchas escuras (vinho velho, óleo) e anéis de caneca
    manchas = Image.new("L", (w, h), 0)
    for _ in range(9):
        cx, cy, r = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(40, 140)
        manchas = ImageChops.lighter(manchas, mancha(w, h, cx, cy, r, r * rng.uniform(0.6, 1), rng.randint(60, 120), r * 0.4))
    aneis = Image.new("L", (w, h), 0)
    da = ImageDraw.Draw(aneis)
    for _ in range(4):
        cx, cy, r = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(45, 65)
        da.ellipse((cx - r, cy - r, cx + r, cy + r), outline=150, width=5)
    manchas = ImageChops.multiply(manchas, ruido(rng, w, h, 20).point(lambda v: 100 + v // 2))
    mesa = pintar(mesa, (8, 3, 2), manchas)
    mesa = pintar(mesa, (12, 6, 3), aneis.filter(ImageFilter.GaussianBlur(2.5)))

    # cera de vela derretida
    cera = Image.new("L", (w, h), 0)
    dw = ImageDraw.Draw(cera)
    for _ in range(3):
        cx, cy = rng.uniform(0, w), rng.uniform(0, h)
        for _ in range(rng.randint(5, 10)):
            px, py, r = cx + rng.uniform(-40, 40), cy + rng.uniform(-25, 25), rng.uniform(2, 9)
            dw.ellipse((px - r, py - r * rng.uniform(0.5, 1), px + r, py + r), fill=rng.randint(70, 140))
    mesa = pintar(mesa, (118, 98, 70), cera.filter(ImageFilter.GaussianBlur(1.6)))
    # marcas de queimado (velas que caíram)
    for _ in range(3):
        cx, cy, r = rng.uniform(0, w), rng.uniform(0, h), rng.uniform(25, 50)
        mesa = pintar(mesa, (5, 3, 2), mancha(w, h, cx, cy, r, r * 0.7, 200, r * 0.5))

    # luz de vela vinda de cima e cantos no escuro
    luz = mancha(w, h, w * 0.5, h * 0.18, w * 0.45, h * 0.45, 110, 260)
    mesa = Image.composite(ImageChops.screen(mesa, Image.new("RGB", (w, h), (90, 52, 22))), mesa, luz)
    escuro = ImageOps.invert(mancha(w, h, w / 2, h / 2, w * 0.55, h * 0.6, 255, 320))
    mesa = pintar(mesa, (3, 2, 1), faixa(escuro, 40, 255, 235))
    return mesa


if __name__ == "__main__":
    (ASSETS / "papel").mkdir(parents=True, exist_ok=True)
    for i in range(1, FOLHAS + 1):
        saida = ASSETS / "papel" / f"folha-{i}.webp"
        gerar_folha(i).save(saida, "WEBP", quality=78, method=6)
        print(saida.relative_to(RAIZ), f"{saida.stat().st_size // 1024} KB")
    saida = ASSETS / "couro.webp"
    gerar_couro().save(saida, "WEBP", quality=68, method=6)
    print(saida.relative_to(RAIZ), f"{saida.stat().st_size // 1024} KB")
    saida = ASSETS / "mesa.webp"
    gerar_mesa().save(saida, "WEBP", quality=72, method=6)
    print(saida.relative_to(RAIZ), f"{saida.stat().st_size // 1024} KB")
