import { expect, it } from 'vitest'
import { wrapText } from './wrapText'

const length = (text: string) => text.length

it('breaks between words and loses nothing', () => {
  expect(wrapText('one two three', 7, length)).toEqual(['one two', 'three'])
  expect(wrapText('short', 7, length)).toEqual(['short'])
  expect(wrapText('', 7, length)).toEqual([])
})

it('keeps a word that is too wide on its own line', () => {
  expect(wrapText('a enormously b', 5, length)).toEqual(['a', 'enormously', 'b'])
})
