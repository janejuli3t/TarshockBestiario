import { useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { creatures, findCreature } from './data/creatures.js'
import Header from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import CreatureDetail from './components/CreatureDetail.jsx'
import ManuscriptView from './components/ManuscriptView.jsx'
import { WaxSealIcon } from './components/Icons.jsx'

export default function App() {
  const [selectedId, setSelectedId] = useState(creatures[0].id)
  const [query, setQuery] = useState('')
  const [sizeFilters, setSizeFilters] = useState([])
  const [energyFilters, setEnergyFilters] = useState([])
  const [manuscript, setManuscript] = useState(false)

  // Easter-egg: 3 quick taps on TARSHOCK reveal the "Manuscrito Antigo".
  const sigil = useRef({ count: 0, last: 0 })
  function handleSigil() {
    const now = Date.now()
    sigil.current.count = now - sigil.current.last < 1200 ? sigil.current.count + 1 : 1
    sigil.current.last = now
    if (sigil.current.count >= 3) {
      sigil.current.count = 0
      setManuscript((m) => !m)
    }
  }

  const toggle = (setter) => (value) =>
    setter((arr) => (arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value]))

  function clearFilters() {
    setQuery('')
    setSizeFilters([])
    setEnergyFilters([])
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return creatures.filter((c) => {
      const matchQ = !q || c.name.toLowerCase().includes(q) || c.epithet.toLowerCase().includes(q)
      const matchS = sizeFilters.length === 0 || sizeFilters.includes(c.size)
      const matchE = energyFilters.length === 0 || energyFilters.includes(c.energy)
      return matchQ && matchS && matchE
    })
  }, [query, sizeFilters, energyFilters])

  const selected = findCreature(selectedId) || creatures[0]

  return (
    <div className="relative min-h-screen">
      {/* cinematic vignette over everything */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
        style={{ boxShadow: 'inset 0 0 220px 60px rgba(0,0,0,0.82), inset 0 0 90px rgba(0,0,0,0.55)' }}
      />

      <AnimatePresence mode="wait">
        {manuscript ? (
          <ManuscriptView
            key="manuscript"
            creatures={creatures}
            startId={selectedId}
            onSigil={handleSigil}
            onClose={() => setManuscript(false)}
          />
        ) : (
          <motion.div
            key="grimoire"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10"
          >
            <Header onSigil={handleSigil} />

            <main className="mx-auto grid max-w-[1440px] gap-6 px-4 pb-16 lg:grid-cols-[clamp(300px,26vw,380px)_minmax(0,1fr)]">
              <Sidebar
                creatures={filtered}
                total={creatures.length}
                selectedId={selectedId}
                onSelect={setSelectedId}
                query={query}
                setQuery={setQuery}
                sizeFilters={sizeFilters}
                toggleSize={toggle(setSizeFilters)}
                energyFilters={energyFilters}
                toggleEnergy={toggle(setEnergyFilters)}
                onClear={clearFilters}
              />
              <CreatureDetail creature={selected} />
            </main>

            <footer className="relative z-10 mx-auto flex max-w-2xl flex-col items-center gap-3 px-4 pb-12 text-center">
              <WaxSealIcon className="h-12 w-12 opacity-90" />
              <p className="font-body text-xs italic leading-relaxed text-parchment-400/60">
                Selado nos arquivos de Tarshock. A posse deste compêndio é privilégio dos Portadores do Selo;
                a sua divulgação, traição punível com o exílio.
              </p>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
