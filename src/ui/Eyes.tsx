const line = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

/** One eye, for use inside an SVG. The pupil moves sideways with the --look CSS variable. */
export function Eye({ x, y, closed }: { x: number; y: number; closed: boolean }) {
  if (closed) return <path d={`M${x - 24} ${y}q24 16 48 0`} {...line} />
  return (
    <>
      <path d={`M${x - 26} ${y}q26-27 52 0q-26 22-52 0z`} {...line} fill="#fff" />
      <circle className="pupil" cx={x} cy={y - 2} r={9} fill="currentColor" />
    </>
  )
}

/** The pair of eyes used across the game. Decorative, so screen readers skip it. */
export function Eyes({ closed = false, className }: { closed?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 130 52" aria-hidden="true" className={className}>
      <Eye x={34} y={30} closed={closed} />
      <Eye x={96} y={30} closed={closed} />
      {!closed && <path d="M10 10q22-10 44-2M76 8q22-8 44 2" {...line} />}
    </svg>
  )
}
