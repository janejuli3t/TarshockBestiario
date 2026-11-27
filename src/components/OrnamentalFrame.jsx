// An ornate gilt frame drawn in SVG, wrapping a square plate (the silhouette).
// Corner flourishes + top/bottom medallions evoke an old bestiary plate.

function Corner({ transform }) {
  return (
    <g
      transform={transform}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
    >
      <path d="M5 27 C5 14 14 5 27 5" strokeWidth="1" strokeOpacity="0.7" />
      <path d="M8.5 31 C8.5 19 19 8.5 31 8.5" strokeWidth="0.8" strokeOpacity="0.4" />
      {/* inner curl */}
      <path d="M8 27 C3 24 6 16 11 18 C15 19.6 13 25 9.5 23.5" strokeWidth="0.9" strokeOpacity="0.6" />
      {/* corner thorn */}
      <path d="M14 6.5 l2.4 -3.4 l2.4 3.4" strokeWidth="0.8" strokeOpacity="0.45" />
      {/* corner stud */}
      <circle cx="5.5" cy="5.5" r="1.7" fill="currentColor" stroke="none" opacity="0.75" />
    </g>
  )
}

function Medallion({ transform }) {
  return (
    <g transform={transform}>
      <circle r="3.6" fill="#0c0a07" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.65" vectorEffect="non-scaling-stroke" />
      <path
        d="M0 -2.4 C0.5 -0.6 0.6 -0.5 2.4 0 C0.6 0.5 0.5 0.6 0 2.4 C-0.5 0.6 -0.6 0.5 -2.4 0 C-0.6 -0.5 -0.5 -0.6 0 -2.4 Z"
        fill="currentColor"
        opacity="0.8"
      />
    </g>
  )
}

export default function OrnamentalFrame({ children, className = '' }) {
  return (
    <div className={`relative aspect-square select-none ${className}`}>
      {/* the plate / artwork */}
      <div className="absolute inset-[6.5%] overflow-hidden bg-ink-950 shadow-[inset_0_0_30px_rgba(0,0,0,0.8)]">
        {children}
      </div>

      {/* gilt frame overlay */}
      <svg
        viewBox="0 0 100 100"
        preserveAspectRatio="xMidYMid meet"
        className="pointer-events-none absolute inset-0 h-full w-full text-gold"
        aria-hidden="true"
      >
        <rect x="2" y="2" width="96" height="96" fill="none" stroke="currentColor" strokeOpacity="0.5" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        <rect x="4.5" y="4.5" width="91" height="91" fill="none" stroke="currentColor" strokeOpacity="0.28" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />

        <Corner transform="translate(0,0)" />
        <Corner transform="translate(100,0) scale(-1,1)" />
        <Corner transform="translate(0,100) scale(1,-1)" />
        <Corner transform="translate(100,100) scale(-1,-1)" />

        <Medallion transform="translate(50,4.5)" />
        <Medallion transform="translate(50,95.5)" />
      </svg>
    </div>
  )
}
