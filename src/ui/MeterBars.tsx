import { meterNames, type Meter, type Meters } from '../engine/types'
import type { Labels } from '../i18n/labels'

export const lowBelow = 20

type Props = { meters: Meters; t: Labels; marked?: readonly Meter[] }

/** The four meters. "marked" adds a dot to those that the previewed answer would change. */
export function MeterBars({ meters, t, marked = [] }: Props) {
  return (
    <div className="grid grid-cols-4 gap-2 text-center text-[13px] leading-snug">
      {meterNames.map((name) => {
        const value = meters[name]
        const low = value < lowBelow
        return (
          <div key={name}>
            <div
              aria-hidden="true"
              className={`mx-auto mb-0.5 size-2.5 rounded-full bg-ink ${marked.includes(name) ? '' : 'invisible'}`}
            />
            <div
              role="meter"
              aria-label={t.meters[name]}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={value}
              aria-valuetext={low ? `${value}, ${t.low}` : `${value}`}
              className="h-4 overflow-hidden rounded-full border-3 border-ink bg-paper"
            >
              <div
                className={`h-full transition-[width] duration-350 ${low ? 'bg-red' : 'bg-blue'}`}
                style={{ width: `${value}%` }}
              />
            </div>
            <span aria-hidden="true" className={low ? 'font-black' : undefined}>
              {t.meters[name]}
              {low && ' !'}
            </span>
          </div>
        )
      })}
    </div>
  )
}
