import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import type { Character } from '../../content'
import type { Choice } from '../../engine/types'
import { Face } from '../../ui/Face'

const previewFrom = 24
const answerFrom = 90
const farthestLook = 13

type Props = {
  who: Character
  text: string
  answers: Record<Choice, string>
  /** Set while the card leaves the screen. */
  leaving: Choice | null
  onPreview: (choice: Choice | null) => void
  onAnswer: (choice: Choice) => void
}

/** Follows the finger. Letting go past 90 px answers; letting go earlier springs back. */
export function SituationCard({ who, text, answers, leaving, onPreview, onAnswer }: Props) {
  const [distance, setDistance] = useState(0)
  const [dragging, setDragging] = useState(false)
  const startX = useRef(0)

  const side: Choice = distance > 0 ? 'yes' : 'no'
  const previewing = Math.abs(distance) >= previewFrom

  function grab(event: PointerEvent<HTMLDivElement>) {
    if (leaving || !event.isPrimary || event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    startX.current = event.clientX
    setDragging(true)
  }

  function move(event: PointerEvent) {
    if (!dragging) return
    const next = event.clientX - startX.current
    setDistance(next)
    onPreview(Math.abs(next) < previewFrom ? null : next > 0 ? 'yes' : 'no')
  }

  function release() {
    if (!dragging) return
    setDragging(false)
    if (Math.abs(distance) >= answerFrom) return onAnswer(side)
    cancel()
  }

  /** The browser took over, for example to scroll. */
  function cancel() {
    setDragging(false)
    setDistance(0)
    onPreview(null)
  }

  const x = leaving ? (leaving === 'yes' ? 480 : -480) : distance
  const look = Math.max(-farthestLook, Math.min(farthestLook, x / 7))
  const style = {
    transform: `translateX(${x}px) rotate(${Math.max(-14, Math.min(14, x / 22))}deg)`,
    '--look': look,
  } as CSSProperties

  return (
    <div
      data-testid="card"
      onPointerDown={grab}
      onPointerMove={move}
      onPointerUp={release}
      onPointerCancel={cancel}
      style={style}
      className={`relative flex min-h-52 flex-1 cursor-grab touch-pan-y flex-col overflow-hidden rounded-[22px] border-3 border-ink bg-paper select-none ${
        dragging ? '' : leaving ? 'transition-transform duration-280 ease-in' : 'transition-transform duration-200 ease-out'
      }`}
    >
      <Face who={who} />
      <p aria-live="polite" className="min-h-28 px-4 pt-3 pb-3.5 text-[19px] leading-[1.5]">
        {text}
      </p>
      {previewing && (
        <p
          aria-hidden="true"
          className="absolute inset-x-3.5 top-3.5 rounded-xl bg-ink px-3 py-2 text-center text-lg font-black text-white"
        >
          {answers[side]}
        </p>
      )}
    </div>
  )
}
