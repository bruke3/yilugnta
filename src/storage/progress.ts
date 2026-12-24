import { deck, endings } from '../content'
import { lastDay } from '../engine/engine'
import { meterNames, type EndingId, type RunState } from '../engine/types'
import { isObject, parseJson, read, remove, write } from './store'

const runKey = 'yilugnta.run.v1'
const titlesKey = 'yilugnta.titles.v1'

const knownIds = new Set([...deck.standalone, ...deck.followUps].map(({ id }) => id))

const isKnownId = (value: unknown): value is string =>
  typeof value === 'string' && knownIds.has(value)
const isIdList = (value: unknown) => Array.isArray(value) && value.every(isKnownId)
const isDay = (value: unknown) =>
  Number.isInteger(value) && Number(value) >= 1 && Number(value) <= lastDay
const isEndingId = (value: unknown): value is EndingId =>
  typeof value === 'string' && Object.hasOwn(endings, value)

/**
 * Returns the saved run, or null if any part of it cannot be used. An update may have removed
 * a situation that the run still needs, so every ID must exist in the current deck.
 */
export function parseRun(saved: string | null): RunState | null {
  const run = parseJson(saved)
  if (!isObject(run)) return null
  const { day, meters, currentId, currentCauseDay, seenIds, previousRunIds, scheduled, history, rng, ending } = run

  const valid =
    isDay(day) &&
    isObject(meters) &&
    meterNames.every((name) => {
      const value = meters[name]
      return typeof value === 'number' && value >= 0 && value <= 100
    }) &&
    isKnownId(currentId) &&
    (currentCauseDay === undefined || isDay(currentCauseDay)) &&
    isIdList(seenIds) &&
    isIdList(previousRunIds) &&
    Array.isArray(scheduled) &&
    scheduled.every(
      (item) => isObject(item) && isKnownId(item.id) && isDay(item.dueDay) && isDay(item.causeDay),
    ) &&
    Array.isArray(history) &&
    history.length === (ending === undefined ? Number(day) - 1 : day) &&
    history.every(
      (item) =>
        isObject(item) &&
        isKnownId(item.id) &&
        (item.choice === 'yes' || item.choice === 'no') &&
        (item.causeDay === undefined || isDay(item.causeDay)),
    ) &&
    Number.isInteger(rng) &&
    (ending === undefined || isEndingId(ending))

  // Every field was checked above, which TypeScript cannot follow by itself.
  return valid ? (run as RunState) : null
}

/** Keeps the titles that still exist and ignores anything else. */
export function parseTitles(saved: string | null): EndingId[] {
  const data = parseJson(saved)
  return Array.isArray(data) ? [...new Set(data.filter(isEndingId))] : []
}

export const loadRun = () => parseRun(read(runKey))
export const saveRun = (run: RunState) => write(runKey, run)
export const loadTitles = () => parseTitles(read(titlesKey))
export const saveTitles = (titles: EndingId[]) => write(titlesKey, titles)

export function deleteProgress(): void {
  remove(runKey)
  remove(titlesKey)
}
