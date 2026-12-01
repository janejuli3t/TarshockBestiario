# Bestiário de Tarshock

O bestiário das criaturas do mundo de **Tarshock**, em forma de livro antigo: um volume gasto,
passado de mão em mão, copiado e recopiado por gente que não deixou nome.

## Stack

- **React + Vite**
- **TailwindCSS**
- **Framer Motion** (só para respeitar quem pede menos movimento no sistema; a
  virada de página é CSS puro)
- Fontes (Google Fonts): **Alegreya / Alegreya SC**, escolhidas pela leitura confortável, e
  **Caveat**, que é a letra das anotações de margem — tem que destoar do impresso, porque foi
  escrita depois dele

## Rodando

```bash
npm install
npm run dev      # servidor de desenvolvimento (http://localhost:5173)
npm run build    # build de produção em /dist
npm run preview  # pré-visualiza o build
```

Se der `vite: not found`, apague a pasta `node_modules` e rode `npm install` de novo.

## Como o livro funciona

- **Páginas 1–2:** folha de rosto e **sumário**, com busca e filtros por **Porte** e
  **Natureza vital**. A busca procura no nome, no epíteto e também nos textos de descrição,
  comportamento e habitat (sem diferenciar acentos), e mostra onde encontrou.
- **Cada criatura ocupa duas páginas:** à esquerda o nome, a gravura, os atributos e a
  epígrafe; à direita a descrição, o **Comportamento** e o **Habitat**. A descrição diz o que a
  criatura é; o Comportamento responde outra pergunta — como ela age, o que se vê antes, o que
  funciona contra ela e o que não funciona. Os dois já disseram a mesma coisa com outras
  palavras, e era o que mais cansava quem lia dois verbetes seguidos.
- **Nem todo verbete está limpo.** Alguns trazem anotações de margem de leitores anteriores, em
  duas letras e duas tintas diferentes; num deles há um trecho riscado e corrigido ao lado. Três
  criaturas não têm marca nenhuma, de propósito: é o contraste com elas que faz as anotadas
  valerem alguma coisa. Tudo isso são campos opcionais em `src/data/creatures.js`
  (`anotacoes` e `correcao`), explicados no comentário no topo do arquivo.
- **Folhear:** botões abaixo do livro, setas ← → do teclado ou a fita marcadora (volta ao sumário).
  A cada troca de página uma folha atravessa o livro girando na lombada, e o papel range.
  A folha leva páginas de verdade: na frente a que levantou, no verso a que vai assentar do
  outro lado, e embaixo dela fica a dobra do meio do caminho (de um lado a página velha, que a
  folha ainda não cobriu; do outro a nova, que ela acabou de descobrir). Por isso nada pisca
  nem fica em branco durante a virada.
  Quando as viradas vêm depressa, uma atrás da outra (segurando a seta →, por exemplo), o som
  muda sozinho para o de folhear, curto e seco.
  O alto-falante ao lado do botão "Sumário" silencia o som (o navegador lembra da escolha).
- **Link direto:** cada criatura tem seu endereço, ex.: `http://localhost:5173/#darko`.
- **Cabe na tela:** no computador o livro ocupa exatamente a altura da janela e os botões ficam
  sempre visíveis; ilustração e texto se ajustam ao espaço. Se o texto não couber, a página
  mostra "continua ↓" e rola por dentro.
- No celular, as duas páginas ficam uma embaixo da outra e a navegação fica presa no rodapé.

## Adicionando uma criatura

1. Acrescente um bloco em `src/data/creatures.js` (copie um existente e troque os campos).
2. Coloque a imagem em `imgs/` e adicione uma entrada em `PRANCHAS` no script
   `scripts/gerar-pranchas.py`, usando o mesmo `id` da criatura. Se a imagem já
   estiver em preto e branco do jeito certo, use `{"arquivo": ..., "cru": True}`:
   ela é só redimensionada, sem nenhum tratamento. Para as outras, os comentários
   acima de `PRANCHAS` explicam os ajustes (`inverter` para traço claro sobre fundo
   preto, `niveis` para limpar fundo sujo, `suavizar`/`nitidez` para fotos,
   `esmaecer`, `gama` e `recorte`).
3. Rode `python3 scripts/gerar-pranchas.py`. A imagem sai em
   `src/assets/creatures/<id>.webp` e se mistura ao papel da página. Todas as
   gravuras do livro ficam em preto e branco, venham de foto, pintura ou desenho:
   as que precisam disso passam pelo filtro da casa e viram gravura a tinta; as que
   já chegam prontas vão `cru`, sem tratamento nenhum.

   A prancha é gravada **sem fundo**: o que era branco sai transparente e o que era
   escuro sai como tinta cheia. Assim ela assenta no papel sozinha, sem depender de
   `mix-blend-mode` no navegador — o que a mistura faria (deixar o papel aparecer por
   baixo da tinta) já está resolvido no canal alfa do arquivo, que é a mesma conta.
   E tem que ser assim: o Chrome desliga a mistura dentro de elementos girando em 3D,
   como a folha que vira, e aí a gravura virava um retângulo branco no meio da página.

   A borda da prancha é **dissolvida** antes de gravar (`esfumar`, no mesmo script). Uma
   prancha que acaba numa linha reta perfeita lê-se como figura colada na página por mais
   transparente que seja o fundo dela, e as que vêm de imagem de fundo escuro são o caso
   extremo: chegam quase opacas de borda a borda e viram um quadrado preto. Quanto mais
   tinta encostada na borda, mais longe ela se dissolve. No navegador a prancha ainda sai
   meio grau do esquadro (um valor fixo por criatura, tirado do `id`) e ganha um halo de
   umidade — que é `drop-shadow`, e não um gradiente no fundo, para a mancha nascer do
   contorno da tinta em vez de ser uma elipse desenhada em volta de uma caixa.

Sem imagem, a página mostra o espaço da gravura vazio.

## Som das páginas

Os sons são sintetizados por `python3 scripts/gerar-sons.py`, que escreve seis arquivos em
`src/assets/som/`: três de **virar a página** (o roçar do ar entre as folhas, os estalos da
fibra do papel e a batida da folha assentando) e três de **folhear** (curto e seco, só o roçar,
mais agudo e sem a batida, que não daria tempo de acontecer).

Qual toca não é um modo à parte: depende do intervalo entre uma virada e a seguinte. Viradas
com mais de 300ms entre elas soam uma a uma; mais juntas que isso, o livro passa a ser
folheado. O tocador sorteia a variação e nunca repete a anterior, e guarda algumas cópias de
cada som para que dois possam soar ao mesmo tempo em vez de um cortar o outro.

Para usar gravações de verdade no lugar da síntese, ponha os arquivos em `sons/` com nome
começando em `virar-pagina` ou em `folhear` (wav, mp3, m4a, ogg, opus, flac) e rode o script:
havendo arquivos lá para uma família, ele só converte e normaliza esses. Vários arquivos viram
várias variações.

## Ícone da aba e fita marcadora

Os dois saem de imagens em `imgs/` por `python3 scripts/gerar-icones.py`:

- o ícone da aba (`public/favicon.png`) e o atalho do iPhone (`public/apple-touch-icon.png`),
  recortados e centrados; o do iPhone não aceita transparência, então vai sobre o marrom da capa;
- a fita marcadora (`src/assets/fita.webp`). O fundo da imagem de origem sai primeiro: se o
  arquivo já tem transparência, é ela que vale; se o fundo for branco chapado (um JPEG), o
  script o acha por alagamento a partir da borda, e não por cor, para o claro de dentro do pano
  não sumir junto.

  Da imagem fica a **cor**. O resto a fita não tinha e é construído por cima: as fitas de banco
  de imagem são retângulos de uma cor só, e na tela liam como retângulo vermelho, não como pano.
  O script acrescenta a urdidura e a trama do tecido (medidas em pixels do tamanho **final** —
  um fio de meio pixel não é um fio, é um cinza parelho), o brilho que corre pela largura, o
  ponto da costura nas duas bordas, a ponta cortada em V, a curva de quem está pendurado e não
  colado, e a dobra por cima do corte da capa, que é de onde a fita sai. O desenho é feito em
  quatro vezes o tamanho e reduzido no fim, senão a curva serrilha.

Para trocar qualquer um dos dois, ponha a imagem nova em `imgs/`, acerte o nome no topo do
script e rode de novo.

## Tipografia e acabamento

Quatro detalhes em `src/index.css` que não aparecem sozinhos, mas somados tiram do livro a
limpeza de página feita no computador:

- **A tinta sangra.** `text-shadow: 0 0 .6px` no corpo de texto. Letra impressa em papel
  absorvente não termina na borda do tipo, avança um fio em volta — e é esse fio que tira do
  texto a nitidez perfeita de fonte digital. Um filtro SVG (`feTurbulence` + `feDisplacementMap`)
  deformaria o contorno letra a letra, que é melhor ainda, mas obriga o navegador a rasterizar a
  página inteira à parte a cada quadro, e a folha que vira gasta exatamente esse orçamento.
- **Prosa justificada**, com `hyphens: auto` e `lang="pt-BR"` no `<html>` — é a divisão silábica
  que faz a justificação valer a pena, senão ela só abre buracos entre as palavras. Vale só nos
  parágrafos corridos (classe `.prosa`): justificar uma epígrafe de duas linhas estraga.
- **A capitular encosta no texto.** Com o corpo antigo sobrava um vão de quase uma letra entre o
  "C" e o resto da palavra, e "Crocodilianos" lia-se partido em dois.
- **Os botões são de couro** — a mesma foto da capa, escurecida, com o relevo do corte (luz em
  cima, sombra embaixo). Antes eram retângulos de cor chapada com borda de um pixel, a única
  coisa na tela que não pertencia a 1400.

E o sumário encolhe junto com o texto das páginas: a lista era a única coisa do livro de tamanho
fixo, e quando entrou a nona criatura a última linha ficava meia fora da folha com o "continua ↓"
aceso — um sumário que precisa ser rolado não é um sumário.

## Texturas (papel, capa e mesa)

Tudo que é fundo no site é imagem pronta, gerada por `python3 scripts/gerar-texturas.py` em
`src/assets/`. São imagens, e não efeitos calculados pelo navegador, para o site continuar leve.

- **O papel** é a foto, mais as marcas que a foto não tem. São quatro fotos de papel velho em
  `imgs/` (a lista `PAPEIS` no topo do script), que já chegam manchadas, encardidas e gastas por
  conta própria. O script recorta na proporção da página e acerta o tom, porque as quatro chegam
  com claridades bem diferentes (de 157 a 222 de luz média) e o livro precisa parecer um livro
  só, com o texto legível em qualquer página.

  O que a foto não dá é **história de uso**: o desgaste que ela traz está espalhado por igual,
  concentrado na borda, e a área onde o texto cai fica limpa demais. Então entram três marcas, e
  só três — **vincos** (a crista que pega a luz e a fenda que fica na sombra, as duas juntas,
  porque uma linha só lê-se como risco de caneta), **cantos escurecidos** pela mão que vira a
  página, e **respingos de tinta** no meio da folha. Quanto cada folha recebe está na tabela
  `USO`: duas quase limpas, duas bem marcadas, o resto no meio. Desgaste desenhado em cima da
  textura — borda queimada, rasgo com fibra, dedada — continua fora, porque aí sim brigava com o
  que a foto já tinha.
- **Quantas folhas, e por que não repetem.** São oito, duas por foto (a segunda vem de um
  recorte menor e espelhado, então a textura sai noutra escala e as manchas que aparecem são
  outras). O site ainda usa cada folha de cabeça para baixo em metade das páginas, e a página
  esquerda usa a folha espelhada, então são dezesseis páginas antes de um papel se repetir. Nada
  disso custa arquivo a mais: espelho e volta são dois `scale()` no CSS.
- **A capa** (`couro.webp`) é a foto de uma capa de couro velha de verdade, com o gasto e a luz
  que ela já tem. Como a foto é um retrato e a capa na tela é deitada, ela vira de lado (o couro
  gretado da base passa a correr pela lateral) e é recortada no meio. Fora isso, nada.
- **A mesa** (`mesa.webp`) é a única que continua desenhada pelo script, do zero: tábuas, veios,
  nós, arranhões, cera e marcas de caneca.

Para trocar qualquer papel ou a capa, ponha a foto em `imgs/`, acerte `PAPEIS` ou `COURO` no
topo do script e rode de novo. Para ter mais variedade, acrescente fotos à lista: duas folhas
por foto é o que rende recorte diferente de verdade.

## Estrutura

```
src/
  data/creatures.js            # textos e atributos das criaturas
  components/
    Livro.jsx                  # capa, página, a folha que vira e o aviso "continua"
    Sumario.jsx                # folha de rosto + sumário (busca e filtros)
    PaginasCriatura.jsx        # as duas páginas de cada criatura (e cada lado sozinho)
    Gravura.jsx                # a ilustração "impressa" no papel
  som.js                       # o som de virar a página (sorteio e silenciador)
  App.jsx                      # navegação, busca, teclado e endereço (#id)
  index.css                    # o papel, a tipografia, a fita e as anotações
scripts/gerar-pranchas.py      # converte imgs/ em gravuras preto e branco
scripts/gerar-texturas.py      # gera o papel, a capa de couro e a mesa
scripts/gerar-sons.py          # sintetiza os sons de virar e de folhear
scripts/gerar-icones.py        # ícone da aba e fita marcadora, a partir de imgs/
public/                        # favicon e ícone do iPhone (copiados crus no build)
```

## O que não está no repositório

A pasta `imgs/` — as fotos de papel e de couro, a fita, o ícone e os desenhos crus das
criaturas — fica fora do controle de versão. São uns 16 MB de material de origem que o site
não usa: o que ele carrega são os `.webp` já gerados em `src/assets/`, e esses estão aqui.
Os scripts de `scripts/` continuam documentando como cada arquivo foi feito, mas para rodar
qualquer um deles de novo é preciso ter as imagens de origem na máquina, em `imgs/`.

Também fica fora o `howto.txt`, que é anotação pessoal de quem mantém o projeto. Os comandos
que importam estão no começo deste arquivo.
