import { describe, expect, it } from 'vitest'
import { defaultSettings, parseSettings } from './settings'

describe('parseSettings', () => {
  it('restores saved settings', () => {
    const settings = { language: 'en', address: 'f' }
    expect(parseSettings(JSON.stringify(settings))).toEqual(settings)
  })

  it.each([null, '', '{broken', 'null', '42', '[]', '"en"'])('uses defaults for %j', (saved) => {
    expect(parseSettings(saved)).toEqual(defaultSettings)
  })

  it('keeps the valid field when the other is damaged', () => {
    expect(parseSettings('{"language":"fr","address":"f"}')).toEqual({ language: 'am', address: 'f' })
  })
})
