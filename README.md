# Tarshock — Bestiário do Arquivista

Um grimório digital de _dark fantasy_ que cataloga as bestas encontráveis no mundo de **Tarshock**.
Inspirado visualmente no bestiário de _The Witcher 3_: pergaminho velho, tinta escura, ouro
enferrujado e vermelho-sangue.

## Stack

- **React + Vite**
- **TailwindCSS**
- **Framer Motion** (transições e a barra de ameaça animada)
- Fontes (Google Fonts): _Cinzel / Cinzel Decorative_ (títulos), _IM Fell English_ (corpo),
  _Tangerine_ (modo manuscrito)

## Rodando

```bash
npm install
npm run dev      # servidor de desenvolvimento (http://localhost:5173)
npm run build    # build de produção em /dist
npm run preview  # pré-visualiza o build
```

> Se o `node`/`npm` não estiverem no PATH, este projeto foi testado com Node 24 instalado
> localmente em `~/.local/node/bin`.

## O que há aqui

- **Sidebar** com busca por nome e filtros por **Porte** e **Natureza Vital** (Elementar / Umbra /
  Desconhecida). Em telas pequenas vira um menu suspenso.
- **Ficha do Arquivista** por criatura: silhueta SVG em moldura ornamental, selos de porte/energia,
  citação de abertura, anotação manuscrita com capitular, **Comportamento**, **Habitat** e a
  barra de **Grau de Ameaça** (crânios animados).
- **Silhuetas SVG** próprias para cada besta (Crocman, Escavador, Mortália, Afogado, Darko).
- Toda a linguagem de interface é **diegética** — nada de "Home/About/Contact".

## Easter egg

Clique **três vezes seguidas** no título **TARSHOCK** para abrir o _Modo Manuscrito Antigo_:
pergaminho sépia, caligrafia, e o bestiário transformado em uma única página iluminada que pode
ser folheada. Clique novamente três vezes (ou em _"cerrar e selar o grimório"_) para voltar.

## Estrutura

```
src/
  data/creatures.js        # dados e textos das 5 bestas
  components/
    Header.jsx             # banner + gatilho do easter egg
    Sidebar.jsx            # busca, filtros e índice
    CreatureDetail.jsx     # a ficha principal
    ManuscriptView.jsx     # o modo manuscrito (easter egg)
    Silhouettes.jsx        # silhuetas SVG das criaturas
    OrnamentalFrame.jsx    # moldura ornamental
    ThreatMeter.jsx        # barra de ameaça (crânios)
    Tag.jsx                # selos de porte / energia
    Icons.jsx              # runas e ícones
  App.jsx                  # estado, filtros e easter egg
  index.css               # tema (texturas, pergaminho, tipografia)
```
