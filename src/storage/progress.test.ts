import { describe, expect, it } from 'vitest'
import { deck } from '../content'
import { answer, startRun } from '../engine/engine'
import type { RunState } from '../engine/types'
import { parseRun, parseTitles } from './progress'

describe('parseRun', () => {
  it('restores every state of a run exactly, including the end', () => {
    for (let seed = 0; seed < 50; seed++) {
      let run: RunState = startRun(seed, deck)
      for (let turn = 0; ; turn++) {
        expect(parseRun(JSON.stringify(run))).toEqual(JSON.parse(JSON.stringify(run)))
        if (run.ending) break
        run = answer(run, (seed + turn) % 2 ? 'yes' : 'no', deck)
      }
    }
  })

  it.each([null, '', '{broken', '[]', '{}'])('returns null for %j', (saved) => {
    expect(parseRun(saved)).toBeNull()
  })

  const run = answer(startRun(1, deck), 'yes', deck)
  it.each([
    ['an unknown situation', { currentId: 'removed' }],
    ['an unknown past situation', { seenIds: ['removed'] }],
    ['a meter out of range', { meters: { ...run.meters, money: 500 } }],
    ['a missing meter', { meters: { money: 50 } }],
    ['an impossible day', { day: 31 }],
    ['a history that does not match the day', { history: [] }],
    ['an unknown ending', { ending: 'toString' }],
    ['a damaged promise', { scheduled: [{ id: 'friend-200' }] }],
  ])('returns null for %s', (_, change) => {
    expect(parseRun(JSON.stringify({ ...run, ...change }))).toBeNull()
  })
})

describe('parseTitles', () => {
  it('keeps known titles once and drops the rest', () => {
    expect(parseTitles('["late-money","late-money","removed",7]')).toEqual(['late-money'])
  })

  it.each([null, '{broken', '{}', '"late-money"'])('is empty for %j', (saved) => {
    expect(parseTitles(saved)).toEqual([])
  })
})
