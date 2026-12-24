import { expect, it } from 'vitest'
import { answer, findSituation, startRun } from '../engine/engine'
import { random } from '../engine/random'
import { meterNames, type Choice, type RunState } from '../engine/types'
import { deck } from './index'

// Plays many runs with simple pretend players. Real playtests still decide the final difficulty.
const runs = 4000

type Player = (state: RunState, roll: number) => Choice

/** Protects the weakest meter. It knows the exact effects, which real players do not. */
const perfect: Player = (state) => {
  const situation = findSituation(deck, state.currentId)
  const worst = (choice: Choice) =>
    Math.min(...meterNames.map((name) => state.meters[name] + (situation[choice].effects[name] ?? 0)))
  return worst('yes') >= worst('no') ? 'yes' : 'no'
}
const coin: Player = (_, roll) => (roll < 0.5 ? 'yes' : 'no')
/** A rough stand-in for a thoughtful first-time player: right half the time, otherwise guessing. */
const thoughtful: Player = (state, roll) =>
  roll < 0.5 ? perfect(state, roll) : coin(state, (roll - 0.5) * 2)

function simulate(player: Player) {
  const endings: Record<string, number> = {}
  let survived = 0
  let days = 0
  for (let seed = 0; seed < runs; seed++) {
    let state = startRun(seed, deck)
    let position = seed + 1_000_000
    while (!state.ending) {
      const { value, next } = random(position)
      position = next
      state = answer(state, player(state, value), deck)
    }
    endings[state.ending] = (endings[state.ending] ?? 0) + 1
    if (state.ending.startsWith('survived')) survived++
    days += state.day
  }
  return { survival: survived / runs, averageDay: days / runs, endings }
}

// The survival rate that each player should have, from lowest to highest.
it.each<[string, Player, number, number]>([
  ['always yes', () => 'yes', 0, 0.05],
  ['always no', () => 'no', 0, 0.05],
  ['coin', coin, 0, 0.15],
  ['thoughtful', thoughtful, 0.15, 0.4],
  ['perfect', perfect, 0.4, 1],
])('is hard but fair for a player who is %s', (name, player, lowest, highest) => {
  const result = simulate(player)
  console.log(name, JSON.stringify(result))
  expect(result.survival).toBeGreaterThanOrEqual(lowest)
  expect(result.survival).toBeLessThan(highest)
})
