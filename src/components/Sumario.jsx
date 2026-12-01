import { SIZES, ENERGIES } from '../data/creatures.js'
import { Pagina } from './Livro.jsx'

// Página da esquerda: a folha de rosto.
export function FolhaDeRosto() {
  return (
    <Pagina lado="esq" numero={1}>
      <div className="flex flex-1 flex-col items-center justify-center py-[clamp(1rem,4vh,2.5rem)] text-center">
        <p className="font-sc text-lg font-medium tracking-[0.2em] text-ink-soft">Livro das Bestas</p>
        <h1 className="titulo mt-[clamp(0.5rem,1.5vh,1rem)] text-[3.2rem] sm:text-[4.2rem] lg:text-[clamp(2.8rem,1rem+5vh,4.2rem)]">Bestiário</h1>
        <p className="titulo mt-2 text-2xl font-medium text-ink-soft sm:text-[1.9rem]">de Tarshock</p>

        <div className="filete mt-[clamp(1rem,3.5vh,2rem)] w-full max-w-[18rem]" aria-hidden="true">
          <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="currentColor">
            <path d="M10 1 13 10 10 19 7 10Z" />
          </svg>
        </div>

        <p className="texto mt-[clamp(1rem,3.5vh,2rem)] max-w-[30ch] italic text-ink-soft">
          Das bestas que andam, rastejam, voam e esperam. Copiado de cópias mais antigas; corrigido, acrescido e
          riscado por mãos que não deixaram nome.
        </p>

        <p className="mt-[clamp(1rem,4vh,2.5rem)] max-w-[32ch] text-base text-ink-soft">
          Quem o encontrar, que o guarde.
          <br />
          Quem o ler, que tome cuidado.
        </p>
      </div>
    </Pagina>
  )
}

function Filtro({ legenda, opcoes, ativos, alternar }) {
  return (
    <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
      <span className="mr-1 font-sc text-base font-medium tracking-wide text-ink-soft">{legenda}:</span>
      {opcoes.map((opcao) => (
        <button
          key={opcao}
          type="button"
          className="filtro"
          aria-pressed={ativos.includes(opcao)}
          onClick={() => alternar(opcao)}
        >
          {opcao}
        </button>
      ))}
    </div>
  )
}

// Página da direita: sumário com busca e filtros.
export function PaginaSumario({ resultados, busca, setBusca, portes, alternarPorte, naturezas, alternarNatureza, limpar, abrir, paginaDe }) {
  const temFiltro = busca || portes.length || naturezas.length

  return (
    <Pagina lado="dir" numero={2}>
      <h2 className="titulo mt-[clamp(0.5rem,3vh,2.5rem)] text-[2.2rem]">Sumário</h2>

      <div className="mt-[clamp(0.75rem,2.5vh,1.5rem)] space-y-[clamp(0.5rem,1.6vh,1rem)]">
        <label className="relative block">
          <span className="sr-only">Procurar no livro</span>
          <svg
            viewBox="0 0 24 24"
            className="pointer-events-none absolute left-0.5 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-faint"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="10.5" cy="10.5" r="6.5" />
            <path d="M15.5 15.5 21 21" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            className="campo-busca"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Procurar por nome, hábito ou lugar…"
            autoComplete="off"
            spellCheck="false"
          />
        </label>

        <Filtro legenda="Porte" opcoes={SIZES} ativos={portes} alternar={alternarPorte} />
        <Filtro legenda="Natureza vital" opcoes={ENERGIES} ativos={naturezas} alternar={alternarNatureza} />

        <p className="flex min-h-[1.75rem] items-baseline gap-3 text-base italic text-ink-soft" aria-live="polite">
          {temFiltro ? (
            <>
              <span>
                {resultados.length === 1 ? '1 criatura encontrada' : `${resultados.length} criaturas encontradas`}
              </span>
              <button type="button" onClick={limpar} className="filtro not-italic">
                limpar busca
              </button>
            </>
          ) : null}
        </p>
      </div>

      <hr className="mt-2 border-0 border-t border-ink-faint/50" />

      <nav aria-label="Criaturas" className="mt-3">
        {resultados.length === 0 ? (
          <p className="texto py-8 text-center italic text-ink-soft">
            Nenhuma criatura deste livro corresponde à busca.
          </p>
        ) : (
          <ol>
            {resultados.map(({ criatura, ondeEncontrou }) => (
              <li key={criatura.id}>
                <button type="button" className="entrada-sumario" onClick={() => abrir(criatura.id)}>
                  <span className="min-w-0">
                    <span className="nome block font-sc font-bold leading-tight text-ink">
                      {criatura.name}
                    </span>
                    <span className="epiteto block italic leading-snug text-ink-soft">
                      {criatura.epithet}
                      {ondeEncontrou ? <span className="not-italic text-rubric"> · em {ondeEncontrou}</span> : null}
                    </span>
                  </span>
                  <span className="pontilhado" aria-hidden="true" />
                  <span className="folio tabular-nums text-ink-soft">
                    <span className="sr-only">página </span>
                    {paginaDe(criatura.id)}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        )}
      </nav>
    </Pagina>
  )
}

export default function Sumario(props) {
  return (
    <>
      <FolhaDeRosto />
      <PaginaSumario {...props} />
    </>
  )
}
