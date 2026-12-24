import { random } from './random'
import {
  meterNames,
  type Choice,
  type Deck,
  type EndingId,
  type Meters,
  type RunState,
  type SituationRules,
} from './types'

// The game rules from docs/prd.md, section 3. Change numbers here, then run the balance test.
export const lastDay = 30
const startValue = 45
const lastEarlyDay = 14
const followUpDelay = { min: 3, max: 8 }
const goodNameFrom = 80
const goodNameWeight = 3

export function startRun(seed: number, deck: Deck, previousRunIds: string[] = []): RunState {
  return dealSituation(
    {
      day: 1,
      meters: { money: startValue, reputation: startValue, family: startValue, peace: startValue },
      currentId: '',
      seenIds: [],
      previousRunIds,
      scheduled: [],
      history: [],
      rng: seed >>> 0,
    },
    deck,
  )
}

/** Applies one answer and returns a new state. The old state is never changed. */
export function answer(state: RunState, choice: Choice, deck: Deck): RunState {
  if (state.ending) return state

  const chosen = findSituation(deck, state.currentId)[choice]
  const meters = { ...state.meters }
  for (const name of meterNames) {
    meters[name] = Math.min(100, Math.max(0, meters[name] + (chosen.effects[name] ?? 0)))
  }

  const answered: RunState = {
    ...scheduleFollowUp(state, chosen.followUp),
    meters,
    history: [
      ...state.history,
      { id: state.currentId, choice, causeDay: state.currentCauseDay },
    ],
  }

  const ending = findEnding(meters, state.day)
  if (ending) return { ...answered, ending }
  return dealSituation({ ...answered, day: state.day + 1 }, deck)
}

export function findSituation<S extends SituationRules>(
  deck: { standalone: readonly S[]; followUps: readonly S[] },
  id: string,
): S {
  const matches = (situation: S) => situation.id === id
  const found = deck.standalone.find(matches) ?? deck.followUps.find(matches)
  if (!found) throw new Error(`Unknown situation: ${id}`)
  return found
}

function scheduleFollowUp(state: RunState, id: string | undefined): RunState {
  if (!id || state.seenIds.includes(id) || state.scheduled.some((item) => item.id === id)) {
    return state
  }
  const { value, next } = random(state.rng)
  const { min, max } = followUpDelay
  const dueDay = state.day + min + Math.floor(value * (max - min + 1))
  return {
    ...state,
    rng: next,
    scheduled:
      dueDay > lastDay
        ? state.scheduled
        : [...state.scheduled, { id, dueDay, causeDay: state.day }],
  }
}

function findEnding(meters: Meters, day: number): EndingId | undefined {
  const empty = meterNames.find((name) => meters[name] === 0)
  if (empty) return `${day <= lastEarlyDay ? 'early' : 'late'}-${empty}`
  if (day < lastDay) return undefined

  const highest = Math.max(...meterNames.map((name) => meters[name]))
  const best = meterNames.find((name) => meters[name] === highest) ?? 'money'
  return `survived-${best}`
}

function dealSituation(state: RunState, deck: Deck): RunState {
  // sort() keeps the original order for equal days, so the older promise comes first.
  const due = state.scheduled
    .filter((item) => item.dueDay <= state.day)
    .sort((a, b) => a.dueDay - b.dueDay)[0]
  if (due) {
    return {
      ...state,
      currentId: due.id,
      currentCauseDay: due.causeDay,
      seenIds: [...state.seenIds, due.id],
      scheduled: state.scheduled.filter((item) => item !== due),
    }
  }

  const seen = new Set(state.seenIds)
  const previous = new Set(state.previousRunIds)
  const unseen = deck.standalone.filter(({ id }) => !seen.has(id))
  const fresh = unseen.filter(({ id }) => !previous.has(id))
  const pool = fresh.length > 0 ? fresh : unseen
  const weights = pool.map(({ isRequest }) =>
    isRequest && state.meters.reputation >= goodNameFrom ? goodNameWeight : 1,
  )

  const { value, next } = random(state.rng)
  let remaining = value * weights.reduce((sum, weight) => sum + weight, 0)
  const picked = pool.find((_, index) => (remaining -= weights[index] ?? 0) < 0)
  // The content tests guarantee enough situations for a full run.
  if (!picked) throw new Error('The deck has run out of situations')

  return {
    ...state,
    rng: next,
    currentId: picked.id,
    currentCauseDay: undefined,
    seenIds: [...state.seenIds, picked.id],
  }
}
