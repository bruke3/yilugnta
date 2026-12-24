import { describe, expect, it } from 'vitest'
import { lastDay } from '../engine/engine'
import { meterNames } from '../engine/types'
import { deck, endings } from './index'
import type { Text } from './types'

const all = [...deck.standalone, ...deck.followUps]
const versions = ({ am, en }: Text) => (typeof am === 'string' ? [am, en] : [am.m, am.f, en])

function expectLength(text: Text, max: number) {
  for (const version of versions(text)) {
    expect(version.trim(), version).toBe(version)
    expect(version.length, version).toBeGreaterThan(0)
    expect(version.length, version).toBeLessThanOrEqual(max)
  }
}

describe('the deck', () => {
  it('has enough situations for a full run without follow-ups', () => {
    expect(deck.standalone.length).toBeGreaterThanOrEqual(lastDay)
  })

  it('has unique IDs', () => {
    expect(new Set(all.map(({ id }) => id)).size).toBe(all.length)
  })

  it('uses every follow-up, and only follow-ups that exist', () => {
    const used = all.flatMap(({ yes, no }) => [yes.followUp, no.followUp]).filter(Boolean)
    expect(new Set(used)).toEqual(new Set(deck.followUps.map(({ id }) => id)))
  })
})

describe.each(all)('$id', (situation) => {
  const { text, yes, no } = situation

  it('fits on the card in both languages', () => {
    expectLength(text, 160)
    for (const answer of [yes, no]) {
      expectLength(answer.label, 30)
      expectLength(answer.reaction, 90)
    }
  })

  it('has no answer that is at least as good on every meter', () => {
    const differences = meterNames.map((name) => (yes.effects[name] ?? 0) - (no.effects[name] ?? 0))
    expect(Math.min(...differences)).toBeLessThan(0)
    expect(Math.max(...differences)).toBeGreaterThan(0)
  })
})

it.each(Object.entries(endings))('ending %s fits on the screen', (_, { title, line }) => {
  expectLength(title, 40)
  expectLength(line, 90)
})
