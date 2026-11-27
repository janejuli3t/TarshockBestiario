import { useState } from 'react'
import { SIZES, ENERGIES } from '../data/creatures.js'
import CreaturePlate from './CreaturePlate.jsx'
import { QuillRune, ChevronIcon, SkullIcon, StarRune } from './Icons.jsx'

function MiniThreat({ level, max = 5 }) {
  return (
    <span className="flex items-center gap-0.5">
      {Array.from({ length: max }).map((_, i) => (
        <SkullIcon
          key={i}
          className={`h-3 w-3 ${i < level ? 'text-blood-light' : 'text-ink-500/60'}`}
          socket="#0c0a07"
        />
      ))}
    </span>
  )
}

function FilterRow({ legend, options, active, onToggle }) {
  return (
    <div>
      <p className="label-sc mb-2 text-parchment-400/80">{legend}</p>
      <div className="flex flex-wrap gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onToggle(opt)}
            className={`rune-btn ${active.includes(opt) ? 'rune-btn-active' : ''}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}

function CreatureRow({ creature, selected, onSelect }) {
  return (
    <button
      type="button"
      onClick={() => onSelect(creature.id)}
      aria-current={selected}
      className={`group flex w-full items-center gap-3 border-l-2 px-3 py-2.5 text-left transition-all duration-300 ${
        selected
          ? 'border-gold bg-gradient-to-r from-gold/15 to-transparent'
          : 'border-transparent hover:border-gold/40 hover:bg-ink-700/40'
      }`}
    >
      <span className="h-12 w-12 shrink-0 overflow-hidden border border-gold/25 bg-ink-950">
        <CreaturePlate id={creature.id} name={creature.name} />
      </span>
      <span className="min-w-0 flex-1">
        <span
          className={`block truncate font-title text-base tracking-wide ${
            selected ? 'text-gold-light' : 'text-parchment-100 group-hover:text-gold-light'
          }`}
        >
          {creature.name}
        </span>
        <span className="block truncate font-body text-xs italic text-parchment-400/80">
          {creature.epithet}
        </span>
        <span className="mt-1 flex items-center gap-2">
          <MiniThreat level={creature.threat} />
        </span>
      </span>
    </button>
  )
}

export default function Sidebar({
  creatures,
  total,
  selectedId,
  onSelect,
  query,
  setQuery,
  sizeFilters,
  toggleSize,
  energyFilters,
  toggleEnergy,
  onClear,
}) {
  const [open, setOpen] = useState(false)
  const selectedName = creatures.find((c) => c.id === selectedId)?.name || 'Índice do Arquivista'
  const hasFilters = query || sizeFilters.length || energyFilters.length

  function handleSelect(id) {
    onSelect(id)
    setOpen(false)
  }

  return (
    <aside className="self-start lg:sticky lg:top-6">
      {/* mobile toggle */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="panel flex w-full items-center justify-between px-4 py-3 lg:hidden"
        aria-expanded={open}
      >
        <span className="flex items-center gap-2">
          <StarRune className="h-4 w-4 text-gold/70" />
          <span className="font-title text-sm tracking-wide text-parchment-100">{selectedName}</span>
        </span>
        <ChevronIcon className={`h-5 w-5 text-gold transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      <div className={`panel mt-3 lg:mt-0 ${open ? 'block' : 'hidden'} lg:block`}>
        <div className="border-b border-gold/15 px-4 pt-4 pb-3">
          <h2 className="font-display text-lg tracking-[0.12em] text-gold-light">Índice do Arquivista</h2>
          <p className="mt-0.5 font-body text-xs italic text-parchment-400/70">
            {creatures.length} de {total} bestas reveladas
          </p>
        </div>

        {/* search */}
        <div className="px-4 pt-4">
          <label className="relative block">
            <QuillRune className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gold/60" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Folhear o Bestiário…"
              className="w-full border border-gold/25 bg-ink-950/60 py-2 pl-9 pr-3 font-body text-sm text-parchment-100 placeholder:italic placeholder:text-parchment-400/50 focus:border-gold/60 focus:outline-none focus:ring-1 focus:ring-gold/30"
            />
          </label>
        </div>

        {/* filters */}
        <div className="space-y-4 px-4 py-4">
          <FilterRow legend="Por Porte" options={SIZES} active={sizeFilters} onToggle={toggleSize} />
          <FilterRow legend="Por Natureza Vital" options={ENERGIES} active={energyFilters} onToggle={toggleEnergy} />
          {hasFilters ? (
            <button
              type="button"
              onClick={onClear}
              className="font-body text-xs italic text-parchment-400/70 underline decoration-gold/40 underline-offset-4 transition-colors hover:text-gold-light"
            >
              Limpar os selos de busca
            </button>
          ) : null}
        </div>

        <hr className="gold-rule mx-4" />

        {/* list */}
        <nav className="max-h-[58vh] overflow-y-auto py-2 lg:max-h-[calc(100vh-22rem)]">
          {creatures.length === 0 ? (
            <p className="px-4 py-8 text-center font-body text-sm italic text-parchment-400/70">
              Nenhuma besta corresponde a estes selos. O Arquivista nada registrou.
            </p>
          ) : (
            creatures.map((c) => (
              <CreatureRow
                key={c.id}
                creature={c}
                selected={c.id === selectedId}
                onSelect={handleSelect}
              />
            ))
          )}
        </nav>
      </div>
    </aside>
  )
}
