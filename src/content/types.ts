import type { AnswerRules, SituationRules } from '../engine/types'

/** Amharic needs two versions only when a line addresses the player: m for አንተ, f for አንቺ. */
export type Text = { am: string | { m: string; f: string }; en: string }

export type Character = 'friend' | 'mate' | 'mom' | 'uncle' | 'neighbor' | 'lecturer'

export type Answer = AnswerRules & { label: Text; reaction: Text }

export type Situation = SituationRules & {
  who: Character
  text: Text
  yes: Answer
  no: Answer
}

export type Ending = { title: Text; line: Text }
