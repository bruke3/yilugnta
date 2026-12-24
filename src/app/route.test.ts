import { describe, expect, it } from 'vitest'
import { parseRoute } from './route'

describe('parseRoute', () => {
  it('recognizes a screen', () => {
    expect(parseRoute('#/settings')).toBe('settings')
  })

  it.each(['', '#', '#/', '#/unknown', '#/settings/extra', '#/toString'])(
    'shows home for %j',
    (hash) => {
      expect(parseRoute(hash)).toBe('home')
    },
  )
})
