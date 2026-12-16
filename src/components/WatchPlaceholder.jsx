function WatchPlaceholder({ id, tone = '#1b2a41', label }) {
  const hourAngle = (id * 47) % 360
  const minuteAngle = (id * 113) % 360
  const ticks = Array.from({ length: 12 }, (_, i) => i * 30)

  return (
    <svg
      className="watch-placeholder"
      viewBox="0 0 200 200"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
    >
      <defs>
        <radialGradient id={`bg-${id}`} cx="50%" cy="40%" r="75%">
          <stop offset="0%" stopColor="#2a2418" />
          <stop offset="100%" stopColor="#0b0c10" />
        </radialGradient>
        <linearGradient id={`case-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e6c677" />
          <stop offset="100%" stopColor="#8a6d2b" />
        </linearGradient>
      </defs>

      <rect width="200" height="200" fill={`url(#bg-${id})`} />
      <rect x="82" y="0" width="36" height="200" rx="6" fill="#1a1a1f" />
      <rect x="158" y="94" width="8" height="12" rx="2" fill="#c9a44c" />
      <circle cx="100" cy="100" r="58" fill={`url(#case-${id})`} />
      <circle cx="100" cy="100" r="50" fill={tone} />

      {ticks.map((angle) => (
        <line
          key={angle}
          x1="100"
          y1="56"
          x2="100"
          y2={angle % 90 === 0 ? 65 : 61}
          stroke="#e6c677"
          strokeWidth={angle % 90 === 0 ? 3 : 1.5}
          transform={`rotate(${angle} 100 100)`}
        />
      ))}

      <line x1="100" y1="100" x2="100" y2="78" stroke="#f4f1e8" strokeWidth="4"
        strokeLinecap="round" transform={`rotate(${hourAngle} 100 100)`} />
      <line x1="100" y1="100" x2="100" y2="64" stroke="#f4f1e8" strokeWidth="3"
        strokeLinecap="round" transform={`rotate(${minuteAngle} 100 100)`} />
      <circle cx="100" cy="100" r="4" fill="#c9a44c" />
    </svg>
  )
}

export default WatchPlaceholder