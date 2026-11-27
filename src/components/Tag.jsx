import { FlameRune, UmbraRune, UnknownRune, SizeRune } from './Icons.jsx'

const ENERGY_STYLE = {
  Elementar: {
    Icon: FlameRune,
    ring: 'border-gold/40',
    text: 'text-gold-light',
    glow: 'shadow-[0_0_14px_-4px_rgba(176,138,69,0.6)]',
    note: 'Energia Vital',
  },
  Umbra: {
    Icon: UmbraRune,
    ring: 'border-umbra-light/45',
    text: 'text-umbra-light',
    glow: 'shadow-[0_0_14px_-4px_rgba(154,134,184,0.6)]',
    note: 'Energia Vital',
  },
  Desconhecida: {
    Icon: UnknownRune,
    ring: 'border-blood-light/40',
    text: 'text-blood-light',
    glow: 'shadow-[0_0_14px_-4px_rgba(181,72,47,0.55)]',
    note: 'Energia Vital',
  },
}

export function EnergyTag({ value }) {
  const s = ENERGY_STYLE[value] || ENERGY_STYLE.Desconhecida
  const { Icon } = s
  return (
    <span
      className={`inline-flex items-center gap-2 border bg-ink-900/70 px-3 py-1.5 ${s.ring} ${s.glow}`}
      title={`${s.note}: ${value}`}
    >
      <Icon className={`h-4 w-4 ${s.text}`} />
      <span className="flex flex-col leading-none">
        <span className="label-sc text-[0.58rem] text-parchment-400/80">Energia Vital</span>
        <span className={`font-title text-sm tracking-wide ${s.text}`}>{value}</span>
      </span>
    </span>
  )
}

export function SizeTag({ value }) {
  return (
    <span
      className="inline-flex items-center gap-2 border border-gold/30 bg-ink-900/70 px-3 py-1.5"
      title={`Porte: ${value}`}
    >
      <SizeRune className="h-4 w-4 text-parchment-300" />
      <span className="flex flex-col leading-none">
        <span className="label-sc text-[0.58rem] text-parchment-400/80">Porte</span>
        <span className="font-title text-sm tracking-wide text-parchment-100">{value}</span>
      </span>
    </span>
  )
}
