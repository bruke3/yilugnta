import { useRef } from 'react'
import { deck, endings } from '../../content'
import { findSituation } from '../../engine/engine'
import type { EndingId, RunState } from '../../engine/types'
import type { Labels } from '../../i18n/labels'
import { say } from '../../i18n/say'
import type { Settings } from '../../storage/settings'
import { buttonStyle } from '../../ui/button'
import { Face } from '../../ui/Face'
import { MeterBars } from '../../ui/MeterBars'
import { ShareButton } from './ShareButton'

type Props = {
  t: Labels
  settings: Settings
  run: RunState
  ending: EndingId
  onPlayAgain: () => void
}

/** The latest follow-up in the run, traced back to the choice that started it. */
function findCause(run: RunState) {
  const causeDay = run.history.findLast((entry) => entry.causeDay !== undefined)?.causeDay
  const cause = causeDay === undefined ? undefined : run.history[causeDay - 1]
  return causeDay !== undefined && cause
    ? { day: causeDay, answer: findSituation(deck, cause.id)[cause.choice].label }
    : undefined
}

export function EndingScreen({ t, settings, run, ending, onPlayAgain }: Props) {
  const survived = ending.startsWith('survived')
  const { title, line } = endings[ending]
  const last = run.history.at(-1)
  const final = last && findSituation(deck, last.id)
  const cause = findCause(run)
  const card = useRef<HTMLElement>(null)
  const summary = survived ? t.survived : t.endedOn(run.day)

  return (
    <>
      {last && final && (
        <p className="text-center text-[15px] leading-snug">{say(final[last.choice].reaction, settings)}</p>
      )}
      <section ref={card} className="flex min-h-52 flex-1 flex-col overflow-hidden rounded-[22px] border-3 border-ink bg-paper">
        <Face who={final?.who ?? 'friend'} closed={!survived} background={survived ? 'bg-leaf' : 'bg-red'} />
        <div className="px-4 py-3">
          <p>{summary}</p>
          <h1 tabIndex={-1} className="text-[27px] leading-tight">
            {say(title, settings)}
          </h1>
          <p>{say(line, settings)}</p>
        </div>
      </section>
      <MeterBars meters={run.meters} t={t} />
      {cause && (
        <p className="rounded-[14px] border-3 border-ink bg-sky px-3 py-2 text-[15px]">
          {t.cameBack(cause.day, say(cause.answer, settings))}
        </p>
      )}
      <ShareButton
        t={t}
        card={card}
        result={{ summary, title: say(title, settings), line: say(line, settings), survived, meters: run.meters }}
      />
      <div className="flex gap-2.5 *:grow">
        <button type="button" className={buttonStyle.plain} onClick={onPlayAgain}>
          {t.playAgain}
        </button>
        <a href="#/collection" className={buttonStyle.plain}>
          {t.titles}
        </a>
        <a href="#/home" className={buttonStyle.plain}>
          {t.home}
        </a>
      </div>
    </>
  )
}
