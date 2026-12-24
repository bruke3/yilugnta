import type { Text } from '../content'
import type { Settings } from '../storage/settings'

/** Picks the version of a text that fits the player's language and form of address. */
export function say(text: Text, { language, address }: Settings): string {
  if (language === 'en') return text.en
  return typeof text.am === 'string' ? text.am : text.am[address ?? 'm']
}
