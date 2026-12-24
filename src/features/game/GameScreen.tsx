import { useEffect, useEffectEvent, useState } from 'react'
import { deck } from '../../content'
import { findSituation, lastDay } from '../../engine/engine'
import { meterNames, type Choice, type Meter, type RunState } from '../../engine/types'
import type { Labels } from '../../i18n/labels'
import { say } from '../../i18n/say'
import type { Settings } from '../../storage/settings'
import { buttonStyle } from '../../ui/button'
import { MeterBars } from '../../ui/MeterBars'
import { SituationCard } from './SituationCard'

const leaveTime = 280
const prefersStill = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

type Props = {
  t: Labels
  settings: Settings
  run: RunState
  showHelp: boolean
  onAnswer: (choice: Choice) => void
}

export function GameScreen({ t, settings, run, showHelp, onAnswer }: Props) {
  const [preview, setPreview] = useState<Choice | null>(null)
  const [leaving, setLeaving] = useState<Choice | null>(null)

  const situation = findSituation(deck, run.currentId)
  const answers = { yes: say(situation.yes.label, settings), no: say(situation.no.label, settings) }
  const last = run.history.at(-1)
  const reaction = last && say(findSituation(deck, last.id)[last.choice].reaction, settings)

  const changedBy = (choice: Choice): Meter[] =>
    meterNames.filter((name) => situation[choice].effects[name] !== undefined)

  function choose(choice: Choice) {
    if (leaving) return // A second tap must not answer the next situation.
    setLeaving(choice)
    setPreview(choice)
    window.setTimeout(
      () => {
        setLeaving(null)
        setPreview(null)
        onAnswer(choice)
      },
      prefersStill() ? 0 : leaveTime,
    )
  }

  const onKey = useEffectEvent((event: KeyboardEvent) => {
    // Alt+Left means "back" in browsers, and a held key would answer many days.
    if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (event.key === 'ArrowRight') choose('yes')
    if (event.key === 'ArrowLeft') choose('no')
  })

  useEffect(() => {
    const listener = (event: KeyboardEvent) => onKey(event)
    window.addEventListener('keydown', listener)
    return () => window.removeEventListener('keydown', listener)
  }, [])

  return (
    <>
      <header className="flex items-center justify-between gap-3">
        <h1 tabIndex={-1} className="text-xl">
          {t.day(run.day)}
        </h1>
        <span className="text-sm">{t.daysLeft(lastDay - run.day)}</span>
        <a href="#/home" className="-my-2 flex min-h-11 items-center px-1 underline underline-offset-4">
          {t.home}
        </a>
      </header>
      <MeterBars meters={run.meters} t={t} marked={preview ? changedBy(preview) : []} />
      <p aria-live="polite" className="flex min-h-11 items-center justify-center text-center text-[15px] leading-snug">
        {reaction ?? (showHelp && t.howToPlay)}
      </p>
      <SituationCard
        key={run.day}
        who={situation.who}
        text={say(situation.text, settings)}
        answers={answers}
        leaving={leaving}
        onPreview={setPreview}
        onAnswer={choose}
      />
      <div className="grid grid-cols-2 gap-2.5">
        {(['no', 'yes'] as const).map((choice) => (
          <button
            key={choice}
            type="button"
            aria-describedby={`${choice}-changes`}
            onClick={() => choose(choice)}
            onFocus={() => setPreview(choice)}
            onBlur={() => setPreview(null)}
            onPointerEnter={() => setPreview(choice)}
            onPointerLeave={() => setPreview(null)}
            className={`${buttonStyle.plain} min-h-16 flex-col text-[15px] leading-tight`}
          >
            <span aria-hidden="true" className="font-black">
              {choice === 'no' ? '←' : '→'}
            </span>
            {answers[choice]}
            <span id={`${choice}-changes`} hidden>
              {t.changes(changedBy(choice).map((name) => t.meters[name]).join(', '))}
            </span>
          </button>
        ))}
      </div>
    </>
  )
}
