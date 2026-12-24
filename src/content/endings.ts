import type { EndingId } from '../engine/types'
import type { Ending } from './types'

/** TypeScript reports an error if any of the 12 endings is missing. */
export const endings: Record<EndingId, Ending> = {
  'early-money': {
    title: { am: 'የወር ብር በሳምንት', en: "A month's money in a week" },
    line: { am: 'ገና ብዙ ቀን ይቀራል። ብሩ ግን አልቀረም።', en: "Many days are left. The money isn't." },
  },
  'early-reputation': {
    title: { am: 'ማንም ሰላም አይለኝም', en: 'Nobody greets me' },
    line: { am: 'ግቢው ሰፊ ነው። ወሬ ግን ፈጣን ነው።', en: 'The campus is big. Gossip is fast.' },
  },
  'early-family': {
    title: { am: 'እናቴ እየመጣች ነው', en: 'Mom is on her way' },
    line: { am: 'ሻንጣ ይዛለች። መቼ እንደምትመለስ አልተናገረችም።', en: "She has a suitcase. She didn't say when she's leaving." },
  },
  'early-peace': {
    title: { am: 'ስልኬ ጠፍቷል', en: 'My phone is off' },
    line: { am: 'አልተበላሸም። እኔ ነኝ ያጠፋሁት።', en: "It isn't broken. I turned it off." },
  },
  'late-money': {
    title: { am: 'ደግ፣ ግን ባዶ ኪስ', en: 'Kind, but broke' },
    line: { am: 'ሁሉም ይወደኛል። ታክሲ ግን በፍቅር አይሄድም።', en: "Everyone loves me. The taxi doesn't run on love." },
  },
  'late-reputation': {
    title: { am: 'ስሜ ቀድሞኝ ይደርሳል', en: 'My name arrives before me' },
    line: { am: 'ካፌ ስገባ ወሬው ይቆማል።', en: 'When I enter the café, the talking stops.' },
  },
  'late-family': {
    title: { am: 'የቤተሰብ ስብሰባ ተጠራ', en: 'A family meeting was called' },
    line: { am: 'አጀንዳው አንድ ብቻ ነው። እኔ ነኝ።', en: 'There is one item on the agenda. Me.' },
  },
  'late-peace': {
    title: { am: 'እሺ እያልኩ አለቅኩ', en: 'I said yes until I ran out' },
    line: { am: 'ለሁሉም ጊዜ ነበረኝ። ለእኔ ግን አልቀረም።', en: 'I had time for everyone. None was left for me.' },
  },
  'survived-money': {
    title: { am: 'ወሩ አለቀ፣ ብሩ አላለቀም', en: "The month ended. The money didn't." },
    line: { am: 'ይህን ለማንም አልናገርም።', en: "I'm telling no one." },
  },
  'survived-reputation': {
    title: { am: 'የግቢው ኩራት', en: 'Pride of the campus' },
    line: { am: 'ሁሉም ያውቀኛል። ሁሉም ነገ ይፈልገኛል።', en: 'Everyone knows me. Everyone needs me tomorrow.' },
  },
  'survived-family': {
    title: { am: 'የእናቴ ኩራት', en: "Mom's favorite" },
    line: { am: 'የሰፈሩ ልጆች ሁሉ አሁን ከእኔ ጋር ይነጻጸራሉ።', en: 'Every kid in the neighborhood is now compared to me.' },
  },
  'survived-peace': {
    title: { am: 'በሰላም ተኛሁ', en: 'I slept in peace' },
    line: { am: 'አንድ ሰው ተቀይሞኛል። ማን እንደሆነ ነገ አስባለሁ።', en: "Someone is upset with me. I'll work out who tomorrow." },
  },
}
