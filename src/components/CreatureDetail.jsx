import { AnimatePresence, motion } from 'framer-motion'
import { THREAT_WORDS } from '../data/creatures.js'
import OrnamentalFrame from './OrnamentalFrame.jsx'
import CreaturePlate from './CreaturePlate.jsx'
import ThreatMeter from './ThreatMeter.jsx'
import { EnergyTag, SizeTag } from './Tag.jsx'
import { ClawIcon, SkullIcon, HabitatRune, WaxSealIcon } from './Icons.jsx'

function SectionTitle({ icon, children, tone = 'text-gold-light' }) {
  return (
    <h3 className={`flex items-center gap-2 label-sc ${tone}`}>
      {icon}
      {children}
    </h3>
  )
}

export default function CreatureDetail({ creature }) {
  return (
    <section className="panel relative mt-4 overflow-hidden p-5 sm:p-7 lg:mt-0 lg:p-9">
      <AnimatePresence mode="wait">
        <motion.article
          key={creature.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
        >
          {/* folio header */}
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-gold/15 pb-3">
            <span className="label-sc text-gold/80">{creature.folio}</span>
            <span className="font-body text-sm italic text-parchment-400/80">Catalogada pelo Arquivista</span>
          </div>

          <div className="mt-6 grid gap-7 md:grid-cols-[minmax(0,290px)_1fr] lg:gap-9">
            {/* left column — plate, seals, threat */}
            <div>
              <OrnamentalFrame>
                <CreaturePlate id={creature.id} name={creature.name} />
              </OrnamentalFrame>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <SizeTag value={creature.size} />
                <EnergyTag value={creature.energy} />
              </div>

              <div className="mt-4 border border-gold/20 bg-ink-900/50 p-4">
                <SectionTitle icon={<SkullIcon className="h-4 w-4 text-blood-light" socket="#0c0a07" />}>
                  Grau de Ameaça
                </SectionTitle>
                <div className="mt-3">
                  <ThreatMeter level={creature.threat} />
                </div>
                <p className="mt-2.5 font-title text-sm tracking-wide text-blood-light">
                  {THREAT_WORDS[creature.threat]}
                  <span className="text-parchment-400/70"> · {creature.threat} de 5 selos</span>
                </p>
              </div>
            </div>

            {/* right column — name, quote, entry */}
            <div>
              <h2
                className="text-shadow-deep font-display text-4xl leading-tight text-transparent sm:text-5xl"
                style={{
                  backgroundImage: 'linear-gradient(180deg,#f4ecd8 0%,#cbb78c 55%,#9c855c 100%)',
                  WebkitBackgroundClip: 'text',
                  backgroundClip: 'text',
                }}
              >
                {creature.name}
              </h2>
              <p className="mt-1.5 font-body text-base italic text-gold/80">{creature.epithet}</p>

              <figure className="mt-5 border-l-2 border-gold/40 pl-4">
                <blockquote className="font-body text-base italic leading-relaxed text-parchment-200/90">
                  “{creature.quote}”
                </blockquote>
                <figcaption className="mt-1.5 label-sc text-parchment-400/70">
                  {creature.quoteSource}
                </figcaption>
              </figure>

              <p className="dropcap paragraph-justify mt-6 font-body text-[1.02rem] leading-[1.85] text-parchment-200/95">
                {creature.description}
              </p>
            </div>
          </div>

          {/* behavior */}
          <section className="mt-7 border border-gold/20 bg-ink-900/50 p-5">
            <SectionTitle icon={<ClawIcon className="h-4 w-4 text-blood-light" />}>Comportamento</SectionTitle>
            <p className="paragraph-justify mt-3 font-body text-[0.98rem] leading-relaxed text-parchment-200/90">
              {creature.behavior}
            </p>
          </section>

          {/* habitat */}
          <section className="mt-5 flex items-start gap-3 border-t border-gold/15 pt-5">
            <HabitatRune className="mt-0.5 h-5 w-5 shrink-0 text-gold/70" />
            <div>
              <SectionTitle>Habitat</SectionTitle>
              <p className="mt-1.5 font-body text-[0.98rem] text-parchment-200/90">{creature.habitat}</p>
            </div>
          </section>

          {/* archivist signature */}
          <div className="mt-8 flex items-center justify-between gap-4 border-t border-gold/15 pt-4">
            <span className="font-body text-xs italic text-parchment-400/60">
              Transcrito do punho do Arquivista de Tarshock
            </span>
            <WaxSealIcon className="h-10 w-10 shrink-0" />
          </div>
        </motion.article>
      </AnimatePresence>
    </section>
  )
}
