import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { creatures } from './data/creatures.js'
import { Livro, preCarregarFolhas, TEMPO_VIRADA } from './components/Livro.jsx'
import { alternarSom, somLigado, tocarVirada } from './som.js'
import { FolhaDeRosto, PaginaSumario } from './components/Sumario.jsx'
import { PaginaRetrato, PaginaTexto } from './components/PaginasCriatura.jsx'

const SUMARIO = 'sumario'

// Endereço da página atual fica na URL (#crocman, #darko...), então dá para
// mandar o link de uma criatura direto para os amigos.
function lerEndereco() {
  const id = decodeURIComponent(window.location.hash.slice(1))
  return creatures.some((c) => c.id === id) ? id : SUMARIO
}

// Busca sem diferenciar maiúsculas e acentos ("mortalia" acha "Mortália").
const normalizar = (texto) =>
  texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()

const CAMPOS_BUSCA = [
  ['name', null],
  ['epithet', null],
  ['description', 'Descrição'],
  ['behavior', 'Comportamento'],
  ['habitat', 'Habitat'],
  ['quote', 'Epígrafe'],
]

// No computador o livro mostra as duas páginas lado a lado; no celular elas
// ficam empilhadas. A folha que vira se comporta de um jeito em cada caso.
function useDuasPaginas() {
  const consulta = () => window.matchMedia('(min-width: 1024px)')
  const [duas, setDuas] = useState(() => consulta().matches)
  useEffect(() => {
    const mq = consulta()
    const aoMudar = (e) => setDuas(e.matches)
    mq.addEventListener('change', aoMudar)
    setDuas(mq.matches)
    return () => mq.removeEventListener('change', aoMudar)
  }, [])
  return duas
}

// Sumário ocupa as páginas 1–2; cada criatura ocupa duas páginas depois disso.
const indice = (id) => creatures.findIndex((c) => c.id === id)
const paginaDe = (id) => 3 + indice(id) * 2

export default function App() {
  const [pagina, setPagina] = useState(lerEndereco)
  const [busca, setBusca] = useState('')
  const [portes, setPortes] = useState([])
  const [naturezas, setNaturezas] = useState([])
  const [som, setSom] = useState(somLigado)
  const [virada, setVirada] = useState(null)
  const direcao = useRef(1)
  const topoDoLivro = useRef(null)
  const contaViradas = useRef(0)
  const fimDaVirada = useRef(0)
  const reduzirMovimento = useReducedMotion()
  const emDuasPaginas = useDuasPaginas()

  // ---------- virar a página ----------
  // A folha atravessa o livro e o papel range. Enquanto a folha está no ar, o
  // conteúdo novo já é montado embaixo dela.
  const virar = useCallback(
    (de, sentido) => {
      tocarVirada()
      if (reduzirMovimento) return
      contaViradas.current += 1
      setVirada({ chave: contaViradas.current, sentido, de })
      clearTimeout(fimDaVirada.current)
      fimDaVirada.current = setTimeout(() => setVirada(null), TEMPO_VIRADA + 40)
    },
    [reduzirMovimento],
  )
  useEffect(() => () => clearTimeout(fimDaVirada.current), [])

  // ---------- navegação ----------
  const irPara = useCallback(
    (destino) => {
      if (!destino || destino === pagina) return
      direcao.current = indice(destino) > indice(pagina) ? 1 : -1
      virar(pagina, direcao.current)
      setPagina(destino)
      const hash = destino === SUMARIO ? '' : `#${destino}`
      if (window.location.hash !== hash) {
        window.history.pushState(null, '', hash || window.location.pathname + window.location.search)
      }
    },
    [pagina, virar],
  )

  // botão "voltar" do navegador
  useEffect(() => {
    const aoMudar = () => {
      const destino = lerEndereco()
      if (destino === pagina) return
      direcao.current = indice(destino) > indice(pagina) ? 1 : -1
      virar(pagina, direcao.current)
      setPagina(destino)
    }
    window.addEventListener('popstate', aoMudar)
    window.addEventListener('hashchange', aoMudar)
    return () => {
      window.removeEventListener('popstate', aoMudar)
      window.removeEventListener('hashchange', aoMudar)
    }
  }, [pagina, virar])

  const posicao = pagina === SUMARIO ? -1 : indice(pagina)
  const anterior = posicao === -1 ? null : posicao === 0 ? SUMARIO : creatures[posicao - 1].id
  const proxima = posicao < creatures.length - 1 ? creatures[posicao + 1].id : null

  // setas do teclado viram as páginas (exceto enquanto se digita na busca)
  useEffect(() => {
    const aoTeclar = (e) => {
      if (e.target.closest('input, textarea, select') || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'ArrowRight' && proxima) irPara(proxima)
      if (e.key === 'ArrowLeft' && anterior) irPara(anterior)
    }
    window.addEventListener('keydown', aoTeclar)
    return () => window.removeEventListener('keydown', aoTeclar)
  }, [anterior, proxima, irPara])

  // ao virar a página, volta o olhar para o topo do livro (importante no celular)
  const primeiraVez = useRef(true)
  useEffect(() => {
    if (primeiraVez.current) {
      primeiraVez.current = false
      return
    }
    const topo = topoDoLivro.current?.getBoundingClientRect().top ?? 0
    if (topo < 0) topoDoLivro.current.scrollIntoView({ behavior: reduzirMovimento ? 'auto' : 'smooth' })
  }, [pagina, reduzirMovimento])

  // baixa as texturas das outras páginas assim que o navegador estiver livre
  useEffect(() => {
    const ocioso = window.requestIdleCallback || ((fn) => setTimeout(fn, 800))
    ocioso(preCarregarFolhas)
  }, [])

  // ---------- busca e filtros ----------
  const alternar = (setter) => (valor) =>
    setter((lista) => (lista.includes(valor) ? lista.filter((v) => v !== valor) : [...lista, valor]))

  const resultados = useMemo(() => {
    const termo = normalizar(busca.trim())
    return creatures.flatMap((criatura) => {
      if (portes.length && !portes.includes(criatura.size)) return []
      if (naturezas.length && !naturezas.includes(criatura.energy)) return []
      if (!termo) return [{ criatura, ondeEncontrou: null }]
      const campo = CAMPOS_BUSCA.find(([chave]) => normalizar(criatura[chave]).includes(termo))
      return campo ? [{ criatura, ondeEncontrou: campo[1] }] : []
    })
  }, [busca, portes, naturezas])

  function limpar() {
    setBusca('')
    setPortes([])
    setNaturezas([])
  }

  // ---------- conteúdo ----------
  const nomeDe = (id) => (id === SUMARIO ? 'Sumário' : creatures[indice(id)].name)

  // Monta um lado do livro (esquerdo ou direito) a partir do endereço. Durante
  // a virada os dois lados podem vir de páginas diferentes: o que a folha ainda
  // não cobriu continua sendo o antigo, como num livro de verdade.
  const lado = (id, qual) => {
    if (id === SUMARIO) {
      return qual === 'esq' ? (
        <FolhaDeRosto />
      ) : (
        <PaginaSumario
          resultados={resultados}
          busca={busca}
          setBusca={setBusca}
          portes={portes}
          alternarPorte={alternar(setPortes)}
          naturezas={naturezas}
          alternarNatureza={alternar(setNaturezas)}
          limpar={limpar}
          abrir={irPara}
          paginaDe={paginaDe}
        />
      )
    }
    const bicho = creatures[indice(id)]
    const n = paginaDe(id)
    return qual === 'esq' ? (
      <PaginaRetrato criatura={bicho} numero={n} />
    ) : (
      <PaginaTexto criatura={bicho} numero={n + 1} />
    )
  }

  // Enquanto a folha está no ar: a página que ela levantou vai na frente dela, a
  // que vai assentar vai no verso, e embaixo fica a dobra composta (de um lado a
  // página velha, que a folha ainda não cobriu; do outro a nova, que ela acabou
  // de descobrir). Nada fica em branco em momento algum.
  // Isso vale com as duas páginas lado a lado. No celular, onde elas ficam
  // empilhadas e a folha cobre o livro inteiro, a folha leva a dobra velha
  // inteira na frente: o conteúdo novo troca de uma vez por baixo dela e vai
  // aparecendo conforme ela sai pela borda.
  const compondo = virada && emDuasPaginas
  const paraFrente = virada?.sentido > 0
  const idEsq = compondo && paraFrente ? virada.de : pagina
  const idDir = compondo && !paraFrente ? virada.de : pagina

  const dobra = (id) => (
    <div className="grid min-h-0 gap-[10px] lg:h-full lg:grid-cols-2 lg:gap-0">
      {lado(id, 'esq')}
      {lado(id, 'dir')}
    </div>
  )

  const folhaVirando = !virada
    ? null
    : compondo
      ? {
          ...virada,
          frente: lado(virada.de, paraFrente ? 'dir' : 'esq'),
          verso: lado(pagina, paraFrente ? 'esq' : 'dir'),
        }
      : { ...virada, frente: dobra(virada.de), verso: null }

  return (
    <div className="app">
      <div className="mesa" aria-hidden="true" />

      <main ref={topoDoLivro} className="area-livro scroll-mt-3">
        <Livro
          virada={folhaVirando}
          fita={
            pagina !== SUMARIO ? (
              <button
                type="button"
                className="fita hidden lg:block"
                onClick={() => irPara(SUMARIO)}
                aria-label="Voltar ao sumário"
                title="Voltar ao sumário"
              />
            ) : null
          }
        >
          <div className="grid min-h-0 gap-[10px] lg:h-full lg:grid-cols-2 lg:gap-0">
            {lado(idEsq, 'esq')}
            {lado(idDir, 'dir')}
          </div>
        </Livro>

        <nav aria-label="Folhear" className="barra-nav">
          <div className="justify-self-start">
            <button
              type="button"
              className="nav-mesa"
              disabled={!anterior}
              onClick={() => irPara(anterior)}
              title="Página anterior (seta ← do teclado)"
            >
              <span aria-hidden="true">‹</span>
              <span className="hidden sm:inline">{anterior ? nomeDe(anterior) : 'Anterior'}</span>
              <span className="sm:hidden">Anterior</span>
            </button>
          </div>
          <div className="flex items-center gap-1.5">
            <button type="button" className="nav-mesa" disabled={pagina === SUMARIO} onClick={() => irPara(SUMARIO)}>
              Sumário
            </button>
            <button
              type="button"
              className="nav-mesa nav-icone"
              aria-pressed={!som}
              onClick={() => setSom(alternarSom())}
              title={som ? 'Silenciar o som das páginas' : 'Ligar o som das páginas'}
            >
              <span className="sr-only">{som ? 'Silenciar' : 'Ligar'} o som das páginas</span>
              <svg
                viewBox="0 0 24 24"
                className="h-[1.1rem] w-[1.1rem]"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 9.5h3L12 5.5v13L7 14.5H4z" strokeLinejoin="round" />
                {som ? (
                  <>
                    <path d="M15.6 9.3a3.8 3.8 0 0 1 0 5.4" />
                    <path d="M18.1 7a7 7 0 0 1 0 10" />
                  </>
                ) : (
                  <path d="M16.2 9.8l4.4 4.4M20.6 9.8l-4.4 4.4" />
                )}
              </svg>
            </button>
          </div>
          <div className="justify-self-end">
            <button
              type="button"
              className="nav-mesa"
              disabled={!proxima}
              onClick={() => irPara(proxima)}
              title="Próxima página (seta → do teclado)"
            >
              <span className="hidden sm:inline">{proxima ? nomeDe(proxima) : 'Próxima'}</span>
              <span className="sm:hidden">Próxima</span>
              <span aria-hidden="true">›</span>
            </button>
          </div>
        </nav>
      </main>
    </div>
  )
}
