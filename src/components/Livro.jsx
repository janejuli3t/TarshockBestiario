import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// As folhas de papel gasto (geradas por scripts/gerar-texturas.py).
const FOLHAS = Object.values(import.meta.glob('../assets/papel/*.webp', { eager: true, import: 'default' }))

// Baixa todas as folhas com antecedência e, mais importante, manda decodificar
// cada uma. Ter o arquivo em cache não basta: a textura só pinta depois de
// decodificada, e uma página que estreia com a folha dela ainda por decodificar
// aparece vazia pelo tempo de um quadro ou dois.
export function preCarregarFolhas() {
  FOLHAS.forEach((url) => {
    const img = new Image()
    img.src = url
    img.decode?.().catch(() => {})
  })
}

// Quanto tempo a folha leva para atravessar o livro. O mesmo valor está no CSS
// (--tempo-virada); aqui ele serve para tirar a folha da tela quando acaba.
export const TEMPO_VIRADA = 520

export function Livro({ children, fita, virada }) {
  return (
    <div className="livro">
      {fita}
      <div className="folhas">{children}</div>
      {/* a chave remonta a folha a cada virada, reiniciando a animação */}
      {virada ? <FolhaVirando key={virada.chave} {...virada} /> : null}
    </div>
  )
}

// A folha que passa de um lado para o outro, girando em volta da lombada. Ela
// leva uma página de verdade em cada face: na frente a página que levantou, no
// verso a que vai assentar do outro lado. Assim nada fica em branco em momento
// algum, e no fim da volta o verso está exatamente onde a página nova vai
// ficar, então a troca não aparece.
// A folha não tem papel próprio: o que se vê é a página que ela carrega. No
// celular, onde as páginas ficam empilhadas, ela leva a dobra inteira na frente;
// o verso nunca chega a aparecer, porque a essa altura a folha já saiu da tela.
function FolhaVirando({ sentido, frente, verso }) {
  return (
    <div className="virada" data-sentido={sentido > 0 ? 'frente' : 'tras'} aria-hidden="true" inert="">
      <div className="virada-sombra" />
      <div className="virada-folha">
        <div className="virada-face">
          <div className="virada-pagina">{frente}</div>
        </div>
        <div className="virada-face virada-verso">
          <div className="virada-pagina">{verso}</div>
        </div>
      </div>
    </div>
  )
}

// Quanto o texto pode encolher para caber na página, e de quanto em quanto.
const ESCALA_MIN = 0.7
const PASSO = 0.02

// Encolhe o texto do miolo até ele caber inteiro na folha, para que cada criatura
// ocupe uma página só. Devolve true se, mesmo no menor tamanho, ainda sobra
// conteúdo abaixo do que está visível (aí vale mostrar o "continua ↓").
//
// `conteudo` é o que identifica a página mostrada (o número dela). Quando muda,
// a medida é refeita antes de o navegador pintar — ver o useLayoutEffect abaixo.
function useCaberNaPagina(ref, conteudo) {
  const [temMais, setTemMais] = useState(false)

  const ajustar = useCallback(() => {
    const el = ref.current
    if (!el) return
    const transborda = () => el.scrollHeight - el.clientHeight > 1
    // volta ao tamanho cheio e vai encolhendo só o necessário
    let escala = 1
    el.style.setProperty('--escala-texto', '1')
    while (escala > ESCALA_MIN && transborda()) {
      escala = Math.max(ESCALA_MIN, escala - PASSO)
      el.style.setProperty('--escala-texto', escala.toFixed(2))
    }
    setTemMais(el.scrollHeight - el.scrollTop - el.clientHeight > 8)
  }, [ref])

  // A medida corre antes da pintura, e não no quadro seguinte. Era daí que vinha
  // o salto de tamanho ao voltar uma página: a escala é propriedade do elemento,
  // não do texto, e as duas páginas de cada criatura são sempre os mesmos dois
  // elementos — só o conteúdo deles troca. Com a medida um quadro atrasada, o
  // texto novo chegava a ser pintado uma vez com a escala da criatura anterior
  // (de 0.70 a 1.00, conforme o tamanho do verbete) antes de assentar no valor
  // dele, e era esse quadro que se via como as letras aparecendo maiores.
  //
  // Só aparecia ao virar para a esquerda por causa de como a dobra é composta
  // durante a virada (ver idEsq/idDir em App.jsx): indo para a frente, a página
  // de texto troca de conteúdo no começo da virada, escondida atrás da folha que
  // passa por cima dela, e já assentou quando a folha sai; indo para trás, ela só
  // troca quando a folha é retirada, à vista. O quadro errado existia nos dois
  // sentidos; num deles a folha o cobria. A página da esquerda nunca mostrou o
  // problema porque a gravura ocupa a sobra e o texto dela nunca precisa encolher.
  useLayoutEffect(ajustar, [ajustar, conteudo])

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // o ajuste muda o tamanho e acorda o observador de novo: uma vez por quadro
    // basta. Aqui o quadro de atraso é o certo: mexer no estilo de dentro do
    // próprio observador é o que dispara o erro de laço do ResizeObserver.
    let agendado = 0
    const agendar = () => {
      if (agendado) return
      agendado = requestAnimationFrame(() => {
        agendado = 0
        ajustar()
      })
    }

    // as fontes chegam depois da primeira medida e mudam a altura do texto
    document.fonts?.ready.then(agendar).catch(() => {})
    const aoRolar = () => setTemMais(el.scrollHeight - el.scrollTop - el.clientHeight > 8)
    el.addEventListener('scroll', aoRolar, { passive: true })
    const observador = new ResizeObserver(agendar)
    observador.observe(el)
    if (el.firstElementChild) observador.observe(el.firstElementChild)
    return () => {
      if (agendado) cancelAnimationFrame(agendado)
      el.removeEventListener('scroll', aoRolar)
      observador.disconnect()
    }
  }, [ref, ajustar])

  return temMais
}

// Qual papel cabe a cada página, e se ele vem de cabeça para baixo. Os dois
// saem do número da página, então o livro não "muda" de uma visita para outra,
// e só repetem o par depois de dezesseis páginas: as folhas não se seguem na
// ordem (de três em três) e a volta de cabeça para baixo anda noutro passo.
function papelDa(numero) {
  const escolha = numero * 3
  return {
    folha: FOLHAS[escolha % FOLHAS.length],
    decabeca: Math.floor(escolha / FOLHAS.length) % 2 === 1,
  }
}

export function Pagina({ lado, numero, cabeco, children }) {
  const corpo = useRef(null)
  const temMais = useCaberNaPagina(corpo, numero)
  const papel = papelDa(numero)

  return (
    <section
      className={`pagina ${lado === 'esq' ? 'pagina-esq' : 'pagina-dir'}`}
      style={{ '--folha': `url(${papel.folha})`, '--espelho-y': papel.decabeca ? -1 : 1 }}
    >
      {cabeco ? (
        <header className={`cabeco ${lado === 'dir' ? 'flex-row-reverse' : ''}`}>
          <span>{cabeco}</span>
        </header>
      ) : null}

      <div ref={corpo} className="pagina-corpo">
        <div className="flex flex-1 flex-col">{children}</div>
      </div>

      {temMais ? (
        <button
          type="button"
          className="continua"
          onClick={() => corpo.current.scrollBy({ top: corpo.current.clientHeight * 0.8, behavior: 'smooth' })}
        >
          continua ↓
        </button>
      ) : null}

      <footer className="numero-pagina" aria-label={`Página ${numero}`}>
        {numero}
      </footer>
    </section>
  )
}
