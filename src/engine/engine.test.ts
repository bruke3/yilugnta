import { describe, expect, it } from 'vitest'
import { answer, startRun } from './engine'
import type { AnswerRules, Choice, Deck, RunState, SituationRules } from './types'

const nothing: AnswerRules = { effects: {} }

function situation(id: string, rules: Partial<SituationRules> = {}): SituationRules {
  return { id, isRequest: false, yes: nothing, no: nothing, ...rules }
}

function deckOf(rules: Partial<SituationRules> = {}, followUps: SituationRules[] = []): Deck {
  return {
    standalone: Array.from({ length: 40 }, (_, index) => situation(`s${index}`, rules)),
    followUps,
  }
}

function play(state: RunState, choices: Choice[], deck: Deck): RunState {
  return choices.reduce((current, choice) => answer(current, choice, deck), state)
}

const times = (count: number, choice: Choice = 'yes') => Array<Choice>(count).fill(choice)

describe('meters', () => {
  it('start at 45 and change by the chosen answer only', () => {
    const deck = deckOf({ yes: { effects: { money: -10 } }, no: { effects: { peace: 5 } } })
    const run = startRun(1, deck)
    expect(answer(run, 'yes', deck).meters).toEqual({ money: 35, reputation: 45, family: 45, peace: 45 })
    expect(answer(run, 'no', deck).meters).toEqual({ money: 45, reputation: 45, family: 45, peace: 50 })
  })

  it('never go above 100', () => {
    const deck = deckOf({ yes: { effects: { family: 20 } } })
    expect(play(startRun(1, deck), times(5), deck).meters.family).toBe(100)
  })
})

describe('endings', () => {
  it('collapses early up to day 14 and late from day 15', () => {
    const run = startRun(1, deckOf())
    const deck = deckOf({ yes: { effects: { peace: -20 } } })
    const weak = { ...run, meters: { ...run.meters, peace: 10 } }
    expect(answer({ ...weak, day: 14 }, 'yes', deck)).toMatchObject({ ending: 'early-peace', meters: { peace: 0 } })
    expect(answer({ ...weak, day: 15 }, 'yes', deck).ending).toBe('late-peace')
    expect(answer({ ...weak, day: 30 }, 'yes', deck).ending).toBe('late-peace')
  })

  it('uses the PRD order when two meters empty together', () => {
    const deck = deckOf({ yes: { effects: { family: -20, reputation: -20 } } })
    expect(play(startRun(1, deck), times(3), deck).ending).toBe('early-reputation')
  })

  it('survives by answering day 30, named after the highest meter', () => {
    const deck = deckOf({ no: { effects: { family: 5 } } })
    const day30 = play(startRun(1, deck), times(29), deck)
    expect(day30.day).toBe(30)
    expect(day30.ending).toBeUndefined()
    expect(answer(day30, 'yes', deck).ending).toBe('survived-money') // all equal
    expect(answer(day30, 'no', deck).ending).toBe('survived-family')
  })

  it('ignores answers after the end', () => {
    const deck = deckOf()
    const ended = play(startRun(1, deck), times(30), deck)
    expect(answer(ended, 'yes', deck)).toBe(ended)
  })
})

describe('follow-ups', () => {
  const deck = deckOf({ yes: { effects: {}, followUp: 'back' } }, [situation('back')])

  it('return 3 to 8 days later and remember their cause', () => {
    const delays = new Set<number>()
    for (let seed = 0; seed < 200; seed++) {
      const end = play(startRun(seed, deck), [...times(1), ...times(29, 'no')], deck)
      // Day 1 is at index 0, so the index equals the number of days after the cause.
      const index = end.history.findIndex((entry) => entry.id === 'back')
      expect(end.history[index]?.causeDay).toBe(1)
      delays.add(index)
    }
    expect([...delays].sort()).toEqual([3, 4, 5, 6, 7, 8])
  })

  it('appear only once per run', () => {
    const end = play(startRun(3, deck), times(30), deck)
    expect(end.history.filter((entry) => entry.id === 'back')).toHaveLength(1)
  })

  it('are dropped when due after day 30', () => {
    const run = { ...startRun(1, deck), day: 28 }
    expect(answer(run, 'yes', deck).scheduled).toEqual([])
  })

  it('show the older one first when two are due, then the other', () => {
    const two = deckOf({}, [situation('newer'), situation('older')])
    const run: RunState = {
      ...startRun(1, two),
      day: 9,
      scheduled: [
        { id: 'newer', dueDay: 10, causeDay: 5 },
        { id: 'older', dueDay: 9, causeDay: 2 },
      ],
    }
    const first = answer(run, 'no', two)
    expect(first.currentId).toBe('older')
    expect(answer(first, 'no', two).currentId).toBe('newer')
  })
})

describe('dealing', () => {
  it('never repeats a situation within a run', () => {
    const deck = deckOf()
    const { seenIds } = play(startRun(5, deck), times(30), deck)
    expect(new Set(seenIds).size).toBe(30)
  })

  it('prefers situations missing from the previous run', () => {
    const deck = deckOf()
    const previous = deck.standalone.slice(0, 30).map(({ id }) => id)
    const run = play(startRun(5, deck, previous), times(9), deck)
    expect(run.seenIds.filter((id) => previous.includes(id))).toEqual([])
  })

  it('brings more requests when reputation is 80 or higher', () => {
    const deck: Deck = {
      standalone: Array.from({ length: 40 }, (_, i) => situation(`s${i}`, { isRequest: i < 20 })),
      followUps: [],
    }
    const requestsAt = (reputation: number) => {
      let count = 0
      for (let seed = 0; seed < 1000; seed++) {
        const run = startRun(seed, deck)
        const next = answer({ ...run, meters: { ...run.meters, reputation } }, 'no', deck)
        if (Number(next.currentId.slice(1)) < 20) count++
      }
      return count / 1000
    }
    expect(requestsAt(79)).toBeCloseTo(0.5, 1)
    expect(requestsAt(80)).toBeCloseTo(0.75, 1)
  })

  it('gives the same run for the same seed and answers', () => {
    const deck = deckOf({ yes: { effects: {}, followUp: 'back' } }, [situation('back')])
    const choices: Choice[] = Array.from({ length: 30 }, (_, i) => (i % 3 ? 'yes' : 'no'))
    expect(play(startRun(42, deck), choices, deck)).toEqual(play(startRun(42, deck), choices, deck))
    expect(startRun(42, deck).currentId).not.toBe(startRun(43, deck).currentId)
  })
})
