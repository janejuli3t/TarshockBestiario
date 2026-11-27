import { StarRune, SkullIcon } from './Icons.jsx'

function DividerWithSeal() {
  return (
    <div className="mx-auto flex max-w-xl items-center gap-3 px-6">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/50" />
      <SkullIcon className="h-5 w-5 text-gold/70" socket="#0c0a07" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/50" />
    </div>
  )
}

// The site banner. Clicking the word TARSHOCK three times opens the manuscript.
export default function Header({ onSigil }) {
  return (
    <header className="relative z-10 px-4 pt-10 pb-7 text-center sm:pt-14">
      <DividerWithSeal />

      <h1 className="mt-6 select-none">
        <button
          type="button"
          onClick={onSigil}
          aria-label="Selo de Tarshock"
          className="group cursor-pointer bg-transparent font-display text-4xl font-black leading-none tracking-[0.14em] sm:text-6xl md:text-7xl"
        >
          <span
            className="inline-block animate-flicker text-transparent transition-transform duration-500 group-hover:scale-[1.015]"
            style={{
              backgroundImage: 'linear-gradient(180deg,#e7c987 0%,#b08a45 45%,#7d5f2c 100%)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
            }}
          >
            TARSHOCK
          </span>
        </button>
      </h1>

      <div className="mx-auto mt-3 flex max-w-md items-center justify-center gap-3">
        <StarRune className="h-3.5 w-3.5 text-gold/60" />
        <span className="label-sc text-base tracking-[0.4em] text-parchment-300/90">Bestiário</span>
        <StarRune className="h-3.5 w-3.5 text-gold/60" />
      </div>

      <p className="mx-auto mt-4 max-w-2xl px-4 font-body text-sm italic text-parchment-400/90 sm:text-base">
        Registros do Arquivista — Uso Restrito aos Portadores do Selo
      </p>

      <div className="mt-7">
        <DividerWithSeal />
      </div>
    </header>
  )
}
