/** In this order, because the PRD uses it to settle ties. */
export const meterNames = ['money', 'reputation', 'family', 'peace'] as const

export type Meter = (typeof meterNames)[number]
export type Meters = Record<Meter, number>
export type Choice = 'yes' | 'no'
export type Size = -20 | -10 | -5 | 5 | 10 | 20
export type EndingId = `${'early' | 'late' | 'survived'}-${Meter}`

/** The parts of an answer that the rules need. Text belongs to the content folder. */
export type AnswerRules = {
  effects: Partial<Record<Meter, Size>>
  /** ID of a situation that this answer brings back later. */
  followUp?: string
}

export type SituationRules = {
  id: string
  /** Someone asks for something. A very good reputation attracts more of these. */
  isRequest: boolean
  yes: AnswerRules
  no: AnswerRules
}

export type Deck = {
  standalone: readonly SituationRules[]
  followUps: readonly SituationRules[]
}

export type HistoryEntry = {
  id: string
  choice: Choice
  /** For a follow-up: the day of the choice that caused it. */
  causeDay?: number
}

export type RunState = {
  day: number
  meters: Meters
  currentId: string
  /** Set when the current situation is a follow-up. */
  currentCauseDay?: number
  seenIds: string[]
  previousRunIds: string[]
  scheduled: { id: string; dueDay: number; causeDay: number }[]
  history: HistoryEntry[]
  /** Position in the random sequence. */
  rng: number
  ending?: EndingId
}
