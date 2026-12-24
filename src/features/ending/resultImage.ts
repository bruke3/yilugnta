import { meterNames, type Meters } from '../../engine/types'
import type { Labels } from '../../i18n/labels'
import { lowBelow } from '../../ui/MeterBars'
import { wrapText } from './wrapText'

export type Result = {
  /** For example "Ended on day 8". */
  summary: string
  title: string
  line: string
  survived: boolean
  meters: Meters
}

const width = 1080
const height = 1350
const margin = 60
const contentWidth = width - margin * 2
const card = { top: 180, bottom: 1120, padding: 48 }
const outline = 9

const font = (weight: 500 | 900, size: number) => `${weight} ${size}px "Noto Sans Ethiopic", sans-serif`
const color = (name: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(`--color-${name}`).trim()

/** Turns the portrait on the page into a picture that a canvas can draw. */
async function loadPortrait(portrait: SVGElement, size: { width: number; height: number }) {
  const copy = portrait.cloneNode(true) as SVGElement
  copy.removeAttribute('class')
  copy.setAttribute('width', String(size.width))
  copy.setAttribute('height', String(size.height))
  copy.setAttribute('color', color('ink')) // The eyes use the color of the text around them.
  const image = new Image()
  image.src = `data:image/svg+xml,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
  await image.decode()
  return image
}

/** Draws the result as a PNG file. Everything happens on the device. */
export async function drawResult(result: Result, portrait: SVGElement, t: Labels): Promise<File> {
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = height
  const pen = canvas.getContext('2d')
  if (!pen) throw new Error('This browser cannot draw images')

  // A canvas does not wait for fonts, so load every letter it needs first.
  const words = [t.tagline, result.summary, result.title, result.line, ...Object.values(t.meters), 'ይሉኝታ !'].join(' ')
  await Promise.all([document.fonts.load(font(500, 40), words), document.fonts.load(font(900, 40), words)])

  const ink = color('ink')
  const measure = (text: string) => pen.measureText(text).width
  const write = (text: string, x: number, y: number) => {
    pen.fillStyle = ink
    pen.fillText(text, x, y)
  }

  pen.fillStyle = color('sun')
  pen.fillRect(0, 0, width, height)
  pen.textAlign = 'center'
  pen.font = font(900, 100)
  write('ይሉኝታ', width / 2, 132)

  // Lay out the text first. The portrait gets the space that is left.
  const textWidth = contentWidth - card.padding * 2
  pen.font = font(900, 76)
  const titleLines = wrapText(result.title, textWidth, measure)
  pen.font = font(500, 42)
  const bodyLines = wrapText(result.line, textWidth, measure)
  const textHeight = 90 + titleLines.length * 94 + bodyLines.length * 60 + 40
  const portraitHeight = card.bottom - card.top - textHeight

  pen.save()
  pen.beginPath()
  pen.roundRect(margin, card.top, contentWidth, card.bottom - card.top, 60)
  pen.clip()
  pen.fillStyle = color('paper')
  pen.fillRect(margin, card.top, contentWidth, card.bottom - card.top)
  pen.fillStyle = color(result.survived ? 'leaf' : 'red')
  pen.fillRect(margin, card.top, contentWidth, portraitHeight)
  const image = await loadPortrait(portrait, { width: contentWidth, height: portraitHeight })
  pen.drawImage(image, margin, card.top, contentWidth, portraitHeight)
  pen.fillStyle = ink
  pen.fillRect(margin, card.top + portraitHeight - outline, contentWidth, outline)
  pen.restore()
  pen.strokeStyle = ink
  pen.lineWidth = outline
  pen.stroke()

  pen.textAlign = 'left'
  const left = margin + card.padding
  let y = card.top + portraitHeight + 72
  pen.font = font(500, 42)
  write(result.summary, left, y)
  pen.font = font(900, 76)
  y += 4
  for (const line of titleLines) write(line, left, (y += 92))
  pen.font = font(500, 42)
  y += 6
  for (const line of bodyLines) write(line, left, (y += 60))

  const gap = 24
  const barWidth = (contentWidth - gap * 3) / 4
  pen.textAlign = 'center'
  meterNames.forEach((name, index) => {
    const value = result.meters[name]
    const low = value < lowBelow
    const x = margin + index * (barWidth + gap)
    pen.save()
    pen.beginPath()
    pen.roundRect(x, 1160, barWidth, 44, 22)
    pen.clip()
    pen.fillStyle = color('paper')
    pen.fillRect(x, 1160, barWidth, 44)
    pen.fillStyle = color(low ? 'red' : 'blue')
    pen.fillRect(x, 1160, (barWidth * value) / 100, 44)
    pen.restore()
    pen.stroke()
    pen.font = font(low ? 900 : 500, 34)
    write(low ? `${t.meters[name]} !` : t.meters[name], x + barWidth / 2, 1248)
  })
  pen.font = font(500, 34)
  write(t.tagline, width / 2, 1315)

  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) throw new Error('The image could not be created')
  return new File([blob], 'yilugnta.png', { type: 'image/png' })
}
