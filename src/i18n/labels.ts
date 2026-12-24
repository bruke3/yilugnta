import type { Meter } from '../engine/types'

export type Language = 'am' | 'en'

const enMeters: Record<Meter, string> = {
  money: 'Money',
  reputation: 'Reputation',
  family: 'Family',
  peace: 'Peace',
}

const en = {
  tagline: '30 days. Four worries. Everyone is watching.',
  start: 'Start',
  startOver: 'Start over',
  resume: (day: number) => `Continue, day ${day}`,
  home: 'Home',
  titles: 'Titles',
  settings: 'Settings',
  back: 'Back',
  gameTitle: 'Game',
  day: (day: number) => `Day ${day}`,
  daysLeft: (days: number) => (days === 1 ? '1 day left' : `${days} days left`),
  meters: enMeters,
  low: 'low',
  changes: (names: string) => `Affects: ${names}`,
  howToPlay: 'Swipe the card left or right. If any bar empties, the month is over.',
  endedOn: (day: number) => `Ended on day ${day}`,
  survived: 'I made it through all 30 days!',
  cameBack: (day: number, answer: string) => `It began on day ${day}: “${answer}”`,
  share: 'Send to a friend',
  imageSaved: 'Image saved',
  shareFailed: "Couldn't make the image. Try again",
  playAgain: 'Play again',
  collectionEmpty: 'Finish a month to earn your first title.',
  notYet: 'Not yet',
  language: 'Language',
  address: 'Amharic form of address',
  savedData: 'Saved data',
  savedHere: 'Everything stays on this device.',
  deleteAll: 'Delete everything',
  deleteQuestion: 'Delete the current month, titles and settings?',
  deleteConfirm: 'Yes, delete',
  cancel: 'Cancel',
}

/** Every language must provide exactly these labels. TypeScript reports a missing one. */
export type Labels = typeof en

const am: Labels = {
  tagline: '30 ቀን። አራት ጭንቀት። ሁሉም እያየኝ ነው።',
  start: 'ጀምር',
  startOver: 'አዲስ ጀምር',
  resume: (day) => `ቀጥል፣ ቀን ${day}`,
  home: 'መነሻ',
  titles: 'ማዕረጎች',
  settings: 'ቅንብር',
  back: 'ተመለስ',
  gameTitle: 'ጨዋታ',
  day: (day) => `ቀን ${day}`,
  daysLeft: (days) => `${days} ቀን ቀረ`,
  meters: { money: 'ብር', reputation: 'ክብር', family: 'ቤተሰብ', peace: 'ሰላም' },
  low: 'እያለቀ ነው',
  changes: (names) => `የሚነካው፦ ${names}`,
  howToPlay: 'ካርዱን ወደ ግራ ወይም ወደ ቀኝ መጎተት ይቻላል። አንዱ ባዶ ከሆነ ወሩ ያበቃል።',
  endedOn: (day) => `ቀን ${day} ላይ አበቃ`,
  survived: '30ውንም ቀን ቆየሁ!',
  cameBack: (day, answer) => `የጀመረው ቀን ${day} ነው፦ «${answer}»`,
  share: 'ለጓደኛ ላክ',
  imageSaved: 'ምስሉ ተቀምጧል',
  shareFailed: 'ምስሉ አልተሠራም። እንደገና ይሞከር',
  playAgain: 'እንደገና',
  collectionEmpty: 'የመጀመሪያውን ማዕረግ ለማግኘት አንድ ወር መጨረስ ያስፈልጋል።',
  notYet: 'ገና ነው',
  language: 'ቋንቋ',
  address: 'እንዴት ልጥራ?',
  savedData: 'የተቀመጠ መረጃ',
  savedHere: 'ሁሉም ነገር ያለው ስልኩ ላይ ብቻ ነው።',
  deleteAll: 'ሁሉንም አጥፋ',
  deleteQuestion: 'የአሁኑ ወር፣ ማዕረጎችና ቅንብር ይጥፉ?',
  deleteConfirm: 'አዎ፣ ይጥፋ',
  cancel: 'ይቅር',
}

export const labels: Record<Language, Labels> = { am, en }
