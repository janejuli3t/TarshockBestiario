import { motion } from 'framer-motion'
import { SkullIcon } from './Icons.jsx'

// Visual danger gauge — N filled skulls out of `max`, lit one by one on load.
export default function ThreatMeter({ level, max = 5, size = 'h-7 w-7' }) {
  return (
    <div className="flex items-center gap-1.5" role="img" aria-label={`Ameaça ${level} de ${max}`}>
      {Array.from({ length: max }).map((_, i) => {
        const lit = i < level
        return (
          <motion.span
            key={i}
            initial={{ opacity: 0, scale: 0.2, y: 5 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.25 + i * 0.13, type: 'spring', stiffness: 260, damping: 15 }}
            className={size}
          >
            <SkullIcon
              className={`h-full w-full transition-colors ${
                lit
                  ? 'text-blood-light drop-shadow-[0_0_8px_rgba(181,72,47,0.55)]'
                  : 'text-ink-500/70'
              }`}
              socket={lit ? '#1a0c08' : '#0c0a07'}
            />
          </motion.span>
        )
      })}
    </div>
  )
}
