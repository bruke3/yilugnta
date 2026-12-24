import type { RunState } from '../../engine/types'
import type { Labels } from '../../i18n/labels'
import { buttonStyle } from '../../ui/button'
import { Eyes } from '../../ui/Eyes'

const crowd = Array.from({ length: 15 }, (_, index) => index)

export function HomeScreen({ t, run, onStart }: { t: Labels; run: RunState | null; onStart: () => void }) {
  const unfinished = run && !run.ending
  return (
    <>
      <div className="grid grid-cols-3 gap-x-4 gap-y-3.5">
        {crowd.map((index) => (
          <Eyes key={index} />
        ))}
      </div>
      <h1 tabIndex={-1} lang="am" className="text-center text-[68px] leading-[1.15]">
        ይሉኝታ
      </h1>
      <p className="text-center text-lg">{t.tagline}</p>
      <nav className="mt-auto grid grid-cols-2 gap-2.5">
        {unfinished && (
          <a href="#/game" className={`${buttonStyle.main} col-span-2`}>
            {t.resume(run.day)}
          </a>
        )}
        <a href="#/game" onClick={onStart} className={`${unfinished ? buttonStyle.plain : buttonStyle.main} col-span-2`}>
          {unfinished ? t.startOver : t.start}
        </a>
        <a href="#/collection" className={buttonStyle.plain}>
          {t.titles}
        </a>
        <a href="#/settings" className={buttonStyle.plain}>
          {t.settings}
        </a>
      </nav>
    </>
  )
}
