// Diegetic icon set — engraved runes and marks of the Arquivista.
// Each icon paints with `currentColor` so the parent controls the tone.

export function SkullIcon({ className = '', socket = '#0c0a07' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.4C6.9 2.4 3.6 5.9 3.6 11c0 2.7 1.2 4.5 2.6 5.6.5.4.8 1 .8 1.6v1.4a1.6 1.6 0 0 0 1.6 1.6h.5v-1.9h1.5v1.9h1.8v-1.9h1.5v1.9h.5a1.6 1.6 0 0 0 1.6-1.6v-1.4c0-.6.3-1.2.8-1.6 1.4-1.1 2.6-2.9 2.6-5.6 0-5.1-3.3-8.6-8.4-8.6Z" />
      <circle cx="8.9" cy="11.4" r="2.1" fill={socket} />
      <circle cx="15.1" cy="11.4" r="2.1" fill={socket} />
      <path d="M12 13.7l-1.2 2.6h2.4z" fill={socket} />
    </svg>
  )
}

export function ClawIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M5 2.2c1 4.7 1.4 9 .7 14.4-.2 1.6.7 2.7 1.8 2.6.4-5.2.1-10.2-2.5-17Z" />
      <path d="M11.4 2c.6 5 .6 10-.1 15.6-.2 1.6.8 2.8 1.9 2.7.5-5.6.1-11.2-1.8-18.3Z" />
      <path d="M17.8 2.6c.2 5-.4 9.3-1.5 14.5-.3 1.5.6 2.6 1.7 2.4 1-5.4 1.2-10.8-.2-16.9Z" />
    </svg>
  )
}

// Elementar — a living flame.
export function FlameRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13 2c.5 3-.7 4.6-2 6.2-1.3 1.6-3 3.3-3 6.1A6 6 0 0 0 18 15c0-2.2-1-3.8-1.7-5.2-.4 1-.9 1.7-1.8 2.3.6-3.4-.6-7.5-1.5-10.1Zm-1.6 12c.2 1.7-1 2.4-1 4a2.3 2.3 0 0 0 4.5.3c.3-2-1.4-2.6-1.7-4.4-.6.7-1.1 1-1.8 1.3Z" />
    </svg>
  )
}

// Umbra — a devouring crescent of shadow.
export function UmbraRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.2a9.8 9.8 0 1 0 6.9 16.7A7.6 7.6 0 0 1 12 2.2Z" />
      <circle cx="16.4" cy="8" r="1.1" opacity="0.85" />
    </svg>
  )
}

// Desconhecida — an unread sigil.
export function UnknownRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 2.4 21.6 12 12 21.6 2.4 12Z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 9.4c0-1.6 1.2-2.6 2.6-2.6 1.5 0 2.5 1 2.5 2.3 0 2-2.4 2-2.4 3.9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <circle cx="12.3" cy="16.2" r="1.1" fill="currentColor" />
    </svg>
  )
}

// Porte / size — three ascending stones.
export function SizeRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <rect x="3" y="14" width="4.4" height="7" rx="0.6" opacity="0.7" />
      <rect x="9.8" y="9" width="4.4" height="12" rx="0.6" opacity="0.85" />
      <rect x="16.6" y="4" width="4.4" height="17" rx="0.6" />
    </svg>
  )
}

// Habitat — a withered tree.
export function HabitatRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21V8" />
      <path d="M12 8 8.5 4.5M12 8l3.5-3.5M12 12l-4-3M12 12l4-3M12 16l-3-2.4M12 16l3-2.4" />
      <path d="M8.5 21h7" opacity="0.7" />
    </svg>
  )
}

export function QuillRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 4c-7 .8-11.5 5-13.6 10.4L4 20l5.6-2.4C15 15.5 19.2 11 20 4Z" />
      <path d="M9 15.2 14 10.2" />
      <path d="M4 20l3-1.3" />
    </svg>
  )
}

export function ChevronIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  )
}

export function ArrowRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M15 5 8 12l7 7" />
    </svg>
  )
}

// Four-point ornamental star used across frames and dividers.
export function StarRune({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 1.5c.7 5 1.5 5.8 6.5 6.5-5 .7-5.8 1.5-6.5 6.5-.7-5-1.5-5.8-6.5-6.5 5-.7 5.8-1.5 6.5-6.5Z" transform="translate(0 4)" />
    </svg>
  )
}

export function WaxSealIcon({ className = '' }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 3c3 2 5 1 7 3s1 4 3 6 4 1 5 4-1 4 0 7 2 4 0 6-4 1-6 3-2 4-5 5-4-1-7 0-4 2-7 0-3-4-5-5-5-1-6-3-1-4-2-6-3-3-3-6 2-3 3-6 0-5 2-7 4 0 7-1 5-3 8-3Z"
        fill="#6b1f1a"
        stroke="#8a2a23"
        strokeWidth="1"
      />
      <circle cx="24" cy="24" r="11" fill="none" stroke="#3a100d" strokeWidth="1.4" opacity="0.7" />
      <path d="M24 15c-3.6 0-6 2.4-6 5.8 0 1.9.9 3.1 1.9 3.9.3.3.5.6.5 1v1.1c0 .6.5 1.1 1.1 1.1h.3v-1.3h1v1.3h1.4v-1.3h1v1.3h.3c.6 0 1.1-.5 1.1-1.1v-1.1c0-.4.2-.7.5-1 1-.8 1.9-2 1.9-3.9 0-3.4-2.4-5.8-6-5.8Z" fill="#3a100d" opacity="0.85" />
    </svg>
  )
}
