import { useState } from 'react'
import { deck } from '../content'
import { answer, startRun } from '../engine/engine'
import type { Choice } from '../engine/types'
import { deleteProgress, loadRun, loadTitles, saveRun, saveTitles } from '../storage/progress'

const newSeed = () => Math.floor(Math.random() * 2 ** 32)

/** Connects the rules to the screen and saves after every change. */
export function useGame() {
  const [run, setRun] = useState(loadRun)
  const [titles, setTitles] = useState(loadTitles)

  function start() {
    const next = startRun(newSeed(), deck, run?.seenIds)
    setRun(next)
    saveRun(next)
  }

  function choose(choice: Choice) {
    if (!run) return
    const next = answer(run, choice, deck)
    setRun(next)
    saveRun(next)
    if (next.ending && !titles.includes(next.ending)) {
      const found = [...titles, next.ending]
      setTitles(found)
      saveTitles(found)
    }
  }

  function deleteAll() {
    setRun(null)
    setTitles([])
    deleteProgress()
  }

  return { run, titles, start, choose, deleteAll }
}
