import { useEffect, useRef, useState, type RefObject } from 'react'
import type { Labels } from '../../i18n/labels'
import { buttonStyle } from '../../ui/button'
import { drawResult, type Result } from './resultImage'
import { shareFile } from './shareFile'

type Props = { t: Labels; result: Result; card: RefObject<HTMLElement | null> }

export function ShareButton({ t, result, card }: Props) {
  const [message, setMessage] = useState<string | null>(null)
  const image = useRef<Promise<File> | null>(null)
  const busy = useRef(false)

  function draw() {
    const portrait = card.current?.querySelector('svg')
    const drawing = portrait ? drawResult(result, portrait, t) : Promise.reject(new Error('No portrait'))
    drawing.catch(() => {
      image.current = null // The next tap tries again.
    })
    image.current = drawing
    return drawing
  }

  // Drawn before the tap, because browsers open the share menu only right after one.
  useEffect(() => {
    void draw().catch(() => {})
    // Once is enough: a finished run never changes.
  }, [])

  async function share() {
    if (busy.current) return
    busy.current = true
    setMessage(null)
    try {
      const outcome = await shareFile(await (image.current ?? draw()))
      if (outcome === 'saved') setMessage(t.imageSaved)
    } catch {
      setMessage(t.shareFailed)
    } finally {
      busy.current = false
    }
  }

  return (
    <button type="button" className={buttonStyle.main} onClick={share}>
      <span aria-live="polite">{message ?? t.share}</span>
    </button>
  )
}
