import type { Language } from '../i18n/labels'
import { isObject, parseJson, read, remove, write } from './store'

/** Which Amharic "you" to use: m is አንተ, f is አንቺ. */
export type Address = 'm' | 'f'
/** address is null until the player has chosen. */
export type Settings = { language: Language; address: Address | null }

const key = 'yilugnta.settings.v1'
export const defaultSettings: Settings = { language: 'am', address: null }

/** Checks each field on its own, so one damaged value does not reset the other. */
export function parseSettings(saved: string | null): Settings {
  const data = parseJson(saved)
  if (!isObject(data)) return defaultSettings
  const { language, address } = data
  return {
    language: language === 'am' || language === 'en' ? language : defaultSettings.language,
    address: address === 'm' || address === 'f' ? address : defaultSettings.address,
  }
}

export const loadSettings = () => parseSettings(read(key))
export const saveSettings = (settings: Settings) => write(key, settings)
export const deleteSettings = () => remove(key)
