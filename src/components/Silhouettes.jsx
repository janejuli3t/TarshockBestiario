import { useId } from 'react'

// Dark, woodcut-style silhouettes for each beast, set into a lit stone niche.
// Shapes are intentionally suggestive rather than literal — shadows in a grimoire.

const SIL = '#0e0b08'

function Crocman({ sil, plate }) {
  return (
    <>
      <g fill={sil}>
        {/* body + snout + tail */}
        <path d="M6 170 C18 159 42 152 79 149 C112 147 151 145 188 147 C210 148 227 151 241 157 C254 162 270 164 291 167 L299 171 L296 178 C280 180 262 180 247 179 C229 183 209 187 185 189 C150 193 110 193 80 189 C54 186 30 184 14 178 C8 176 3 173 6 170 Z" />
        {/* dorsal scutes */}
        <path d="M72 150 L78 138 L85 150 Z M94 148 L101 134 L108 148 Z M116 147 L123 132 L130 147 Z M138 146 L145 131 L152 146 Z M160 146 L167 132 L174 146 Z M182 147 L189 135 L196 147 Z" />
        {/* four legs with claws */}
        <path d="M96 187 L92 213 L106 213 L102 187 Z M91 213 l2 6 l3 -6 Z M97 213 l2 6 l3 -6 Z M103 213 l2 6 l3 -6 Z" />
        <path d="M122 188 L117 216 L132 216 L128 188 Z M116 216 l2 6 l3 -6 Z M123 216 l2 6 l3 -6 Z M129 216 l2 6 l3 -6 Z" />
        <path d="M206 187 L201 213 L216 213 L212 187 Z M200 213 l2 6 l3 -6 Z M207 213 l2 6 l3 -6 Z M213 213 l2 6 l3 -6 Z" />
        <path d="M233 188 L228 216 L243 216 L238 188 Z M227 216 l2 6 l3 -6 Z M234 216 l2 6 l3 -6 Z M240 216 l2 6 l3 -6 Z" />
      </g>
      {/* mouth line */}
      <path d="M249 170 L296 171 L296 173 L251 175 Z" fill={plate} />
      <g fill={sil}>
        <path d="M258 171 l2 4 l2 -4 Z M268 171 l2 4 l2 -4 Z M278 171 l2 4 l2 -4 Z M288 171 l2 4 l2 -4 Z" />
        <path d="M263 175 l2 -4 l2 4 Z M283 175 l2 -4 l2 4 Z" />
      </g>
      {/* eye */}
      <ellipse cx="252" cy="160" rx="5.4" ry="3.4" fill="#c2974c" />
      <ellipse cx="252" cy="160" rx="1.4" ry="2.8" fill="#180d05" />
    </>
  )
}

function Escavador({ sil }) {
  return (
    <>
      {/* legs (6) */}
      <g fill="none" stroke={sil} strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M98 168 L80 190 L72 210" />
        <path d="M106 170 L96 192 L90 210" />
        <path d="M114 170 L118 192 L122 210" />
        <path d="M124 170 L136 192 L144 210" />
        <path d="M136 168 L152 190 L162 210" />
        <path d="M148 168 L168 188 L180 210" />
      </g>
      {/* antennae */}
      <g fill="none" stroke={sil} strokeWidth="2.6" strokeLinecap="round">
        <path d="M58 138 C50 124 44 118 36 116" />
        <path d="M66 136 C62 120 60 112 56 104" />
      </g>
      {/* tail beads + stinger */}
      <g fill={sil}>
        <circle cx="196" cy="148" r="9" />
        <circle cx="205" cy="137" r="8.4" />
        <circle cx="212" cy="124" r="7.6" />
        <circle cx="214" cy="110" r="6.8" />
        <circle cx="209" cy="96" r="6" />
        <circle cx="199" cy="85" r="5.2" />
        <circle cx="188" cy="79" r="4.6" />
        <path d="M182 72 L166 93 L193 83 Z" />
      </g>
      {/* head, thorax, abdomen */}
      <g fill={sil}>
        <ellipse cx="70" cy="152" rx="21" ry="17" />
        <path d="M52 146 C40 141 33 147 28 142 C35 151 44 153 53 153 Z" />
        <path d="M52 159 C40 164 33 158 28 163 C35 154 44 152 53 152 Z" />
        <ellipse cx="110" cy="155" rx="21" ry="16" />
        <ellipse cx="142" cy="156" rx="17" ry="15" />
        <ellipse cx="170" cy="158" rx="14" ry="13" />
        <ellipse cx="192" cy="160" rx="11" ry="11" />
      </g>
      {/* compound eye */}
      <circle cx="62" cy="148" r="3.4" fill="#9a2c22" />
    </>
  )
}

function Mortalia({ sil }) {
  const wing = (
    <path d="M158 112 C192 90 230 78 282 74 L262 100 C274 104 280 112 288 122 L262 124 C272 132 276 142 280 156 L252 146 C258 158 256 166 250 176 C226 160 200 150 184 150 C170 142 164 132 158 140 Z" />
  )
  return (
    <>
      {/* wings */}
      <g fill={sil}>
        {wing}
        <g transform="translate(300,0) scale(-1,1)">{wing}</g>
      </g>
      {/* finger bones */}
      <g fill="none" stroke="#241b11" strokeWidth="1.8" strokeLinecap="round">
        <path d="M156 118 L280 76" />
        <path d="M156 122 L286 122" />
        <path d="M156 128 L278 156" />
        <path d="M144 118 L20 76" />
        <path d="M144 122 L14 122" />
        <path d="M144 128 L22 156" />
      </g>
      {/* body, head, ears */}
      <g fill={sil}>
        <ellipse cx="150" cy="120" rx="13" ry="22" />
        <circle cx="150" cy="96" r="12" />
        <path d="M142 88 L138 76 L149 87 Z M158 88 L162 76 L151 87 Z" />
        {/* tail + stinger */}
        <path d="M150 140 C148 160 150 178 150 192" stroke={sil} strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="150" cy="198" r="6.4" />
        <path d="M145 200 L150 220 L155 200 Z" />
      </g>
      {/* eyeless — Mortália não possui olhos */}
    </>
  )
}

function Afogado({ sil, plate }) {
  return (
    <>
      {/* harpoon */}
      <g fill="none" stroke="#4a3a22" strokeWidth="3.4" strokeLinecap="round">
        <path d="M98 176 L120 60" />
        <path d="M120 60 L111 52 M120 60 L129 52 M121 66 L109 66 M121 66 L133 66" />
      </g>
      {/* arms */}
      <g fill="none" stroke={sil} strokeWidth="9" strokeLinecap="round" strokeLinejoin="round">
        <path d="M130 104 L106 140 L98 170" />
        <path d="M170 104 L196 134 L201 156" />
      </g>
      {/* clawed hands */}
      <g fill="none" stroke={sil} strokeWidth="2.4" strokeLinecap="round">
        <path d="M98 170 l-5 9 M98 170 l0 11 M98 170 l5 9" />
        <path d="M201 156 l-5 9 M201 156 l1 11 M201 156 l6 8" />
      </g>
      {/* torso + tail */}
      <g fill={sil}>
        <path d="M128 98 C122 116 128 138 138 152 L162 152 C172 138 178 116 172 98 C162 92 150 91 150 91 C150 91 138 92 128 98 Z" />
        <path d="M150 152 C143 168 141 182 150 196 C159 182 157 168 150 152 Z" />
        <path d="M150 192 C140 208 131 220 124 234 C139 228 146 226 150 220 C154 226 161 228 176 234 C169 220 160 208 150 192 Z" />
      </g>
      {/* head */}
      <path d="M150 40 C167 40 177 50 177 63 C177 76 164 84 150 84 C136 84 123 76 123 63 C123 50 133 40 150 40 Z" fill={sil} />
      {/* gills */}
      <g stroke={plate} strokeWidth="1.8" strokeLinecap="round">
        <path d="M129 64 l-7 4 M131 70 l-7 4 M133 76 l-7 4" />
        <path d="M171 64 l7 4 M169 70 l7 4 M167 76 l7 4" />
      </g>
      {/* grim toothed mouth — dentes afiados e expostos */}
      <path d="M132 71 C145 75 155 75 168 71 L168 77 C155 81 145 81 132 77 Z" fill={plate} />
      <g fill={sil}>
        <path d="M136 72 l2 4 l2 -4 Z M142 72 l2 4 l2 -4 Z M148 72 l2 4 l2 -4 Z M154 72 l2 4 l2 -4 Z M160 72 l2 4 l2 -4 Z" />
      </g>
      {/* barbels */}
      <g fill="none" stroke={sil} strokeWidth="2.4" strokeLinecap="round">
        <path d="M134 73 C126 86 121 98 119 112" />
        <path d="M166 73 C174 86 179 98 181 112" />
      </g>
      {/* eyes */}
      <circle cx="140" cy="58" r="4.4" fill="#9c855c" />
      <circle cx="160" cy="58" r="4.4" fill="#9c855c" />
      <circle cx="140" cy="58" r="1.8" fill="#180d05" />
      <circle cx="160" cy="58" r="1.8" fill="#180d05" />
    </>
  )
}

function Darko() {
  const sil = '#090807'
  return (
    <>
      {/* arms — extremely long */}
      <g fill="none" stroke={sil} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M144 66 C124 96 118 150 120 196" />
        <path d="M156 66 C176 96 182 150 180 196" />
      </g>
      {/* long fingers */}
      <g fill="none" stroke={sil} strokeWidth="2.4" strokeLinecap="round">
        <path d="M120 196 C116 212 113 224 110 236" />
        <path d="M120 196 C119 214 118 226 117 240" />
        <path d="M120 196 C123 213 125 226 126 240" />
        <path d="M120 196 C127 210 130 222 133 234" />
        <path d="M180 196 C184 212 187 224 190 236" />
        <path d="M180 196 C181 214 182 226 183 240" />
        <path d="M180 196 C177 213 175 226 174 240" />
        <path d="M180 196 C173 210 170 222 167 234" />
      </g>
      {/* legs */}
      <g fill="none" stroke={sil} strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M146 150 C142 188 140 214 139 238" />
        <path d="M154 150 C158 188 160 214 161 238" />
      </g>
      {/* feet */}
      <g fill="none" stroke={sil} strokeWidth="2.2" strokeLinecap="round">
        <path d="M139 238 l-7 4 M139 238 l-3 6 M139 238 l3 5" />
        <path d="M161 238 l7 4 M161 238 l3 6 M161 238 l-3 5" />
      </g>
      {/* torso + neck */}
      <path d="M143 58 C140 92 140 124 146 152 L154 152 C160 124 160 92 157 58 C153 54 147 54 143 58 Z" fill={sil} />
      {/* head */}
      <ellipse cx="150" cy="42" rx="12.5" ry="15.5" fill={sil} />
      {/* hollow eyes with a dim ember */}
      <ellipse cx="145" cy="40" rx="2.7" ry="3.6" fill="#000" />
      <ellipse cx="155" cy="40" rx="2.7" ry="3.6" fill="#000" />
      <circle cx="145" cy="41" r="1.1" fill="#5e1c16" />
      <circle cx="155" cy="41" r="1.1" fill="#5e1c16" />
    </>
  )
}

const SHAPES = {
  crocman: Crocman,
  escavador: Escavador,
  mortalia: Mortalia,
  afogado: Afogado,
  darko: Darko,
}

export default function CreatureSilhouette({ id, className = '' }) {
  const uid = useId().replace(/:/g, '')
  const plateId = `plate-${uid}`
  const shadeId = `shade-${uid}`
  const plateRef = `url(#${plateId})`
  const Shape = SHAPES[id] || Crocman

  return (
    <svg
      viewBox="0 0 300 300"
      className={`block h-full w-full ${className}`}
      role="img"
      aria-label={`Silhueta de ${id}`}
    >
      <defs>
        <radialGradient id={plateId} cx="50%" cy="42%" r="72%">
          <stop offset="0%" stopColor="#473726" />
          <stop offset="52%" stopColor="#241c12" />
          <stop offset="100%" stopColor="#0a0806" />
        </radialGradient>
        <radialGradient id={shadeId} cx="50%" cy="82%" r="40%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="300" height="300" fill={plateRef} />
      <rect width="300" height="300" fill={`url(#${shadeId})`} />
      <Shape sil={SIL} plate={plateRef} />
    </svg>
  )
}
