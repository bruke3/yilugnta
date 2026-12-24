import type { ReactNode } from 'react'
import type { Character } from '../content'
import { Eye } from './Eyes'

const ink = '#1c1411'
const line = { stroke: ink, strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

type Look = {
  background: string
  skin: string
  shirt: string
  /** Drawn behind the head. */
  back?: ReactNode
  /** Drawn over the forehead. */
  front?: ReactNode
  mouth: ReactNode
}

const shortHair = (
  <path d="M86 88q2-62 64-62t64 62q-14-26-64-26t-64 26z" fill={ink} {...line} />
)

const looks: Record<Character, Look> = {
  friend: {
    background: 'bg-leaf',
    skin: '#8a5232',
    shirt: '#a9d3ea',
    back: <circle cx="150" cy="92" r="88" fill={ink} />,
    mouth: <path d="M124 152q26 22 52 0z" fill="#fff" {...line} />,
  },
  mate: {
    background: 'bg-sky',
    skin: '#a86a41',
    shirt: '#f6b81c',
    front: shortHair,
    mouth: <path d="M130 156q22 10 42-6" fill="none" {...line} />,
  },
  mom: {
    background: 'bg-pink',
    skin: '#9a5c38',
    shirt: '#fffdf7',
    back: (
      <>
        <path d="M62 250q-22-226 88-232t88 232z" fill="#fffdf7" {...line} />
        <path d="M78 250q-18-206 72-212t72 212" fill="none" stroke="#c92f1c" strokeWidth="7" />
        <path d="M90 250q-14-190 60-196t60 196" fill="none" stroke="#2f7d4f" strokeWidth="5" />
      </>
    ),
    front: <path d="M90 92q8-46 60-46t60 46q-30-24-60-24t-60 24z" fill={ink} />,
    mouth: <path d="M130 158q20-12 40 0" fill="none" {...line} />,
  },
  uncle: {
    background: 'bg-sun',
    skin: '#7b4729',
    shirt: '#1b4db1',
    front: (
      <>
        <path d="M96 58q6-50 54-50t54 50z" fill="#8f8578" {...line} />
        <path d="M66 60h168" {...line} strokeWidth="14" />
      </>
    ),
    mouth: <path d="M118 146q32-18 64 0q-32 12-64 0z" fill={ink} {...line} />,
  },
  neighbor: {
    background: 'bg-blue',
    skin: '#94583a',
    shirt: '#f3a6a0',
    back: <circle cx="150" cy="26" r="26" fill={ink} />,
    front: <path d="M84 94q2-64 66-64t66 64q-22-34-66-40q-44 6-66 40z" fill={ink} {...line} />,
    mouth: <path d="M134 154q16-10 32 0q-16 12-32 0z" fill="#c92f1c" {...line} />,
  },
  lecturer: {
    background: 'bg-red',
    skin: '#6f3f26',
    shirt: '#8f8578',
    front: (
      <g fill="none" {...line}>
        <path d="M90 84h58v36h-58zM152 84h58v36h-58zM148 96h4" />
      </g>
    ),
    mouth: (
      <>
        <path d="M92 138q10 50 58 50t58-50q-20 8-32 4q-26-10-52 0q-12 4-32-4z" fill="#8f8578" {...line} />
        <path d="M134 158h32" {...line} />
      </>
    ),
  },
}

type Props = { who: Character; closed?: boolean; background?: string }

/** A character portrait that fills its parent. Decorative: the text tells the story. */
export function Face({ who, closed = false, background }: Props) {
  const look = looks[who]
  return (
    <div data-testid="portrait" className={`relative flex-1 border-b-3 border-ink ${background ?? look.background}`}>
      {/* Absolute, so the drawing shrinks on short phones instead of stretching the card. */}
      <svg
        viewBox="0 0 300 250"
        aria-hidden="true"
        className="absolute inset-0 size-full"
        preserveAspectRatio="xMidYMax meet"
      >
        {look.back}
        <path d="M28 256q6-56 84-64h76q78 8 84 64z" fill={look.shirt} {...line} />
        <path d="M128 160v36q22 18 44 0v-36z" fill={look.skin} {...line} />
        <path d="M88 96q0-60 62-60t62 60q0 84-62 84t-62-84z" fill={look.skin} {...line} />
        <Eye x={120} y={102} closed={closed} />
        <Eye x={180} y={102} closed={closed} />
        {look.front}
        <path d="M96 74q22-12 44-2M160 72q22-10 44 2M150 104q-9 24-2 28q6 3 11-1" fill="none" {...line} />
        {look.mouth}
      </svg>
    </div>
  )
}
