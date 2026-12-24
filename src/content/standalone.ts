import type { Situation } from './types'

// Writing rules: docs/prd.md, section 5. The content tests check length and fairness.
export const standalone: Situation[] = [
  {
    id: 'coffee-bill',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ከጓደኞቼ ጋር ቡና ጠጣን። ሂሳቡ መጣ። ሁሉም ዝም አለ።',
      en: 'We had coffee with friends. The bill came. Everyone went quiet.',
    },
    yes: {
      label: { am: 'እኔ እከፍላለሁ!', en: "I'll pay!" },
      reaction: { am: 'ሁሉም በአንድ ጊዜ መናገር ጀመረ።', en: 'Everyone started talking again at once.' },
      effects: { money: -10, reputation: 10 },
    },
    no: {
      label: { am: 'ስልኬን አያለሁ', en: 'Look at my phone' },
      reaction: { am: 'አምስት ሰው፣ አምስት ስልክ። ዝምታው ቀጠለ።', en: 'Five people, five phones. The silence went on.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'lend-50',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'የክፍል ጓደኛዬ 50 ብር እንዳበድረው ጠየቀኝ። «ነገ እመልሳለሁ» አለ።',
      en: 'A classmate asked to borrow 50 birr. "I\'ll return it tomorrow," he said.',
    },
    yes: {
      label: { am: 'እሺ፣ ችግር የለም', en: 'Sure, no problem' },
      reaction: { am: 'የትኛው ነገ እንደሆነ አልተናገረም።', en: "He didn't say which tomorrow." },
      effects: { money: -5, reputation: 5 },
      followUp: 'friend-200',
    },
    no: {
      label: { am: 'እኔም የለኝም', en: "I don't have any either" },
      reaction: { am: 'ኪሴ ውስጥ ያለው ሳንቲም ድምፅ አሰማ።', en: 'The coins in my pocket made a noise.' },
      effects: { reputation: -5 },
    },
  },
  {
    id: 'call-aunt',
    who: 'mom',
    isRequest: true,
    text: {
      am: 'እናቴ ደወለች። ለአክስቴ ከደወልኩ ሦስት ወር እንደሆነ ነገረችኝ።',
      en: "Mom called. She says it's been three months since I called my aunt.",
    },
    yes: {
      label: { am: 'አሁኑኑ እደውላለሁ', en: "I'll call right now" },
      reaction: { am: 'አንድ ሰዓት አወራን። ስለ ትዳር ሦስት ጊዜ ተጠየቅኩ።', en: 'We talked for an hour. Marriage came up three times.' },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'ነገ እደውላለሁ', en: "I'll call tomorrow" },
      reaction: { am: 'እናቴ ዝም አለች። ዝምታዋ ከባድ ነው።', en: 'Mom went silent. Her silence is heavy.' },
      effects: { family: -10 },
      followUp: 'aunt-visit',
    },
  },
  {
    id: 'more-injera',
    who: 'uncle',
    isRequest: false,
    text: {
      am: 'ዘመድ ቤት ሄድኩ። ሦስት ጊዜ በልቻለሁ። አሁንም እንጀራ እየጨመሩልኝ ነው።',
      en: "I'm visiting relatives. I've eaten three rounds. They're still adding injera.",
    },
    yes: {
      label: { am: 'እሺ፣ ትንሽ ብቻ', en: 'Okay, just a little' },
      reaction: { am: '«ትንሽ» ያልኩት ሙሉ እንጀራ ሆኖ መጣ።', en: 'My "little" arrived as a whole injera.' },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'በቃኝ፣ በእውነት', en: "I'm full, really" },
      reaction: { am: '«ምግባችን አልጣመም?» ተባልኩ።', en: '"So our food isn\'t good?" they asked.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'group-work',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'የቡድን ሥራ አለን። አምስት ነን። የምሠራው እኔ ብቻ ነኝ።',
      en: 'We have group work. There are five of us. Only I am working.',
    },
    yes: {
      label: { am: 'ብቻዬን እጨርሰዋለሁ', en: "I'll finish it alone" },
      reaction: { am: 'አምስት ስም፣ የአንድ ሰው ሥራ።', en: "Five names, one person's work." },
      effects: { reputation: 10, peace: -20 },
      followUp: 'group-again',
    },
    no: {
      label: { am: 'ለቡድኑ እናገራለሁ', en: "I'll confront the group" },
      reaction: { am: 'ሁሉም «እኔ እኮ ልጀምር ነበር» አለ።', en: 'Everyone said, "I was just about to start."' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'taxi-neighbor',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ታክሲ ውስጥ ጎረቤታችንን አገኘኋት። ረዳቱ ሂሳብ እየሰበሰበ ነው።',
      en: 'I met our neighbor in the taxi. The conductor is collecting fares.',
    },
    yes: {
      label: { am: 'የሁለት ሰው እከፍላለሁ', en: 'Pay for two' },
      reaction: {
        am: { m: '«ምን አስቸገረህ!» አለች። እጇ ግን ወደ ቦርሳዋ አልሄደም።', f: '«ምን አስቸገረሽ!» አለች። እጇ ግን ወደ ቦርሳዋ አልሄደም።' },
        en: '"You shouldn\'t have!" she said. Her hand never moved toward her purse.',
      },
      effects: { money: -5, reputation: 5 },
    },
    no: {
      label: { am: 'በመስኮት አያለሁ', en: 'Stare out the window' },
      reaction: { am: 'መስኮቱ ላይ ዓይኗ ይታያል። እያየችኝ ነው።', en: "I can see her eyes in the glass. She's looking at me." },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'birthday-fund',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'ለማላውቀው ልጅ የልደት መዋጮ እየተሰበሰበ ነው። ሁሉም 100 ብር አዋጥቷል።',
      en: "They're collecting for the birthday of someone I don't know. Everyone gave 100 birr.",
    },
    yes: {
      label: { am: 'እኔም አዋጣለሁ', en: "I'll chip in too" },
      reaction: { am: 'ኬኩ ሲመጣ ስሙን ተሳስቼ ጠራሁ።', en: 'When the cake came, I got his name wrong.' },
      effects: { money: -10, reputation: 5 },
    },
    no: {
      label: { am: 'ማን እንደሆነ እጠይቃለሁ', en: 'Ask who that is' },
      reaction: { am: 'ልጁ አጠገቤ ቆሞ ነበር።', en: 'He was standing next to me.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'uncle-500',
    who: 'uncle',
    isRequest: false,
    text: {
      am: 'አጎቴ 500 ብር ኪሴ ውስጥ ሊከት ነው።',
      en: 'My uncle is about to put 500 birr in my pocket.',
    },
    yes: {
      label: { am: 'እሺ፣ አመሰግናለሁ', en: 'Okay, thank you' },
      reaction: { am: 'ቶሎ ተቀበልኩ። በጣም ቶሎ። አክስቴ አየችኝ።', en: 'I accepted quickly. Too quickly. My aunt noticed.' },
      effects: { money: 20, family: -5 },
    },
    no: {
      label: { am: 'ኧረ አይሆንም!', en: "No, no, I can't!" },
      reaction: { am: 'ሦስት ጊዜ እምቢ አልኩ። አራተኛ ጊዜ አልጠየቀም።', en: "I refused three times. He didn't ask a fourth." },
      effects: { family: 10 },
    },
  },
  {
    id: 'gained-weight',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: {
        m: 'ዘመዴ ከዓመት በኋላ አየችኝ። በሰው መሀል «እንዴት ወፍረሃል!» አለችኝ።',
        f: 'ዘመዴ ከዓመት በኋላ አየችኝ። በሰው መሀል «እንዴት ወፍረሻል!» አለችኝ።',
      },
      en: 'A relative saw me after a year. In front of everyone she said, "You got so fat!"',
    },
    yes: {
      label: { am: 'እስቃለሁ', en: 'Laugh along' },
      reaction: { am: 'ሁሉም ሳቀ። እኔ ብቻ ዘግይቼ አቆምኩ።', en: 'Everyone laughed. I was the last to stop.' },
      effects: { family: 5, peace: -10 },
    },
    no: {
      label: { am: 'እኔም አንድ ነገር እላለሁ', en: 'Say something back' },
      reaction: { am: 'ክፍሉ ዝም አለ። ሻይ የሚጠጣ ድምፅ ብቻ።', en: 'The room went silent, except for someone sipping tea.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'exam-notebook',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ነገ ፈተና አለ። የክፍል ጓደኛዬ ደብተሬን ለዛሬ ማታ ፈለገ።',
      en: 'There is an exam tomorrow. A classmate wants my notebook for tonight.',
    },
    yes: {
      label: { am: 'ይውሰደው', en: 'Let him take it' },
      reaction: { am: '«ከፈተናው በፊት እመልሳለሁ» አለ። የትኛው ፈተና?', en: '"I\'ll return it before the exam." Which exam?' },
      effects: { reputation: 10, peace: -10 },
      followUp: 'notebook-back',
    },
    no: {
      label: { am: 'እኔም እያነበብኩ ነው', en: "I'm still studying" },
      reaction: { am: 'ደብተሩን ዘግቼ ስልኬን ከፈትኩ። አየኝ።', en: 'I closed the notebook and opened my phone. He saw.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'distant-wedding',
    who: 'mom',
    isRequest: true,
    text: {
      am: 'የማላውቃት የሩቅ ዘመድ ልታገባ ነው። እናቴ ስጦታ ይዤ እንድሄድ ትፈልጋለች።',
      en: "A distant relative I've never met is getting married. Mom wants me there with a gift.",
    },
    yes: {
      label: { am: 'ስጦታ ይዤ እሄዳለሁ', en: "I'll go with a gift" },
      reaction: { am: 'ሙሽራዋ ማን እንደሆንኩ ጠየቀች።', en: 'The bride asked who I was.' },
      effects: { money: -20, family: 10 },
    },
    no: {
      label: { am: 'ፈተና አለኝ እላለሁ', en: 'Say I have an exam' },
      reaction: { am: '«እሑድ ማታ ፈተና?» አለች እናቴ።', en: '"An exam on Sunday night?" said Mom.' },
      effects: { family: -10 },
    },
  },
  {
    id: 'cafe-line',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ካፌ ሰልፍ ላይ ነኝ። አንድ የማውቀው ልጅ መጥቶ «አብረን ነን አይደል?» አለ።',
      en: 'I\'m in the cafeteria line. Someone I know walks up: "We\'re together, right?"',
    },
    yes: {
      label: { am: 'አዎ፣ አብረን ነን', en: "Yes, we're together" },
      reaction: { am: 'ከእሱ ጋር አራት ጓደኞቹም መጡ።', en: 'Four of his friends were also together.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ሰልፉ ከኋላ ነው', en: 'The line starts back there' },
      reaction: { am: 'ከኋላዬ ያሉት አጨበጨቡ። እሱ አላጨበጨበም።', en: 'The people behind me clapped. He did not.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'midnight-music',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ከሌሊቱ ስድስት ሰዓት ነው። የዶርም ጓደኛዬ ዘፈን ከፍቷል።',
      en: "It's midnight. My dorm mate is playing music.",
    },
    yes: {
      label: { am: 'ዝም እላለሁ', en: 'Say nothing' },
      reaction: { am: 'አሁን የዘፈኑን ግጥም በቃሌ አውቀዋለሁ።', en: 'I now know all the words.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ቀንሰው እላለሁ', en: 'Ask him to turn it down' },
      reaction: { am: 'ቀነሰው። ከዚያ ጮክ ብሎ ተነፈሰ።', en: 'He turned it down, then sighed loudly.' },
      effects: { reputation: -5, peace: 5 },
    },
  },
  {
    id: 'new-jacket',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'የዶርም ጓደኛዬ ቀጠሮ አለው። አዲሱን ጃኬቴን ለአንድ ቀን ፈለገ።',
      en: 'My dorm mate has a date. He wants my new jacket for one day.',
    },
    yes: {
      label: { am: 'ይልበሰው', en: 'Let him wear it' },
      reaction: { am: 'ከእኔ በላይ አማረበት። ይህ ያማል።', en: 'It looked better on him. That hurts.' },
      effects: { reputation: 10, peace: -10 },
      followUp: 'jacket-online',
    },
    no: {
      label: { am: 'ብርድ ነው እላለሁ', en: "Say it's cold" },
      reaction: { am: 'ውጭ ፀሐይ ነበረ።', en: 'It was sunny outside.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'family-group',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'የቤተሰብ ቴሌግራም ግሩፕ ላይ 14 የ«እንደምን አደራችሁ» ምስሎች መጡ።',
      en: 'The family Telegram group has 14 new "good morning" pictures.',
    },
    yes: {
      label: { am: 'ለሁሉም እመልሳለሁ', en: 'Reply to every one' },
      reaction: { am: 'ሁሉም መልሰው መለሱልኝ። አሁን 28 ናቸው።', en: 'They all replied back. Now there are 28.' },
      effects: { family: 5, peace: -10 },
    },
    no: {
      label: { am: 'ድምፁን አጠፋለሁ', en: 'Mute the group' },
      reaction: { am: 'የአክስቴ ልደት እዛ ነበር የተነገረው።', en: "That's where my aunt's birthday was announced." },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'cousin-night',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'የአጎቴ ልጅ ከተማ መጥቷል። ዶርሜ ውስጥ አንድ ሌሊት ማደር ፈለገ።',
      en: 'My cousin is in town. He wants to stay in my dorm for one night.',
    },
    yes: {
      label: { am: 'እንኳን ደህና መጣ', en: 'He is welcome' },
      reaction: { am: 'አንድ ሌሊት ብቻ አለ። ሻንጣው ግን ትልቅ ነው።', en: 'One night, he said. But the suitcase is big.' },
      effects: { family: 10, peace: -10 },
      followUp: 'cousin-stays',
    },
    no: {
      label: { am: 'ቦታ የለም', en: 'There is no room' },
      reaction: { am: 'እናቴ ከእሱ በፊት ሰማች።', en: 'Mom heard about it before he even left.' },
      effects: { family: -10 },
    },
  },
  {
    id: 'volunteer',
    who: 'lecturer',
    isRequest: true,
    text: {
      am: 'መምህሩ በጎ ፈቃደኛ ፈለጉ። ክፍሉ ዝም አለ። እያዩ ያሉት እኔን ነው።',
      en: 'The lecturer wants a volunteer. The class is silent. He is looking at me.',
    },
    yes: {
      label: { am: 'እኔ አለሁ', en: "I'll do it" },
      reaction: { am: 'ክፍሉ በሙሉ በእፎይታ ተነፈሰ።', en: 'The whole class breathed out.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ጫማዬን አያለሁ', en: 'Study my shoes' },
      reaction: { am: 'ጫማዬ መታጠብ አለበት። መምህሩም አሁንም እያዩኝ ነው።', en: 'My shoes need washing. He is still looking.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'gum-change',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ባለሱቋ የ10 ብር መልስ የላትም። በምትኩ ማስቲካ እየሰጠችኝ ነው።',
      en: 'The shopkeeper has no change for 10 birr. She is handing me chewing gum instead.',
    },
    yes: {
      label: { am: 'ማስቲካው ይሁን', en: 'Gum is fine' },
      reaction: { am: 'በዚህ ወር ስምንተኛው ማስቲካ ነው።', en: "That's my eighth gum this month." },
      effects: { money: -5, reputation: 5 },
    },
    no: {
      label: { am: 'መልሴን እጠብቃለሁ', en: 'Wait for my change' },
      reaction: { am: 'ከኋላዬ ሰልፍ ተሠራ። ሁሉም ዝም ብሎ ያየኛል።', en: 'A line formed behind me. They all just watched.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'dorm-equb',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'የዶርም ዕቁብ ሊጀመር ነው። አንድ ሰው ጎድሏል። ሁሉም እኔን እየጠበቀ ነው።',
      en: 'A dorm equb is starting. They are one person short. Everyone is waiting for me.',
    },
    yes: {
      label: { am: 'እገባለሁ', en: "I'm in" },
      reaction: { am: 'ሰብሳቢው ስሜን በቀይ እስክሪብቶ ጻፈ።', en: 'The collector wrote my name in red pen.' },
      effects: { money: -10, reputation: 10 },
      followUp: 'equb-turn',
    },
    no: {
      label: { am: 'በሚቀጥለው ዙር', en: 'Maybe next round' },
      reaction: { am: '«ባለፈውም እንዲሁ ነበር» አለ አንዱ።', en: '"Same as last time," someone said.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'bad-haircut',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ጓደኛዬ ፀጉሯን ተቆርጣ መጣች። «እንዴት ነው?» አለችኝ። ጥሩ አይደለም።',
      en: 'My friend got a haircut. "How is it?" she asked. It is not good.',
    },
    yes: {
      label: { am: 'በጣም ያምራል!', en: 'It looks great!' },
      reaction: { am: 'የፀጉር ቤቱን አድራሻ ላከችልኝ። ለነገ ቀጠሮ አለኝ።', en: 'She sent me the address. I have an appointment tomorrow.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ይበቅላል', en: 'It will grow back' },
      reaction: { am: 'ኮፍያ ገዛች። ከእኔ ጋር አታወራም።', en: "She bought a hat. We're not speaking." },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'ugly-photo',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ጓደኛዬ የቡድን ፎቶ ለጠፈች። ሁሉም አምሯል። እኔ ዓይኔን ጨፍኛለሁ።',
      en: 'My friend posted a group photo. Everyone looks great. My eyes are closed.',
    },
    yes: {
      label: { am: 'ላይክ አደርጋለሁ', en: 'Like it' },
      reaction: { am: 'አሁን የግሩፑ ምስል ሆነ።', en: "Now it's the group's profile picture." },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'እንድታጠፋው እጠይቃለሁ', en: 'Ask her to delete it' },
      reaction: { am: '«እኔ ግን አምሬበት ነበር» አለች።', en: '"But I looked good in it," she said.' },
      effects: { reputation: -5, peace: 5 },
    },
  },
  {
    id: 'exam-results',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'እናቴ ውጤቴን ጠየቀችኝ። ውጤቱ ጥሩ አይደለም።',
      en: 'Mom asked about my results. They are not good.',
    },
    yes: {
      label: { am: 'ጥሩ ነው እላለሁ', en: "Say they're good" },
      reaction: { am: 'እልልታዋ ከስልኩ ውጭ ተሰማ።', en: 'Her ululation could be heard outside the phone.' },
      effects: { family: 10, peace: -10 },
      followUp: 'proud-mom',
    },
    no: {
      label: { am: 'እውነቱን እነግራታለሁ', en: 'Tell her the truth' },
      reaction: { am: '«የጎረቤት ልጅ ግን...» ብላ ጀመረች።', en: '"But the neighbor\'s child..." she began.' },
      effects: { family: -10, peace: 10 },
    },
  },
  {
    id: 'teff-sack',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'ጎረቤታችን የጤፍ ጆንያ ይዛ ቆማለች። ቤቷ አራተኛ ፎቅ ነው። አየችኝ።',
      en: 'Our neighbor is standing with a sack of teff. She lives on the fourth floor. She saw me.',
    },
    yes: {
      label: { am: 'እኔ ልሸከም', en: 'Let me carry it' },
      reaction: { am: 'ስወርድ ሁለተኛ ጆንያ ነበረ።', en: 'When I came down, there was a second sack.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ጀርባዬን ያመኛል', en: 'My back hurts' },
      reaction: { am: 'ማታ ኳስ ስጫወት አየችኝ።', en: 'She saw me playing football that evening.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'hotspot',
    who: 'mate',
    isRequest: true,
    text: {
      am: {
        m: 'ጓደኛዬ ዳታ አልቆበታል። «ለአንድ ደቂቃ ብቻ ክፈትልኝ» አለ።',
        f: 'ጓደኛዬ ዳታ አልቆበታል። «ለአንድ ደቂቃ ብቻ ክፈችልኝ» አለ።',
      },
      en: 'My friend ran out of data. "Share yours for just a minute," he said.',
    },
    yes: {
      label: { am: 'እከፍትለታለሁ', en: 'Share it' },
      reaction: { am: 'በአንድ ደቂቃ ሙሉ ፊልም ወረደ።', en: 'A whole film was downloaded in that minute.' },
      effects: { money: -5, reputation: 5 },
    },
    no: {
      label: { am: 'የእኔም አልቋል', en: 'Mine ran out too' },
      reaction: { am: 'ወዲያው የቴሌግራም መልእክት ገባልኝ። ጮክ ብሎ።', en: 'A Telegram message arrived right then. Loudly.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'split-kitfo',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'እኔ ሽሮ በላሁ። ጓደኞቼ ክትፎ በሉ። «እኩል እንካፈል» ተባለ።',
      en: 'I ate shiro. My friends ate kitfo. Someone said, "Let\'s split it equally."',
    },
    yes: {
      label: { am: 'እሺ፣ እኩል', en: 'Fine, equally' },
      reaction: { am: 'በሕይወቴ ውዱ ሽሮ ነው።', en: 'It was the most expensive shiro of my life.' },
      effects: { money: -20, reputation: 5 },
    },
    no: {
      label: { am: 'የሽሮዬን ብቻ እከፍላለሁ', en: "I'll pay for my shiro" },
      reaction: { am: 'ከዚህ በኋላ ስሜ «ሽሮ» ሆነ።', en: 'My nickname is now "Shiro".' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'almost-there',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ጓደኛዬ «ደርሻለሁ!» አለች። ከስልኩ ውስጥ የሻወር ድምፅ ይሰማል።',
      en: '"I\'m almost there!" said my friend. I can hear her shower running.',
    },
    yes: {
      label: { am: 'እጠብቃለሁ', en: 'Keep waiting' },
      reaction: { am: 'ከአንድ ሰዓት በኋላ መጣች። «ቆየሁ እንዴ?»', en: 'She came an hour later. "Am I late?"' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ወደ ቤት እሄዳለሁ', en: 'Go home' },
      reaction: { am: 'በዚህ ሕይወቷ ለመጀመሪያ ጊዜ በሰዓቱ ደረሰች።', en: 'For the first time in her life, she arrived on time.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'sister-trip',
    who: 'mom',
    isRequest: true,
    text: {
      am: 'ታናሽ እህቴ ለትምህርት ቤት ጉዞ 100 ብር ያስፈልጋታል። ለእናቴ እንዳልነግር ለመነችኝ።',
      en: 'My little sister needs 100 birr for a school trip. She begged me not to tell Mom.',
    },
    yes: {
      label: { am: 'እልክላታለሁ', en: 'Send it' },
      reaction: { am: 'እናቴ ቀድማ ታውቅ ነበር። ኮራችብኝ።', en: 'Mom already knew. She was proud of me.' },
      effects: { money: -10, family: 10 },
    },
    no: {
      label: { am: 'ለእናቴ እነግራታለሁ', en: 'Tell Mom' },
      reaction: { am: 'እህቴ ከቤተሰብ ፎቶ ቆርጣ አወጣችኝ።', en: 'My sister cropped me out of the family photo.' },
      effects: { family: -10 },
    },
  },
  {
    id: 'wrong-wave',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ከሩቅ ለማውቃት ሴት እጄን አውለበለብኩ። አላውቃትም። እየመጣች ነው።',
      en: "I waved at a woman I know. I don't know her. She is coming over.",
    },
    yes: {
      label: { am: 'እንደማውቃት አወራለሁ', en: 'Act like I know her' },
      reaction: { am: 'የቤተሰቧን ሁሉ ጤና ጠየቅኩ። ሰርጓ ላይ ተጋበዝኩ።', en: "I asked after her whole family. I'm invited to her wedding." },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ፀጉሬን እያስተካከልኩ ነበር', en: 'Pretend to fix my hair' },
      reaction: { am: 'አምስት ደቂቃ ፀጉሬን አስተካከልኩ።', en: 'I fixed my hair for five minutes.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'my-charger',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ቻርጀሬ የዶርም ጓደኛዬ ጋር ሦስት ቀን ሆነው። ስልኬ 3% ላይ ነው።',
      en: 'My dorm mate has had my charger for three days. My phone is at 3%.',
    },
    yes: {
      label: { am: 'ይጨርስ', en: 'Let him finish' },
      reaction: { am: 'የእሱ ስልክ 100% ነው። አሁንም ሰክቶታል።', en: "His phone is at 100%. It's still plugged in." },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ቻርጀሬን እፈልጋለሁ', en: 'Ask for it back' },
      reaction: { am: '«ያንተ ነው እንዴ?» ብሎ ሌሎቹን ጠየቀ።', en: 'He asked the others, "Wait, whose is this?"' },
      effects: { reputation: -5, peace: 5 },
    },
  },
  {
    id: 'long-poem',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ጓደኛዬ የጻፈችውን ግጥም አነበበችልኝ። 12 ገጽ ነው። አስተያየቴን እየጠበቀች ነው።',
      en: 'My friend read me her poem. It is 12 pages long. She is waiting for my opinion.',
    },
    yes: {
      label: { am: 'ድንቅ ነው!', en: 'Brilliant!' },
      reaction: { am: 'ዓይኗ በደስታ አበራ። አዲስ ደብተር ገዛች።', en: 'Her eyes lit up. She bought a new notebook.' },
      effects: { reputation: 10, peace: -10 },
      followUp: 'poem-two',
    },
    no: {
      label: { am: 'ትንሽ ይረዝማል', en: "It's a little long" },
      reaction: { am: 'ስለ እኔ አጭር ግጥም ጻፈች።', en: 'She wrote a short poem about me.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'study-medicine',
    who: 'uncle',
    isRequest: false,
    text: {
      am: {
        m: 'አጎቴ «ለምን ሕክምና አታጠናም?» ብሎ ጀመረ። ሁለት ሰዓት ሆነው።',
        f: 'አጎቴ «ለምን ሕክምና አታጠኚም?» ብሎ ጀመረ። ሁለት ሰዓት ሆነው።',
      },
      en: '"Why don\'t you study medicine?" my uncle began. That was two hours ago.',
    },
    yes: {
      label: { am: 'አስብበታለሁ', en: "I'll think about it" },
      reaction: { am: 'ለዘመድ ሁሉ ዶክተር ልሆን እንደሆነ ነገረ።', en: "He told the whole family I'm becoming a doctor." },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'የመረጥኩትን እወዳለሁ', en: 'I like what I chose' },
      reaction: { am: 'ራሱን ነቀነቀ። ሌላ ሁለት ሰዓት ጀመረ።', en: 'He shook his head, and began another two hours.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'tutor-kid',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'ጎረቤታችን ልጇን ሒሳብ እንዳስጠና ጠየቀችኝ። ትንሽ ክፍያ አለው።',
      en: 'Our neighbor asked me to tutor her son in math. It pays a little.',
    },
    yes: {
      label: { am: 'አስጠናዋለሁ', en: "I'll teach him" },
      reaction: { am: 'ልጁ ከእኔ ይበልጣል። ክፍያው ግን መጣ።', en: 'The boy is better than me. But I got paid.' },
      effects: { money: 10, peace: -10 },
    },
    no: {
      label: { am: 'ጊዜ የለኝም', en: 'I have no time' },
      reaction: { am: 'በረንዳ ላይ ተቀምጬ ስትመለስ አየችኝ።', en: 'She came back and saw me sitting on the balcony.' },
      effects: { reputation: -5 },
    },
  },
  {
    id: 'saturday-job',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ቅዳሜ ካፌ ውስጥ የአንድ ቀን ሥራ አገኘሁ። የጓደኛዬ ልደትም ያው ቀን ነው።',
      en: "I found a one-day café job for Saturday. It's also my friend's birthday.",
    },
    yes: {
      label: { am: 'ሥራ እሄዳለሁ', en: 'Go to work' },
      reaction: { am: 'ልደቱ የተከበረው እኔ በምሠራበት ካፌ ነው።', en: 'They held the party at the café where I was working.' },
      effects: { money: 20, reputation: -10 },
    },
    no: {
      label: { am: 'ልደቱ ይሻላል', en: 'Go to the birthday' },
      reaction: { am: 'ኬክ በላሁ። ኪሴ ግን ዝም አለ።', en: 'I ate cake. My pocket stayed quiet.' },
      effects: { reputation: 5, peace: 5 },
    },
  },
  {
    id: 'quiet-day',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'ዛሬ ማንም አልደወለም። ማንም ምንም አልጠየቀም። ይህ ጥርጣሬ ይፈጥራል።',
      en: 'Nobody called today. Nobody asked for anything. This is suspicious.',
    },
    yes: {
      label: { am: 'እተኛለሁ', en: 'Sleep' },
      reaction: { am: 'ስነቃ 11 ያልተመለሱ ጥሪዎች ነበሩ። ሁሉም ከእናቴ።', en: 'I woke up to 11 missed calls. All from Mom.' },
      effects: { peace: 20, family: -5 },
    },
    no: {
      label: { am: 'እኔ ልደውል', en: "I'll call them" },
      reaction: { am: { m: '«ምን ሆንክ?» አለች እናቴ በድንጋጤ።', f: '«ምን ሆንሽ?» አለች እናቴ በድንጋጤ።' }, en: '"What happened?" said Mom in a panic.' },
      effects: { family: 10 },
    },
  },

  // Friends and money
  {
    id: 'lost-purse',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'ጓደኛዬ ቦርሳዋን ረሳች። በዚህ ወር ለአራተኛ ጊዜ ነው። ምሳው ደግሞ መጥቷል።',
      en: "My friend forgot her purse. It's the fourth time this month. Lunch has already arrived.",
    },
    yes: {
      label: { am: 'የእሷንም እከፍላለሁ', en: 'Pay for hers too' },
      reaction: { am: 'ቦርሳዋ ምን ዓይነት ቀለም እንዳለው እስካሁን አላውቅም።', en: "I still don't know what color her purse is." },
      effects: { money: -10, reputation: 5 },
      followUp: 'purse-found',
    },
    no: {
      label: { am: 'ሄዳ ታምጣው', en: 'She can go and get it' },
      reaction: { am: 'ሄደች። ምግቧን እኔ በላሁ። ሁለቱም ቅር አላት።', en: 'She went. I ate her food. She minded both.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'taxi-20',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'የክፍል ጓደኛዬ ለታክሲ 20 ብር ጎደለው። በእጄ ያለው አንድ 200 ብር ብቻ ነው።',
      en: 'A classmate is 20 birr short for the taxi. All I have is a single 200 birr note.',
    },
    yes: {
      label: { am: '200ውን እሰጠዋለሁ', en: 'Give him the 200' },
      reaction: { am: '«መልሱን ነገ» አለ። ነገ ክፍል የለም።', en: '"Change tomorrow," he said. There is no class tomorrow.' },
      effects: { money: -20, reputation: 10 },
    },
    no: {
      label: { am: 'ዝርዝር የለኝም', en: 'I have no change' },
      reaction: { am: 'በእግሩ ሄደ። ቀስ ብሎ። እያየኝ።', en: 'He walked. Slowly. Looking at me.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'new-shoes',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ከወር በፊት 100 ብር ያበደርኩት ልጅ አዲስ ጫማ ገዝቷል። «እንዴት ነው?» አለኝ።',
      en: 'The guy who has owed me 100 birr for a month bought new shoes. "How do they look?" he asked.',
    },
    yes: {
      label: { am: 'ያምራል', en: 'They look great' },
      reaction: { am: '100 ብሬ ሲራመድ አየሁት።', en: 'I watched my 100 birr walk away.' },
      effects: { reputation: 5, peace: -10 },
      followUp: 'shoes-offer',
    },
    no: {
      label: { am: '100 ብሬስ?', en: 'And my 100 birr?' },
      reaction: { am: 'ግማሹን ሰጠኝ። ሌላው ግማሽ እግሩ ላይ ነው አለ።', en: 'He gave me half. The other half, he said, is on his feet.' },
      effects: { money: 10, reputation: -10 },
    },
  },
  {
    id: 'farewell-gift',
    who: 'lecturer',
    isRequest: true,
    text: {
      am: 'ለመምህሩ የስንብት ስጦታ መዋጮ ተጀመረ። መምህሩ ግን የትም አይሄዱም።',
      en: "They're collecting for the lecturer's farewell gift. The lecturer isn't going anywhere.",
    },
    yes: {
      label: { am: 'አዋጣለሁ', en: 'Chip in' },
      reaction: { am: 'መምህሩ ስጦታውን ሲያዩ ከሥራ የተባረሩ መሰላቸው።', en: "When he saw the gift, he thought he'd been fired." },
      effects: { money: -5, reputation: 10 },
    },
    no: {
      label: { am: 'የት ነው የሚሄዱት?', en: 'Where is he going?' },
      reaction: { am: 'ማንም አላወቀም። ሁሉም ግን ከፍሏል።', en: 'Nobody knew. But everyone had paid.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'late-heartbreak',
    who: 'friend',
    isRequest: true,
    text: {
      am: { m: 'ጓደኛዬ ከፍቅረኛዋ ተጣላች። ከሌሊቱ ስምንት ሰዓት ነው። «ነቅተሃል?» ብላ ጻፈች።', f: 'ጓደኛዬ ከፍቅረኛዋ ተጣላች። ከሌሊቱ ስምንት ሰዓት ነው። «ነቅተሻል?» ብላ ጻፈች።' },
      en: 'My friend had a fight with her boyfriend. It\'s 2 a.m. "Are you awake?" she texted.',
    },
    yes: {
      label: { am: 'እሰማታለሁ', en: 'Listen to her' },
      reaction: { am: 'ጠዋት ታረቁ። አሁን ሁለቱም ከእኔ ይሸሻሉ።', en: 'They made up by morning. Now they both avoid me.' },
      effects: { reputation: 10, peace: -10 },
      followUp: 'breakup-judge',
    },
    no: {
      label: { am: 'ተኝቻለሁ ብዬ እጽፋለሁ', en: "Reply that I'm asleep" },
      reaction: { am: 'የተኛ ሰው እንደማይጽፍ አስታወሰችኝ።', en: "She reminded me that sleeping people don't text." },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'photo-47',
    who: 'friend',
    isRequest: true,
    text: {
      am: { m: 'ጓደኛዬ «አንድ ፎቶ ብቻ አንሳኝ» አለች። ይህ 47ኛው ነው።', f: 'ጓደኛዬ «አንድ ፎቶ ብቻ አንሺኝ» አለች። ይህ 47ኛው ነው።' },
      en: '"Just one photo of me," said my friend. This is number 47.',
    },
    yes: {
      label: { am: 'ሌላ አነሳለሁ', en: 'Take another' },
      reaction: { am: 'በመጨረሻ የመረጠችው የመጀመሪያውን ነው።', en: 'In the end she chose the first one.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ባትሪዬ አልቋል', en: 'My battery is dead' },
      reaction: { am: 'ፓወር ባንክ አወጣች። ሁለት።', en: 'She pulled out a power bank. Then another.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'my-own-plan',
    who: 'friend',
    isRequest: false,
    text: {
      am: '«ቅዳሜ እንውጣ!» ያልኩት እኔ ነኝ። ቅዳሜ ደረሰ። መውጣት አልፈልግም።',
      en: 'I\'m the one who said, "Let\'s go out Saturday!" It\'s Saturday. I don\'t want to go.',
    },
    yes: {
      label: { am: 'ቃሌን እጠብቃለሁ', en: 'Keep my word' },
      reaction: { am: 'ከእኔ በቀር ሁሉም ቀረ።', en: 'Everyone cancelled except me.' },
      effects: { money: -10, reputation: 10 },
    },
    no: {
      label: { am: 'አመመኝ እላለሁ', en: "Say I'm sick" },
      reaction: { am: 'ሁሉም ሊጠይቀኝ መጣ። ብርቱካን ይዘው።', en: 'They all came to visit me. With oranges.' },
      effects: { reputation: -5, peace: 5 },
      followUp: 'soup-day-four',
    },
  },
  {
    id: 'wrong-chat',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ስለ አንድ ልጅ የጻፍኩትን መልእክት ለራሱ ልኬዋለሁ። ገና አላየውም።',
      en: "I wrote a message about someone and sent it to him. He hasn't seen it yet.",
    },
    yes: {
      label: { am: 'ደውዬ ይቅርታ እጠይቃለሁ', en: 'Call and apologize' },
      reaction: { am: 'አላየውም ነበር። አሁን አየው።', en: "He hadn't seen it. Now he has." },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ቶሎ አጠፋዋለሁ', en: 'Delete it quickly' },
      reaction: { am: 'ማስታወቂያው ላይ አንብቦታል።', en: 'He had already read it in the notification.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'last-in-ride',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'አራት ሆነን ራይድ ጠራን። ሦስቱ በየመንገዱ ወረዱ። ሂሳቡ ከእኔ ጋር ቀረ።',
      en: 'Four of us shared a ride. Three got out along the way. The fare stayed with me.',
    },
    yes: {
      label: { am: 'ሙሉውን እከፍላለሁ', en: 'Pay it all' },
      reaction: {
        am: 'ሁሉም በሰላም መግባቴን ጠየቁ። ስለ ብሩ ማንም አልጠየቀም።',
        en: 'They all asked if I got home safely. Nobody asked about the fare.',
      },
      effects: { money: -20, reputation: 5 },
    },
    no: {
      label: { am: 'ሂሳቡን ግሩፑ ላይ እልካለሁ', en: 'Post the bill in the group' },
      reaction: { am: 'ሦስቱም አዩት። ሦስቱም ዝም አሉ።', en: 'All three saw it. All three went quiet.' },
      effects: { money: -5, reputation: -10 },
    },
  },
  {
    id: 'class-trip',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'የክፍል ጉዞ ተዘጋጅቷል። 300 ብር ነው። «ሁሉም ይሄዳል» ተባለ።',
      en: 'There\'s a class trip. It costs 300 birr. "Everyone is going," they said.',
    },
    yes: {
      label: { am: 'እሄዳለሁ', en: "I'm going" },
      reaction: { am: 'አውቶቡሱ ተበላሸ። ከጉዞው ሁሉ እሱ ይበልጥ ነበር።', en: 'The bus broke down. It was the best part of the trip.' },
      effects: { money: -20, reputation: 5, peace: 10 },
    },
    no: {
      label: { am: 'በዚህ ወር አልችልም', en: 'Not this month' },
      reaction: { am: 'ፎቶዎቹን በሙሉ አየሁ። 214 ናቸው።', en: 'I looked at all the photos. There were 214.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'library-card',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ጓደኛዬ በእኔ መታወቂያ ከቤተ መጻሕፍት መጽሐፍ ማውጣት ፈለገ። የእሱ ታግዷል።',
      en: 'A friend wants to borrow a library book with my card. His is blocked.',
    },
    yes: {
      label: { am: 'መታወቂያዬን እሰጠዋለሁ', en: 'Give him my card' },
      reaction: { am: 'የእሱ ለምን እንደታገደ አልጠየቅኩም።', en: "I didn't ask why his was blocked." },
      effects: { reputation: 10, peace: -5 },
      followUp: 'library-fine',
    },
    no: {
      label: { am: 'ለምን ታገደ?', en: 'Why is it blocked?' },
      reaction: { am: '«ታሪኩ ረጅም ነው» አለ። 11 መጻሕፍት ይረዝማል።', en: '"It\'s a long story," he said. It was eleven books long.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'kept-secret',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'የጓደኛዬን ምስጢር አውቃለሁ። ሌላዋ ጓደኛችን የሆነ ነገር እንዳለ ገብቷታል። እያየችኝ ነው።',
      en: "I know a friend's secret. Our other friend senses something. She is staring at me.",
    },
    yes: {
      label: { am: 'ትንሽ ብቻ እነግራታለሁ', en: 'Tell her just a little' },
      reaction: { am: '«ለማንም አልናገርም» አለች። እኔም እንዲሁ ብዬ ነበር።', en: '"I won\'t tell anyone," she said. I had said that too.' },
      effects: { reputation: -10, peace: 10 },
      followUp: 'secret-out',
    },
    no: {
      label: { am: 'ምንም አላውቅም', en: 'I know nothing' },
      reaction: { am: '«ምንም» ስል ድምፄ ተሰበረ።', en: 'My voice cracked on "nothing".' },
      effects: { reputation: 5, peace: -10 },
    },
  },

  // Family
  {
    id: 'broken-pipe',
    who: 'mom',
    isRequest: false,
    text: {
      am: { m: 'ቤት የውኃ ቧንቧ ተሰበረ። እናቴ «አትጨነቅ» አለች። ሦስት ጊዜ።', f: 'ቤት የውኃ ቧንቧ ተሰበረ። እናቴ «አትጨነቂ» አለች። ሦስት ጊዜ።' },
      en: 'A pipe broke at home. "Don\'t worry about it," said Mom. Three times.',
    },
    yes: {
      label: { am: 'ብር እልካለሁ', en: 'Send money' },
      reaction: { am: 'ግማሹን መልሳ ላከችልኝ። ከምክር ጋር።', en: 'She sent half of it back. With advice.' },
      effects: { money: -10, family: 10 },
    },
    no: {
      label: { am: 'እሺ፣ አልጨነቅም', en: "Okay, I won't worry" },
      reaction: { am: 'አራተኛ ጊዜ አልተናገረችም።', en: "She didn't say it a fourth time." },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'video-call',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'እናቴ በቪዲዮ እየደወለች ነው። ክፍሌ ውስጥ የሦስት ሳምንት ልብስ ተከምሯል።',
      en: 'Mom is video calling. There are three weeks of clothes piled up in my room.',
    },
    yes: {
      label: { am: 'አነሳለሁ', en: 'Answer' },
      reaction: { am: 'ያሳየኋት ግንባሬን ብቻ ነው። ክምሩን ግን አየችው።', en: 'I showed only my forehead. She still saw the pile.' },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'ኔትወርክ የለም እላለሁ', en: 'Blame the network' },
      reaction: { am: 'ኦንላይን እንደሆንኩ ታናሽ እህቴ ነገረቻት።', en: 'My little sister told her I was online.' },
      effects: { family: -10 },
    },
  },
  {
    id: 'dirkosh',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'እናቴ በዘመድ በኩል ድርቆሽ ላከችልኝ። ስምንት ኪሎ ነው።',
      en: 'Mom sent me dirkosh, dried injera, with a relative. Eight kilos of it.',
    },
    yes: {
      label: { am: 'ለዶርሙ አካፍላለሁ', en: 'Share it with the dorm' },
      reaction: {
        am: 'በአንድ ሌሊት አለቀ። አሁን እናቴን ሁሉም «እማዬ» ይላታል።',
        en: 'It was gone in one night. Now the whole dorm calls her "Mama".',
      },
      effects: { money: -5, reputation: 10 },
    },
    no: {
      label: { am: 'ደብቄ እበላለሁ', en: 'Hide it and eat alone' },
      reaction: { am: 'ድርቆሽ በድብቅ አይበላም። ድምፅ አለው።', en: "You can't eat dirkosh in secret. It crunches." },
      effects: { money: 10, reputation: -10 },
    },
  },
  {
    id: 'good-match',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'አክስቴ «ጥሩ ሰው» አግኝታልኛለች። ስልክ ቁጥሬንም ሰጥታለች።',
      en: 'My aunt has found me "a good match". She has already given out my number.',
    },
    yes: {
      label: { am: 'እሺ፣ አንድ ጊዜ ብቻ', en: 'Fine, just once' },
      reaction: { am: 'ሻይ ጠጣን። አክስቴ ከጎን ጠረጴዛ ነበረች።', en: 'We had tea. My aunt was at the next table.' },
      effects: { family: 10, peace: -10 },
      followUp: 'match-family',
    },
    no: {
      label: { am: 'ትምህርት ላይ ነኝ', en: "I'm focused on school" },
      reaction: { am: '«ያገባ ሰው አይማርም እንዴ?» አለች።', en: '"So married people can\'t study?" she said.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'silent-phone',
    who: 'uncle',
    isRequest: true,
    text: {
      am: 'አጎቴ «ስልኬ ተበላሸ» አለ። ድምፁን አጥፍቶት ነው።',
      en: '"My phone is broken," said my uncle. It\'s on silent.',
    },
    yes: {
      label: { am: 'በትዕግሥት አሳየዋለሁ', en: 'Patiently show him' },
      reaction: { am: 'አንድ ሰዓት ፈጀ። አሁን ስልኩ ቻይንኛ ይናገራል።', en: 'It took an hour. Now the phone is in Chinese.' },
      effects: { family: 10, peace: -10 },
      followUp: 'tech-support',
    },
    no: {
      label: { am: 'ሌላ ጊዜ አየዋለሁ', en: "I'll look another time" },
      reaction: { am: '20 ጊዜ ደወልኩለት። አልሰማም።', en: "I called him 20 times. He couldn't hear it." },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'cousin-grades',
    who: 'uncle',
    isRequest: false,
    text: {
      am: { m: 'አጎቴ የልጁን ውጤት እያሳየኝ ነው። ሁሉም A ነው። «ያንተስ?» አለ።', f: 'አጎቴ የልጁን ውጤት እያሳየኝ ነው። ሁሉም A ነው። «ያንቺስ?» አለ።' },
      en: 'My uncle is showing me his son\'s grades. All A\'s. "And yours?" he asked.',
    },
    yes: {
      label: { am: 'ልጁ ጎበዝ ነው እላለሁ', en: 'Praise his son' },
      reaction: { am: 'ውጤቱ ግድግዳ ላይ ተሰቅሏል። አጠገቡ ፎቶ ተነሳሁ።', en: 'The grades are framed on the wall. I posed next to them.' },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'ወሬ እቀይራለሁ', en: 'Change the subject' },
      reaction: { am: 'ስለ አየር ሁኔታ ጠየቅኩ። ልጁ እሱንም ያውቃል።', en: 'I asked about the weather. His son knows that too.' },
      effects: { family: -5, peace: 5 },
    },
  },
  {
    id: 'toothless-photo',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'እናቴ የልጅነት ፎቶዬን ፌስቡክ ላይ ለጠፈች። አንድም ጥርስ የለኝም።',
      en: "Mom posted my childhood photo on Facebook. I don't have a single tooth.",
    },
    yes: {
      label: { am: 'ልብ እሰጣለሁ', en: 'Give it a heart' },
      reaction: { am: 'የክፍሌ ልጆች በሙሉ አዩት።', en: 'My whole class has seen it.' },
      effects: { family: 10, peace: -10 },
      followUp: 'my-sticker',
    },
    no: {
      label: { am: 'እንድታጠፋው እጠይቃለሁ', en: 'Ask her to delete it' },
      reaction: { am: { m: '«አፈርክብኝ እንዴ?» አለች።', f: '«አፈርሽብኝ እንዴ?» አለች።' }, en: '"Are you ashamed of me?" she asked.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'guests-tonight',
    who: 'mom',
    isRequest: true,
    text: {
      am: { m: 'እናቴ «እንግዶች ይመጣሉ፣ ቤት ና» አለች። ነገ ፈተና አለኝ።', f: 'እናቴ «እንግዶች ይመጣሉ፣ ቤት ነይ» አለች። ነገ ፈተና አለኝ።' },
      en: '"Guests are coming, come home," said Mom. I have an exam tomorrow.',
    },
    yes: {
      label: { am: 'ቤት እሄዳለሁ', en: 'Go home' },
      reaction: {
        am: 'ማታ ቡና አፈላሁ። ፈተናው ላይም ስለ ቡና ጻፍኩ።',
        en: 'I made coffee all evening. In the exam, I wrote about coffee.',
      },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'ማንበብ አለብኝ', en: 'I have to study' },
      reaction: { am: 'ለእንግዶቹ ታምሜያለሁ ተባለ። አሁን ሁሉም ይደውላል።', en: "The guests were told I'm ill. Now they all call." },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'brother-homework',
    who: 'mom',
    isRequest: true,
    text: {
      am: 'ታናሽ ወንድሜ የቤት ሥራውን እንድሠራለት ፈለገ። አለዚያ ምስጢሬን ለእናቴ ሊነግር ነው።',
      en: "My little brother wants me to do his homework. Otherwise he'll tell Mom my secret.",
    },
    yes: {
      label: { am: 'እሠራለታለሁ', en: 'Do it for him' },
      reaction: { am: 'ከ10 አራት አገኘ። የሦስተኛ ክፍል ሒሳብ ነበር።', en: 'He got 4 out of 10. It was third-grade math.' },
      effects: { family: 5, peace: -10 },
    },
    no: {
      label: { am: 'ይንገራት', en: 'Let him tell her' },
      reaction: { am: 'ነገራት። የትኛውን ምስጢር እንደሆነ አሁንም አላውቅም።', en: "He told her. I still don't know which secret." },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'uncle-ride',
    who: 'uncle',
    isRequest: false,
    text: {
      am: 'አጎቴ በመኪናው ሊያደርሰኝ ነው። መንገዱ 20 ደቂቃ ነው። ታሪኩ ሁለት ሰዓት።',
      en: 'My uncle is offering me a ride. The road is 20 minutes. The story is two hours.',
    },
    yes: {
      label: { am: 'ከእሱ ጋር እሄዳለሁ', en: 'Ride with him' },
      reaction: { am: 'ታሪኩን ለመጨረስ ሁለት ጊዜ ዞረ።', en: 'He circled twice to finish the story.' },
      effects: { money: 5, family: 5, peace: -10 },
    },
    no: {
      label: { am: 'በታክሲ እሄዳለሁ', en: 'Take a taxi' },
      reaction: { am: 'ታክሲው ተበላሸ። አጎቴ እጁን እያውለበለበ አለፈ።', en: 'The taxi broke down. My uncle drove past, waving.' },
      effects: { money: -5, family: -5 },
    },
  },
  {
    id: 'edir-meeting',
    who: 'mom',
    isRequest: true,
    text: {
      am: 'እናቴ እድር ስብሰባ ላይ እንድወክላት ላከችኝ። ከ60 ዓመት በታች ያለሁት እኔ ብቻ ነኝ።',
      en: "Mom sent me to the edir, the neighborhood association, in her place. I'm the only one under 60.",
    },
    yes: {
      label: { am: 'እስከ መጨረሻው እቆያለሁ', en: 'Stay to the end' },
      reaction: { am: 'ጸሐፊ ሆኜ ተመረጥኩ።', en: 'I was elected secretary.' },
      effects: { family: 10, peace: -10 },
      followUp: 'edir-secretary',
    },
    no: {
      label: { am: 'ቀስ ብዬ እወጣለሁ', en: 'Slip out quietly' },
      reaction: { am: 'በሩ ጮኸ። 40 ራስ ዞረ።', en: 'The door creaked. Forty heads turned.' },
      effects: { reputation: -5, family: -5, peace: 5 },
    },
  },
  {
    id: 'old-suit',
    who: 'uncle',
    isRequest: false,
    text: {
      am: 'አጎቴ የድሮ ኮቱን ለምረቃዬ ሰጠኝ። ትከሻው ለሁለት ሰው ይበቃል።',
      en: 'My uncle gave me his old suit jacket for graduation. The shoulders would fit two people.',
    },
    yes: {
      label: { am: 'እለብሰዋለሁ', en: 'Wear it' },
      reaction: {
        am: 'ኪሱ ውስጥ 200 ብር አገኘሁ። የ1987 ደረሰኝም ነበር።',
        en: 'I found 200 birr in the pocket. And a receipt from 1987.',
      },
      effects: { money: 10, reputation: -10, family: 5 },
    },
    no: {
      label: { am: 'ትንሽ ሰፋኝ', en: "It's a little big" },
      reaction: { am: { m: '«ብላ፣ ይሞላል» አለ።', f: '«ብዪ፣ ይሞላል» አለ።' }, en: '"Eat. You\'ll fill it," he said.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'aunt-abroad',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'ውጭ ያለችው አክስቴ እየደወለች ነው። እዚያ ቀን ነው። እዚህ ከሌሊቱ ዘጠኝ ሰዓት።',
      en: "My aunt abroad is calling. It's daytime there. Here it's 3 a.m.",
    },
    yes: {
      label: { am: 'አነሳለሁ', en: 'Answer' },
      reaction: { am: { m: '«አልተኛህም እንዴ?» አለች።', f: '«አልተኛሽም እንዴ?» አለች።' }, en: '"You\'re not asleep?" she asked.' },
      effects: { family: 10, peace: -10 },
      followUp: 'aunt-parcel',
    },
    no: {
      label: { am: 'መተኛቴን እቀጥላለሁ', en: 'Keep sleeping' },
      reaction: { am: 'ለእናቴ ደወለች። እናቴ እኔን ቀሰቀሰችኝ።', en: 'She called Mom. Mom woke me up.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'mom-at-gate',
    who: 'mom',
    isRequest: false,
    text: {
      am: 'እናቴ ሳትነግረኝ መጣች። «ግቢው በር ላይ ነኝ» አለች።',
      en: 'Mom came without telling me. "I\'m at the campus gate," she said.',
    },
    yes: {
      label: { am: 'ሮጬ እቀበላታለሁ', en: 'Run to meet her' },
      reaction: { am: 'ክፍሌን አጸዳች። የጎረቤቶቼንም ክፍል አጸዳች።', en: 'She cleaned my room. Then she cleaned the rooms next door.' },
      effects: { reputation: 5, family: 10, peace: -10 },
    },
    no: {
      label: { am: 'ክፍል ውስጥ ነኝ እላለሁ', en: "Say I'm in class" },
      reaction: {
        am: { m: '«እያየሁህ ነው» አለች። ዞርኩ።', f: '«እያየሁሽ ነው» አለች። ዞርኩ።' },
        en: '"I can see you," she said. I turned around.',
      },
      effects: { family: -20, peace: 5 },
    },
  },

  // Campus life
  {
    id: 'roll-call',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ጓደኛዬ ዛሬ ክፍል አይመጣም። ስሙ ሲጠራ «አለሁ» እንድልለት ጠየቀኝ።',
      en: 'My friend is skipping class. He asked me to answer when his name is called.',
    },
    yes: {
      label: { am: 'አለሁ!', en: 'Present!' },
      reaction: { am: 'በሁለት ድምፅ መለስኩ። አንዱ በጣም ወፍራም ነበር።', en: 'I answered in two voices. One was far too deep.' },
      effects: { reputation: 10, peace: -10 },
      followUp: 'present-twice',
    },
    no: {
      label: { am: 'ዝም እላለሁ', en: 'Say nothing' },
      reaction: { am: 'ስሙ ሦስት ጊዜ ተጠራ። ሁሉም እኔን አየ።', en: 'His name was called three times. Everyone looked at me.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'no-presenter',
    who: 'lecturer',
    isRequest: false,
    text: {
      am: 'የቡድናችን አቅራቢ አልመጣም። ስላይዱ ተከፍቷል። ሁሉም ወደ እኔ ዞረ።',
      en: "Our presenter didn't show up. The slides are open. Everyone has turned to me.",
    },
    yes: {
      label: { am: 'እኔ አቀርባለሁ', en: "I'll present" },
      reaction: { am: 'የመጀመሪያው ስላይድ «ሰላም» ይላል። ሌሎቹ ባዶ ነበሩ።', en: 'The first slide said "Hello". The rest were blank.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ጊዜ እንዲሰጠን እጠይቃለሁ', en: 'Ask for more time' },
      reaction: { am: 'ሁለት ደቂቃ ተሰጠን።', en: 'We were given two minutes.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'front-seat',
    who: 'lecturer',
    isRequest: false,
    text: {
      am: 'ዘግይቼ ደረስኩ። ባዶ የሆነው ቦታ ከመምህሩ ፊት ለፊት ያለው ብቻ ነው።',
      en: "I'm late. The only empty seat is right in front of the lecturer.",
    },
    yes: {
      label: { am: 'ገብቼ እቀመጣለሁ', en: 'Walk in and sit' },
      reaction: { am: 'ወንበሩ ለምን ባዶ እንደሆነ ገባኝ። ይጮኻል።', en: 'I learned why it was empty. It squeaks.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'በሩ ላይ እቆማለሁ', en: 'Stand by the door' },
      reaction: { am: 'መምህሩ «ዘበኛ አገኘን» አሉ።', en: '"We have a guard now," said the lecturer.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'print-60',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'የቡድናችን ሥራ መታተም አለበት። 60 ገጽ ነው። ማተሚያ ቤቱ ለእኔ ይቀርባል ተባለ።',
      en: "Our group work has to be printed. It's 60 pages. They say the print shop is closest to me.",
    },
    yes: {
      label: { am: 'እኔ አሳትማለሁ', en: "I'll print it" },
      reaction: { am: 'ከዚያ መምህሩ «በኢሜይል ላኩ» ብለው ጻፉ።', en: 'Then the lecturer wrote, "Send it by email."' },
      effects: { money: -10, reputation: 5 },
    },
    no: {
      label: { am: 'እናዋጣ', en: "Let's all chip in" },
      reaction: { am: 'ከአምስት ሰው 7 ብር ተሰበሰበ።', en: 'From five people, we collected 7 birr.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'club-soda',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'ለነፃ ለስላሳ ብዬ የክበብ ስብሰባ ሄድኩ። አሁን ፕሬዚዳንት ሊያደርጉኝ ነው።',
      en: 'I went to the club meeting for a free soda. Now they want to make me president.',
    },
    yes: {
      label: { am: 'እቀበላለሁ', en: 'Accept' },
      reaction: { am: 'የመጀመሪያ ሥራዬ ለስላሳ መግዛት ነው።', en: 'My first duty is buying the soda.' },
      effects: { money: -5, reputation: 10, peace: -5 },
      followUp: 'club-event',
    },
    no: {
      label: { am: 'ለስላሳዬን ይዤ እወጣለሁ', en: 'Leave with my soda' },
      reaction: { am: 'ከኋላዬ «ከዳተኛ!» የሚል ድምፅ ሰማሁ።', en: 'Behind me, someone shouted, "Traitor!"' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'exam-whisper',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ፈተና ላይ ነን። ከኋላዬ «ሦስተኛው ጥያቄ?» የሚል ሹክሹክታ ይሰማል።',
      en: 'We\'re in an exam. Behind me I hear a whisper: "Question three?"',
    },
    yes: {
      label: { am: 'ወረቀቴን ዘንበል አደርጋለሁ', en: 'Tilt my paper' },
      reaction: { am: 'መልሴ ስህተት ነበር። አሁን የሁለታችንም ነው።', en: "My answer was wrong. Now it's wrong twice." },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'አልሰማሁም', en: "I didn't hear that" },
      reaction: { am: 'ሹክሹክታው ጨመረ። መምህሩም ሰሙት።', en: 'The whisper got louder. The lecturer heard it too.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'cleaning-turn',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ዶርማችን የጽዳት ተራ አለው። ለሦስተኛ ሳምንት ተራው የእኔ ነው ተባለ።',
      en: "Our dorm has a cleaning schedule. For the third week in a row, they say it's my turn.",
    },
    yes: {
      label: { am: 'አጸዳለሁ', en: 'Clean' },
      reaction: { am: 'ሁሉም እግሩን አነሳልኝ። ይህም ትብብር ነው።', en: "They all lifted their feet for me. That's teamwork too." },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ዝርዝሩን አያለሁ', en: 'Check the list' },
      reaction: {
        am: 'ስሜ ሰባት ጊዜ ተጽፏል። በአንድ ሰው የእጅ ጽሕፈት።',
        en: 'My name was there seven times. All in the same handwriting.',
      },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'hidden-jerrycan',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ግቢው ውስጥ ውኃ የለም። እኔ አንድ ጀሪካን ደብቄያለሁ። ዶርሙ ተጠምቷል።',
      en: "There's no water on campus. I have one hidden jerrycan. The dorm is thirsty.",
    },
    yes: {
      label: { am: 'አወጣዋለሁ', en: 'Bring it out' },
      reaction: { am: 'ጀግና ተባልኩ። ለአራት ደቂቃ።', en: 'They called me a hero. For four minutes.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ዝም እላለሁ', en: 'Say nothing' },
      reaction: { am: 'ማታ ስጠጣ ጉሮሮዬ አጋለጠኝ።', en: 'That night, my gulping gave me away.' },
      effects: { reputation: -10, peace: 5 },
      followUp: 'soap-day',
    },
  },
  {
    id: 'one-candle',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'መብራት ጠፋ። ነገ ፈተና ነው። ሻማ ያለኝ እኔ ብቻ ነኝ።',
      en: "The power is out. There's an exam tomorrow. I'm the only one with a candle.",
    },
    yes: {
      label: { am: 'አብረን እናንብብ', en: "Let's study together" },
      reaction: {
        am: '12 ሰው በአንድ ሻማ። ማንም አላነበበም። ብዙ ሳቅን።',
        en: 'Twelve people, one candle. Nobody studied. We laughed a lot.',
      },
      effects: { money: -5, reputation: 10 },
    },
    no: {
      label: { am: 'ብቻዬን አነባለሁ', en: 'Study alone' },
      reaction: { am: 'ሻማው አለቀ። ከዚያ መብራት መጣ።', en: 'The candle ran out. Then the power came back.' },
      effects: { reputation: -10, peace: 10 },
    },
  },
  {
    id: 'lecturer-joke',
    who: 'lecturer',
    isRequest: false,
    text: {
      am: 'መምህሩ ቀልድ ተናገሩ። ማንም አልሳቀም። አሁንም እየጠበቁ ነው።',
      en: 'The lecturer told a joke. Nobody laughed. He is still waiting.',
    },
    yes: {
      label: { am: 'ጮክ ብዬ እስቃለሁ', en: 'Laugh out loud' },
      reaction: { am: 'ቀልዱን ደገሙት። ለእኔ ብቻ።', en: 'He told it again. Just for me.' },
      effects: { reputation: 5, peace: -10 },
      followUp: 'joke-test',
    },
    no: {
      label: { am: 'ማስታወሻ እጽፋለሁ', en: 'Take notes' },
      reaction: { am: '«ይህ ፈተና ላይ አይመጣም» አሉ በሐዘን።', en: '"This won\'t be on the exam," he said sadly.' },
      effects: { reputation: -5, peace: 5 },
    },
  },
  {
    id: 'campus-cat',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'የግቢው ድመት አልጋዬ ላይ ተኝታለች። ማንንም አታስጠጋም። እኔን ግን መርጣኛለች።',
      en: 'The campus cat is asleep on my bed. She lets nobody near her. But she chose me.',
    },
    yes: {
      label: { am: 'ትተኛ', en: 'Let her sleep' },
      reaction: { am: 'ወለል ላይ ተኛሁ። ድመቷ አንኮራፋች።', en: 'I slept on the floor. The cat snored.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ወደ ውጭ አወጣታለሁ', en: 'Put her outside' },
      reaction: { am: 'ግቢው በሙሉ ሰማ። ድመቷ ብዙ ሰው ታውቃለች።', en: 'The whole campus heard. That cat knows people.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'seminar-lunch',
    who: 'lecturer',
    isRequest: false,
    text: {
      am: 'ሴሚናር አለ። ርዕሱ አልገባኝም። ምሳ ግን አለው።',
      en: "There is a seminar. I don't understand the title. But there is lunch.",
    },
    yes: {
      label: { am: 'እሄዳለሁ', en: "I'm going" },
      reaction: { am: 'ምሳው ጥሩ ነበር። ከዚያ አስተያየቴን ጠየቁኝ።', en: 'Lunch was good. Then they asked for my opinion.' },
      effects: { money: 10, peace: -10 },
    },
    no: {
      label: { am: 'ካፌ እበላለሁ', en: 'Eat at the cafeteria' },
      reaction: { am: 'ሽሮ ነበር። ትናንትም ሽሮ ነበር።', en: 'It was shiro. Yesterday was also shiro.' },
      effects: { money: -5, peace: 5 },
    },
  },

  // Food and hosting
  {
    id: 'last-piece',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ትሪው ላይ አንድ ቁራጭ ሥጋ ቀርቷል። አምስት ሰው እያየው ነው።',
      en: 'One piece of meat is left on the tray. Five people are looking at it.',
    },
    yes: {
      label: { am: 'እኔ እበላዋለሁ', en: "I'll eat it" },
      reaction: { am: 'በጣም ጣፋጭ ነበር። ማንም አልተነፈሰም።', en: 'It was delicious. Nobody breathed.' },
      effects: { reputation: -10, peace: 10 },
    },
    no: {
      label: { am: 'እኔ ጠግቤያለሁ', en: "I'm full" },
      reaction: { am: 'ሁሉም «እኔም» አለ። ድመቷ በላችው።', en: '"Me too," said everyone. The cat ate it.' },
      effects: { reputation: 5, peace: -5 },
    },
  },
  {
    id: 'big-gursha',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ጓደኛዬ ትልቅ ጉርሻ አዘጋጀችልኝ። አፌ የሚችለው ግማሹን ነው።',
      en: 'My friend is about to feed me a huge gursha. My mouth can handle half of it.',
    },
    yes: {
      label: { am: 'አፌን እከፍታለሁ', en: 'Open wide' },
      reaction: { am: 'መናገር ስችል «አንድማ አይሆንም» ተባልኩ።', en: 'When I could speak again, they said one is never enough.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'በእጄ ልቀበል', en: 'Take it by hand' },
      reaction: { am: 'ሁሉም ዝም አለ። ጉርሻ በእጅ አይወሰድም።', en: 'Everyone went silent. Nobody takes a gursha by hand.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'third-coffee',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ጎረቤታችን ቡና ጠራችኝ። «አንድ ስኒ ብቻ» አልኩ። አሁን ሁለተኛው እየፈላ ነው።',
      en: 'Our neighbor invited me for coffee. "Just one cup," I said. The second round is now boiling.',
    },
    yes: {
      label: { am: 'እስከ በረካ እቆያለሁ', en: 'Stay for all three' },
      reaction: {
        am: 'የሰፈሩን ወሬ በሙሉ ሰማሁ። ግማሹ ስለ እኔ ነበር።',
        en: 'I heard all the neighborhood gossip. Half of it was about me.',
      },
      effects: { reputation: 10, peace: -10 },
      followUp: 'coffee-gossip',
    },
    no: {
      label: { am: 'መሄድ አለብኝ', en: 'I have to go' },
      reaction: {
        am: '«ቡና ጥሎ የሚሄድ ሰው...» ብላ ጀመረች። አልጨረሰችም።',
        en: '"People who walk out on coffee..." she began. She didn\'t finish.',
      },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'one-sambusa',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ሳምቡሳ ገዛሁ። አንድ ብቻ ነው። ጓደኛዬ ሸተተው።',
      en: 'I bought a sambusa. Just one. My friend smelled it.',
    },
    yes: {
      label: { am: 'ግማሹን እሰጠዋለሁ', en: 'Give him half' },
      reaction: { am: 'ትልቁን ግማሽ ወሰደ።', en: 'He took the bigger half.' },
      effects: { money: -5, reputation: 5 },
    },
    no: {
      label: { am: 'ምንም አልያዝኩም', en: "I'm not holding anything" },
      reaction: { am: 'ይህን ያልኩት በሙሉ አፍ ነው።', en: 'I said it with my mouth full.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'two-eggs',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'ጓደኞቼ እራት እኔ ጋር ሊበሉ ወሰኑ። ያለኝ ሁለት እንቁላል ነው።',
      en: 'My friends decided to have dinner at my place. I have two eggs.',
    },
    yes: {
      label: { am: 'ይምጡ!', en: 'Let them come!' },
      reaction: { am: 'ሁለት እንቁላል፣ ሰባት ሰው። የቀረውን ገዛሁ።', en: 'Two eggs, seven people. I bought the rest.' },
      effects: { money: -10, reputation: 10 },
    },
    no: {
      label: { am: 'ጋዝ አልቋል እላለሁ', en: "Say I'm out of gas" },
      reaction: { am: 'ጋዝ ይዘው መጡ።', en: 'They brought gas.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'green-chili',
    who: 'uncle',
    isRequest: false,
    text: {
      am: 'አጎቴ ቃሪያ አቀረበልኝ። ሁሉም መብላት አቁሞ እያየኝ ነው።',
      en: 'My uncle offered me a green chili. Everyone has stopped eating to watch.',
    },
    yes: {
      label: { am: 'እበላዋለሁ', en: 'Eat it' },
      reaction: { am: 'አላለቀስኩም። ዓይኔ ብቻ ነው ያለቀሰው።', en: "I didn't cry. Only my eyes did." },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'አልችልም', en: "I can't" },
      reaction: { am: 'የስድስት ዓመት ልጁ በላው።', en: 'His six-year-old ate it.' },
      effects: { family: -5, peace: 5 },
    },
  },
  {
    id: 'wedding-bag',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ከሰርግ ስወጣ ጎረቤታችን ምግብ በፌስታል ሰጠችኝ። ሁሉም እያየ ነው።',
      en: 'As I leave a wedding, our neighbor hands me a bag of food. Everyone is watching.',
    },
    yes: {
      label: { am: 'እወስደዋለሁ', en: 'Take it' },
      reaction: {
        am: 'ሦስት ቀን በላሁ። ሰው ግን አሁንም ስለ ፌስታሉ ያወራል።',
        en: 'I ate for three days. People still talk about the bag.',
      },
      effects: { money: 10, reputation: -10 },
    },
    no: {
      label: { am: 'አይ፣ ጠግቤያለሁ', en: "No, I'm full" },
      reaction: { am: 'ሆዴ በሰው ፊት ተቃወመ።', en: 'My stomach objected in public.' },
      effects: { reputation: 5, peace: -5 },
    },
  },
  {
    id: 'bread-queue',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ዳቦ ልገዛ ወጣሁ። ዶርሙ በሙሉ «ለእኔም» አለ። ማንም ግን ብር አልሰጠኝም።',
      en: 'I\'m going out for bread. The whole dorm said, "Me too." Nobody gave me money.',
    },
    yes: {
      label: { am: 'ለሁሉም እገዛለሁ', en: 'Buy for everyone' },
      reaction: { am: '14 ዳቦ ይዤ ተመለስኩ። ለእኔ አልተረፈም።', en: 'I came back with 14 loaves. None was left for me.' },
      effects: { money: -10, reputation: 10 },
      followUp: 'bread-orders',
    },
    no: {
      label: { am: 'ለራሴ ብቻ እገዛለሁ', en: 'Buy only mine' },
      reaction: { am: 'በሰባት ሰው ፊት በላሁት። ቀስ ብዬ አኘኩ።', en: 'I ate it in front of seven people. I chewed slowly.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'wrong-dish',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ያዘዝኩት ፓስታ ነበር። አስተናጋጇ ያመጣችው ጥብስ ነው። አላወቀችም።',
      en: "I ordered pasta. The waitress brought tibs, fried meat. She hasn't noticed.",
    },
    yes: {
      label: { am: 'ዝም ብዬ እበላለሁ', en: 'Quietly eat it' },
      reaction: { am: 'ጣፋጭ ነበር። ሂሳቡም የጥብስ ነበር።', en: 'It was delicious. The bill was also for tibs.' },
      effects: { money: -10, peace: 10 },
    },
    no: {
      label: { am: 'ስህተቱን እነግራታለሁ', en: 'Tell her' },
      reaction: { am: 'ጥብሱ ሄደ። ፓስታው ከአንድ ሰዓት በኋላ መጣ።', en: 'The tibs left. The pasta came an hour later.' },
      effects: { reputation: 5, peace: -10 },
    },
  },

  // Neighborhood and transport
  {
    id: 'taxi-change',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ታክሲ ውስጥ ነኝ። መውረጃዬ ደርሷል። ረዳቱ ግን 15 ብር መልስ አልሰጠኝም።',
      en: "I'm in a taxi. This is my stop. But the conductor still owes me 15 birr.",
    },
    yes: {
      label: { am: 'ይቅር፣ እወርዳለሁ', en: 'Forget it and get off' },
      reaction: { am: 'ረዳቱ እጁን አውለበለበልኝ። በ15 ብሬ።', en: 'The conductor waved goodbye. With my 15 birr.' },
      effects: { money: -5, reputation: 5 },
    },
    no: {
      label: { am: 'መልሴን እጠብቃለሁ', en: 'Wait for my change' },
      reaction: { am: 'አገኘሁት። ሦስት ፌርማታ አልፌ።', en: 'I got it. Three stops later.' },
      effects: { reputation: -5, peace: -5 },
    },
  },
  {
    id: 'squeeze-in',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ታክሲው ሞልቷል። ረዳቱ «ትንሽ ጠጋ በሉ» አለ። መጠጊያ የለም።',
      en: 'The taxi is full. "Move over a little," says the conductor. There is nowhere to move.',
    },
    yes: {
      label: { am: 'እጠጋለሁ', en: 'Move over' },
      reaction: { am: 'አሁን ግማሽ ሰው ነኝ።', en: 'I am now half a person.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ቦታ የለም', en: 'There is no room' },
      reaction: { am: '«ለአንድ ሰው ይሆናል!» አለ ታክሲው በሙሉ።', en: '"There\'s room for one more!" said the whole taxi.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'wrong-way',
    who: 'uncle',
    isRequest: false,
    text: {
      am: 'አንድ ሰውዬ መንገድ ጠየቀኝ። ቦታውን አላውቀውም። እሱ ግን ተስፋ አድርጎብኛል።',
      en: "A man asked me for directions. I don't know the place. But he is counting on me.",
    },
    yes: {
      label: { am: 'በእርግጠኝነት እጠቁማለሁ', en: 'Point with confidence' },
      reaction: { am: 'ከአንድ ሰዓት በኋላ እንደገና በአጠገቤ አለፈ።', en: 'An hour later, he walked past me again.' },
      effects: { reputation: 5, peace: -10 },
      followUp: 'wrong-way-dinner',
    },
    no: {
      label: { am: 'አላውቀውም', en: "I don't know it" },
      reaction: { am: '«ይህ የማያውቀው ነገር የለም ብዬ ነበር» አለ።', en: '"You looked like someone who would know," he said.' },
      effects: { reputation: -5, peace: 5 },
    },
  },
  {
    id: 'wifi-password',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'ጎረቤታችን የዋይፋይ ይለፍ ቃላችንን ጠየቀች። «ለልጄ ትምህርት ነው» አለች።',
      en: 'Our neighbor asked for our Wi-Fi password. "It\'s for my son\'s studies," she said.',
    },
    yes: {
      label: { am: 'እሰጣታለሁ', en: 'Give it to her' },
      reaction: { am: 'አሁን ሰፈሩ በሙሉ እየተማረ ነው።', en: 'Now the whole neighborhood is studying.' },
      effects: { reputation: 10, peace: -10 },
      followUp: 'slow-wifi',
    },
    no: {
      label: { am: 'እኔም አላውቀውም', en: "I don't know it either" },
      reaction: { am: 'ከኋላዬ ግድግዳው ላይ ተጽፏል።', en: "It's written on the wall behind me." },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'watch-shop',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'ባለሱቋ ለአምስት ደቂቃ ሱቁን እንድጠብቅላት ጠየቀችኝ። ሁለት ሰዓት ሆነ።',
      en: 'The shopkeeper asked me to watch the shop for five minutes. That was two hours ago.',
    },
    yes: {
      label: { am: 'መጠበቄን እቀጥላለሁ', en: 'Keep waiting' },
      reaction: { am: 'ስትመለስ አመሰገነችኝ። በማስቲካ።', en: 'When she came back, she thanked me. With chewing gum.' },
      effects: { reputation: 10, peace: -10 },
      followUp: 'shop-job',
    },
    no: {
      label: { am: 'ዘግቼ እሄዳለሁ', en: 'Close up and leave' },
      reaction: {
        am: 'ሰፈሩ ያለ ስኳር አደረ። ማን እንደዘጋው ያውቃሉ።',
        en: 'The neighborhood spent a night without sugar. They know who closed it.',
      },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'one-umbrella',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'ዝናብ ጀመረ። ጃንጥላ ያለኝ እኔ ብቻ ነኝ። ሦስት ሰው ወደ እኔ እየሮጠ ነው።',
      en: "It started raining. I'm the only one with an umbrella. Three people are running toward me.",
    },
    yes: {
      label: { am: 'ይግቡ', en: 'Let them under' },
      reaction: { am: 'አራታችንም እኩል ረጠብን።', en: 'All four of us got equally wet.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ፍጥነቴን እጨምራለሁ', en: 'Walk faster' },
      reaction: { am: 'ነፋሱ ጃንጥላዬን ገለበጠው። ሦስቱም አጨበጨቡ።', en: 'The wind flipped my umbrella. All three applauded.' },
      effects: { reputation: -10 },
    },
  },
  {
    id: 'taxi-witness',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ታክሲ ውስጥ አንዲት ሴት ስለ ትዳሯ በስልክ ታወራለች። «አይደል?» ብላ ወደ እኔ ዞረች።',
      en: 'In the taxi, a woman is on the phone about her marriage. "Right?" she says, turning to me.',
    },
    yes: {
      label: { am: 'ትክክል ነው!', en: "That's right!" },
      reaction: { am: 'አሁን ምስክር ነኝ። ቀጠሮው ማክሰኞ ነው።', en: "I'm a witness now. The meeting is on Tuesday." },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'መንገዱን አያለሁ', en: 'Watch the road' },
      reaction: { am: '«ታክሲው በሙሉ አዘነልኝ» አለች በስልክ።', en: '"The whole taxi feels sorry for me," she told the phone.' },
      effects: { reputation: -5, peace: 5 },
    },
  },
  {
    id: 'ball-in-yard',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'የሰፈሩ ልጆች ኳስ ግቢያችን ገባ። ዛሬ ለአምስተኛ ጊዜ ነው።',
      en: "The neighborhood kids' ball landed in our yard. It's the fifth time today.",
    },
    yes: {
      label: { am: 'እመልስላቸዋለሁ', en: 'Give it back' },
      reaction: { am: 'በረኛ አድርገው መረጡኝ። 11 ገባብኝ።', en: 'They made me goalkeeper. I let in eleven.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ነገ ይውሰዱት', en: 'They can have it tomorrow' },
      reaction: { am: 'አምስት እናቶች በሩን አንኳኩ።', en: 'Five mothers knocked on the door.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'uncle-shop',
    who: 'uncle',
    isRequest: true,
    text: {
      am: 'አጎቴ ዛሬ ሱቁ ውስጥ እንዳግዘው ፈለገ። ይከፍላል። ይመክራልም።',
      en: 'My uncle wants help in his shop today. He pays. He also gives advice.',
    },
    yes: {
      label: { am: 'አግዘዋለሁ', en: 'Help him' },
      reaction: { am: 'ሥራው አንድ ሰዓት ፈጀ። ምክሩ ስድስት።', en: 'The work took one hour. The advice took six.' },
      effects: { money: 20, peace: -10 },
    },
    no: {
      label: { am: 'ዛሬ አልችልም', en: "I can't today" },
      reaction: { am: 'ምክሩን በድምፅ ቀድቶ ላከልኝ።', en: 'He sent the advice as a voice message.' },
      effects: { family: -10, peace: 5 },
    },
  },
]
