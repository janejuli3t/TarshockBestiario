import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRune, StarRune } from './Icons.jsx'

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V']

// The "Manuscrito Antigo" easter-egg: the bestiary rendered as a single
// illuminated, handwritten page. No modern chrome — only the book.
export default function ManuscriptView({ creatures, startId, onSigil, onClose }) {
  const start = Math.max(0, creatures.findIndex((c) => c.id === startId))
  const [index, setIndex] = useState(start === -1 ? 0 : start)
  const creature = creatures[index]
  const go = (d) => setIndex((i) => (i + d + creatures.length) % creatures.length)

  return (
    <motion.div
      key="manuscript"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.7, ease: 'easeInOut' }}
      className="manuscript-paper relative min-h-screen"
    >
      <div className="mx-auto max-w-3xl px-6 py-14 sm:py-20">
        <div className="text-center">
          <button
            type="button"
            onClick={onSigil}
            className="cursor-pointer bg-transparent font-script text-7xl leading-none text-[#5a3a18] sm:text-8xl"
            aria-label="Selo de Tarshock"
          >
            Tarshock
          </button>
          <p className="mt-1 font-body text-lg italic text-[#6b5234]">do Bestiário do Arquivista</p>
          <div className="mx-auto mt-5 flex max-w-xs items-center gap-3">
            <span className="h-px flex-1 bg-[#6b5234]/50" />
            <StarRune className="h-4 w-4 text-[#6b5234]" />
            <span className="h-px flex-1 bg-[#6b5234]/50" />
          </div>
        </div>

        <motion.article
          key={creature.id}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mt-10"
        >
          <h2 className="font-script text-6xl leading-none text-[#43250f]">{creature.name}</h2>
          <p className="mt-1 font-body text-xl italic text-[#6b5234]">{creature.epithet}</p>

          <p className="mt-5 font-body text-lg italic leading-relaxed text-[#5a3a18]">
            “{creature.quote}” <span className="not-italic">— {creature.quoteSource}</span>
          </p>

          <p className="dropcap mt-6 font-body text-[1.18rem] leading-[1.9] text-[#3a2410]" style={{ textAlign: 'justify' }}>
            {creature.description}
          </p>

          <div className="mt-7 space-y-3 font-body text-[1.1rem] leading-relaxed text-[#3a2410]">
            <p>
              <span className="font-script text-3xl text-[#6b1f1a]">Comportamento. </span>
              {creature.behavior}
            </p>
            <p>
              <span className="font-script text-3xl text-[#6b1f1a]">Habitat. </span>
              {creature.habitat}
            </p>
            <p>
              <span className="font-script text-3xl text-[#6b1f1a]">Grau de Ameaça. </span>
              {ROMAN[creature.threat]} de cinco selos — quanto mais alto, mais certa a morte.
            </p>
          </div>
        </motion.article>

        {/* page-flip + sealing */}
        <div className="mt-12 flex items-center justify-between border-t border-[#6b5234]/40 pt-5 font-body text-[#5a3a18]">
          <button type="button" onClick={() => go(-1)} className="flex items-center gap-1.5 italic hover:text-[#43250f]">
            <ArrowRune className="h-4 w-4" /> fólio anterior
          </button>
          <span className="text-sm tracking-widest">{creature.folio}</span>
          <button type="button" onClick={() => go(1)} className="flex items-center gap-1.5 italic hover:text-[#43250f]">
            próximo fólio
            <ArrowRune className="h-4 w-4 rotate-180" />
          </button>
        </div>

        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={onClose}
            className="font-body text-sm italic tracking-wide text-[#6b5234] underline decoration-[#6b1f1a]/40 underline-offset-4 hover:text-[#6b1f1a]"
          >
            ✦ cerrar e selar o grimório ✦
          </button>
        </div>
      </div>
    </motion.div>
  )
}
