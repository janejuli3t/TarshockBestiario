import { Pagina } from './Livro.jsx'
import Gravura from './Gravura.jsx'

function Atributo({ nome, valor }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ink-faint/40 py-1">
      <dt className="font-sc text-base font-medium tracking-wide text-ink-soft">{nome}</dt>
      <dd className="text-lg text-ink">{valor}</dd>
    </div>
  )
}

// O leitor que passou por aqui antes discordou de um trecho: riscou-o e
// escreveu a correção ao lado, na letra e na tinta dele. O trecho tem que
// bater letra por letra com o que está na descrição; se não bater, o texto sai
// inteiro e sem risco nenhum, que é o certo — melhor um verbete limpo do que um
// risco no lugar errado.
function ComCorrecao({ texto, correcao }) {
  const corte = correcao ? texto.indexOf(correcao.trecho) : -1
  if (corte < 0) return texto
  return (
    <>
      {texto.slice(0, corte)}
      <s className="riscado">{correcao.trecho}</s>{' '}
      <span className="correcao">{correcao.por}</span>
      {texto.slice(corte + correcao.trecho.length)}
    </>
  )
}

// A inclinação de cada linha anotada. Quem escreve na margem de um livro
// apoiado não consegue manter a linha, e vai tombando ora para um lado ora para
// o outro — por isso os valores se alternam em vez de crescer.
const TOMBO = [-1.3, 0.9, -0.7, 1.2]

function Anotacoes({ notas }) {
  if (!notas?.length) return null
  return (
    <div className={`mt-[clamp(1rem,3vh,2.25rem)] flex gap-2.5 ${notas[0].mao === 'sepia' ? 'anotacao-sepia' : ''}`}>
      <span className="anotacao-chave shrink-0 self-stretch" aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-[clamp(0.45rem,1.6vh,1.1rem)]">
        {notas.map((nota, i) => (
          <p
            key={nota.texto}
            className={`anotacao max-w-[30ch] ${nota.mao === 'sepia' ? 'anotacao-sepia' : ''} ${i % 2 ? 'ml-[12%]' : ''}`}
            style={{ '--inclinacao': `${TOMBO[i % TOMBO.length]}deg` }}
          >
            {nota.texto}
          </p>
        ))}
      </div>
    </div>
  )
}

// Duas páginas por criatura: à esquerda o retrato, à direita o texto.
// Cada lado também é exportado sozinho, porque a folha que vira carrega uma
// página em cada face: na frente a que levanta, no verso a que vai assentar.
export function PaginaRetrato({ criatura, numero }) {
  return (
    <Pagina lado="esq" numero={numero} cabeco="Bestiário de Tarshock">
      <h1 className="titulo titulo-criatura mt-[clamp(0.5rem,2vh,1.5rem)]">{criatura.name}</h1>
      <p className="mt-0.5 text-xl italic text-ink-soft">{criatura.epithet}</p>

      <Gravura id={criatura.id} nome={criatura.name} className="mt-[clamp(0.6rem,2vh,1.5rem)]" />

      <dl className="mx-auto mt-[clamp(0.6rem,2vh,1.5rem)] w-full max-w-[34rem] shrink-0">
        <Atributo nome="Porte" valor={criatura.size} />
        <Atributo nome="Natureza vital" valor={criatura.energy} />
      </dl>

      <figure className="mx-auto mt-[clamp(0.6rem,2.2vh,1.75rem)] w-full max-w-[34rem] shrink-0">
        <blockquote className="texto italic text-ink-soft">“{criatura.quote}”</blockquote>
        <figcaption className="mt-0.5 text-right text-base text-ink-soft">— {criatura.quoteSource}</figcaption>
      </figure>
    </Pagina>
  )
}

export function PaginaTexto({ criatura, numero }) {
  return (
    <Pagina lado="dir" numero={numero} cabeco={criatura.name}>
      <div className="mx-auto w-full max-w-[38rem]">
        <p className="texto prosa capitular mt-[clamp(0.5rem,2vh,1.5rem)]">
          <ComCorrecao texto={criatura.description} correcao={criatura.correcao} />
        </p>

        <h2 className="rubrica mt-[clamp(1rem,2.6vh,2rem)]">Comportamento</h2>
        <p className="texto prosa mt-1">{criatura.behavior}</p>

        <h2 className="rubrica mt-[clamp(1rem,2.6vh,2rem)]">Habitat</h2>
        <p className="texto prosa mt-1">{criatura.habitat}</p>

        <Anotacoes notas={criatura.anotacoes} />
      </div>
    </Pagina>
  )
}

export default function PaginasCriatura({ criatura, numero }) {
  return (
    <>
      <PaginaRetrato criatura={criatura} numero={numero} />
      <PaginaTexto criatura={criatura} numero={numero + 1} />
    </>
  )
}
