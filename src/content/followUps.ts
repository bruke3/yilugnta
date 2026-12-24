import type { Situation } from './types'

// Each text must mention the earlier choice, so the player sees the connection.
export const followUps: Situation[] = [
  {
    id: 'friend-200',
    who: 'mate',
    isRequest: true,
    text: {
      am: '50 ብር ያበደርኩት ልጅ ጓደኛውን ይዞ መጣ። ስለ ደግነቴ ነግሮታል። ጓደኛው 200 ብር ይፈልጋል።',
      en: 'The guy I lent 50 birr brought a friend. He told him how kind I am. The friend needs 200.',
    },
    yes: {
      label: { am: 'እሺ፣ ለዚህ ጊዜ ብቻ', en: 'Okay, just this once' },
      reaction: { am: '«ለዚህ ጊዜ ብቻ» ያልኩት ለስድስተኛ ጊዜ ነው።', en: 'That was my sixth "just this once".' },
      effects: { money: -20, reputation: 10 },
    },
    no: {
      label: { am: 'በዚህ ጊዜ አልችልም', en: "I can't this time" },
      reaction: { am: 'ሁለቱም ተያዩ። ከዚያ እኔን አዩኝ።', en: 'They looked at each other. Then at me.' },
      effects: { reputation: -10, peace: 5 },
      followUp: 'you-changed',
    },
  },
  {
    id: 'you-changed',
    who: 'friend',
    isRequest: false,
    text: {
      am: '200 ብር ስለከለከልኩ፣ ተለውጬአለሁ ተብሎ በግቢው እየተወራ ነው።',
      en: "Because I refused the 200 birr, the campus is saying I've changed.",
    },
    yes: {
      label: { am: 'ሁሉንም ሻይ እጋብዛለሁ', en: 'Buy everyone tea' },
      reaction: { am: 'ወሬው ቆመ። ሻዩ እስኪያልቅ።', en: 'The gossip stopped. Until the tea ran out.' },
      effects: { money: -10, reputation: 10 },
    },
    no: {
      label: { am: 'ያውሩ', en: 'Let them talk' },
      reaction: { am: 'አወሩ።', en: 'They talked.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'aunt-visit',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ያልደወልኩላት አክስቴ ራሷ ግቢ መጣች። ምግብ ይዛለች። ቅሬታም ይዛለች።',
      en: "The aunt I didn't call came to campus herself. She brought food. She also brought complaints.",
    },
    yes: {
      label: { am: 'ቁጭ ብዬ እሰማታለሁ', en: 'Sit and listen' },
      reaction: { am: 'ከ1998 ጀምሮ ያለውን ሁሉ ሰማሁ።', en: 'I heard every complaint since 1998.' },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'ክፍል አለኝ እላለሁ', en: 'Say I have class' },
      reaction: { am: 'ምግቡን ይዛ ተመለሰች። ዶሮ ወጥ ነበር።', en: 'She left with the food. It was doro wot.' },
      effects: { family: -20, peace: 5 },
    },
  },
  {
    id: 'group-again',
    who: 'lecturer',
    isRequest: true,
    text: {
      am: 'ባለፈው የቡድኑን ሥራ ብቻዬን ስለጨረስኩ፣ አሁንም መሪ ሆኜ ተመረጥኩ። በአንድ ድምፅ።',
      en: "Because I finished the last group work alone, I've been elected leader again. Unanimously.",
    },
    yes: {
      label: { am: 'ኃላፊነቱን እቀበላለሁ', en: 'Accept the role' },
      reaction: { am: 'አጨበጨቡልኝ። ከዚያ ሁሉም ወደ ቤቱ ሄደ።', en: 'They applauded. Then everyone went home.' },
      effects: { reputation: 10, peace: -20 },
    },
    no: {
      label: { am: 'ዛሬ ሌላ ሰው ይምራ', en: 'Someone else can lead' },
      reaction: { am: 'ሁሉም በአንድ ጊዜ ጣሪያውን ማየት ጀመረ።', en: 'Everyone became interested in the ceiling.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'notebook-back',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ያዋስኩት ደብተር ተመለሰ። ሦስት ገጽ ጎድሎታል። ሻይ ፈሶበታል።',
      en: 'The notebook I lent came back. Three pages are missing. It has tea on it.',
    },
    yes: {
      label: { am: 'ምንም አይደለም', en: "It's nothing" },
      reaction: { am: { m: '«አውቄ ነበር እንደማትቆጣ» አለ። ያ ያናድዳል።', f: '«አውቄ ነበር እንደማትቆጪ» አለ። ያ ያናድዳል።' }, en: '"I knew it would be fine," he said. That made it worse.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ምን እንደሆነ እጠይቃለሁ', en: 'Ask what happened' },
      reaction: { am: '«ደብተር ነው እንጂ ልጅ አይደለም» አለ።', en: '"It\'s a notebook, not a baby," he said.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'jacket-online',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ያዋስኩትን ጃኬት ቲክቶክ ላይ አየሁት። የለበሰው ሌላ ሰው ነው።',
      en: 'I saw the jacket I lent on TikTok. Someone else is wearing it.',
    },
    yes: {
      label: { am: 'ይመለሳል፣ እጠብቃለሁ', en: "It'll come back. Wait." },
      reaction: { am: 'ቪዲዮው 40 ሺህ ላይክ አገኘ። ጃኬቴ ታዋቂ ነው።', en: 'The video got 40,000 likes. My jacket is famous.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'ሄጄ አመጣዋለሁ', en: 'Go and get it' },
      reaction: { am: 'አገኘሁት። ኪሱ ውስጥ የሰው ቁልፍ አለ።', en: "I got it back. There are a stranger's keys in the pocket." },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'cousin-stays',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ለአንድ ሌሊት የመጣው የአጎቴ ልጅ አሁንም እዚህ ነው። ጫማዬንም ለብሷል።',
      en: 'The cousin who came for one night is still here. He is wearing my shoes.',
    },
    yes: {
      label: { am: 'ይቆይ፣ ዘመድ ነው', en: "Let him stay, he's family" },
      reaction: { am: 'የዶርሙ ሰዎች አሁን ከእኔ ይልቅ እሱን ይወዳሉ።', en: 'The dorm now likes him more than me.' },
      effects: { family: 10, peace: -20 },
    },
    no: {
      label: { am: 'መቼ እንደሚሄድ እጠይቃለሁ', en: "Ask when he's leaving" },
      reaction: { am: 'ከእሱ በፊት እናቱ መለሰች። በስልክ።', en: 'His mother answered before he did. By phone.' },
      effects: { family: -10, peace: 10 },
    },
  },
  {
    id: 'equb-turn',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'የገባሁበት ዕቁብ ዕጣ ለእኔ ወጣ! አንዷ ግን ቅድሚያ እንድሰጣት ለመነችኝ።',
      en: 'I won this round of the equb I joined! But one member begged me to let her go first.',
    },
    yes: {
      label: { am: 'ቅድሚያ ትውሰድ', en: 'Let her go first' },
      reaction: { am: 'ሁሉም «እንዴት ያለ ልብ!» አለ። ልብ ግን አይበላም።', en: '"What a heart!" they said. You can\'t eat a heart.' },
      effects: { reputation: 10, peace: -5 },
    },
    no: {
      label: { am: 'ተራው የእኔ ነው', en: "It's my turn" },
      reaction: { am: 'ብሩን ቆጠርኩ። ሁሉም አብሮኝ ቆጠረ።', en: 'I counted the money. Everyone counted along.' },
      effects: { money: 20, reputation: -10 },
    },
  },
  {
    id: 'proud-mom',
    who: 'mom',
    isRequest: true,
    text: {
      am: 'ውጤቴ ጥሩ ነው ስላልኩ፣ እናቴ ለሰፈሩ ሁሉ ነገረች። አሁን ሦስት ልጆች እንዳስጠና ይጠበቃል።',
      en: "Because I said my results were good, Mom told the whole neighborhood. Now I'm expected to tutor three kids.",
    },
    yes: {
      label: { am: 'አስጠናቸዋለሁ', en: "I'll tutor them" },
      reaction: { am: 'ማታ ማታ ከእነሱ በፊት እኔ እማራለሁ።', en: 'Every night I learn the lesson just before they do.' },
      effects: { family: 10, peace: -20 },
    },
    no: {
      label: { am: 'እውነቱን እናገራለሁ', en: 'Admit the truth' },
      reaction: { am: 'እናቴ ለሰፈሩ አልነገረችም። ይህኛውን ብቻ።', en: "Mom didn't tell the neighborhood. Only this time." },
      effects: { family: -20, peace: 10 },
    },
  },
  {
    id: 'poem-two',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ግጥሟን ድንቅ ነው ስላልኩ፣ ጓደኛዬ ሁለተኛ ክፍል ጻፈች። 30 ገጽ ነው።',
      en: 'Because I called her poem brilliant, my friend wrote a second part. It is 30 pages.',
    },
    yes: {
      label: { am: 'እሺ፣ እሰማለሁ', en: "Okay, I'm listening" },
      reaction: { am: 'ገጽ 19 ላይ ስሜ ተጠቅሷል።', en: "I'm mentioned by name on page 19." },
      effects: { reputation: 10, peace: -20 },
    },
    no: {
      label: { am: 'ዛሬ ራሴን ያመኛል', en: 'I have a headache' },
      reaction: { am: 'በድምፅ ቀድታ ላከችልኝ።', en: 'She sent it as a voice message.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'purse-found',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ምሳ የከፈልኩላት ጓደኛዬ ቦርሳዋን አገኘች። ለማክበር ውድ ቤት ወሰደችኝ። ሂሳቡ መጣ።',
      en: 'The friend whose lunch I paid for found her purse. To celebrate, she took me somewhere expensive. The bill is here.',
    },
    yes: {
      label: { am: 'ግማሹን እከፍላለሁ', en: 'Pay half' },
      reaction: { am: 'ቦርሳዋን ከፈተች። ባዶ ነው። ግን ያምራል።', en: "She opened the purse. It's empty. But it's pretty." },
      effects: { money: -10, reputation: 5 },
    },
    no: {
      label: { am: 'ዛሬ የእሷ ተራ ነው', en: "It's her turn today" },
      reaction: { am: 'ከፈለች። እያንዳንዱን ብር ተሰናብታ።', en: 'She paid. She said goodbye to every note.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'shoes-offer',
    who: 'mate',
    isRequest: false,
    text: {
      am: '100 ብር ያለበት ልጅ አዲሱ ጫማ ጠበበው። በዕዳው ፈንታ ጫማውን ሊሰጠኝ ነው።',
      en: 'The guy who owes me 100 birr says his new shoes are too tight. He offers them instead of the money.',
    },
    yes: {
      label: { am: 'ጫማውን እወስዳለሁ', en: 'Take the shoes' },
      reaction: { am: 'ለእኔም ጠበበኝ። አሁን ሁለታችንም እናነክሳለን።', en: "They're tight on me too. Now we both limp." },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ብሬን እፈልጋለሁ', en: 'I want my money' },
      reaction: { am: 'በሳንቲም ከፈለኝ። አንድ በአንድ።', en: 'He paid me in coins. One by one.' },
      effects: { money: 10, reputation: -10 },
    },
  },
  {
    id: 'breakup-judge',
    who: 'friend',
    isRequest: true,
    text: {
      am: 'ሌሊት ያዳመጥኳት ጓደኛዬ ከፍቅረኛዋ ጋር እንደገና ተጣላች። ማን ትክክል እንደሆነ እኔ ልፍረድ ተባለ።',
      en: 'The friend I listened to all night is fighting with her boyfriend again. They want me to judge who is right.',
    },
    yes: {
      label: { am: 'እፈርዳለሁ', en: 'Be the judge' },
      reaction: {
        am: 'ሁለቱም ተሳስተዋል አልኩ። ወዲያው ታረቁ። በእኔ ላይ።',
        en: 'I said both were wrong. They made up at once. Against me.',
      },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'እኔ ገለልተኛ ነኝ', en: "I'm neutral" },
      reaction: { am: '«ገለልተኛ» ማለት የእሱ ወገን ማለት ነው ተባልኩ።', en: 'I\'m told "neutral" means being on his side.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'library-fine',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'በእኔ መታወቂያ የወጣው መጽሐፍ አልተመለሰም። ቤተ መጻሕፍቱ የሚፈልገው እኔን ነው።',
      en: 'The book my friend took out with my card never came back. The library is looking for me.',
    },
    yes: {
      label: { am: 'ቅጣቱን እከፍላለሁ', en: 'Pay the fine' },
      reaction: { am: 'የመጽሐፉ ርዕስ «ኃላፊነት» ነበር።', en: 'The book was called "Responsibility".' },
      effects: { money: -10, reputation: 5 },
    },
    no: {
      label: { am: 'የልጁን ስም እሰጣለሁ', en: 'Give them his name' },
      reaction: { am: 'መጽሐፉ ተገኘ። የአልጋውን እግር ደግፎ ነበር።', en: 'They found the book. It was holding up his bed.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'secret-out',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'ትንሽ ብቻ የነገርኩት ምስጢር ዞሮ ወደ እኔ መጣ። አሁን መንታ ልጆችም አሉበት።',
      en: 'The secret I shared just a little of has come back to me. Now it includes twins.',
    },
    yes: {
      label: { am: 'እኔ ነኝ ያወራሁት', en: 'Admit it was me' },
      reaction: {
        am: 'ይቅር አለችኝ። ምስጢሯን ግን አሁን የምትነግረው ለድመቷ ነው።',
        en: 'She forgave me. But now she tells her secrets to the cat.',
      },
      effects: { reputation: -10, peace: 10 },
    },
    no: {
      label: { am: 'እኔም ገረመኝ', en: 'Act surprised' },
      reaction: { am: 'በጣም ገረመኝ። ከመጠን በላይ።', en: 'I was very surprised. Too surprised.' },
      effects: { reputation: 5, peace: -10 },
    },
  },
  {
    id: 'soup-day-four',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'አመመኝ ስላልኩ፣ ጓደኞቼ ዛሬም ሾርባ ይዘው መጡ። አራተኛ ቀናቸው ነው።',
      en: 'Because I said I was sick, my friends brought soup again. This is day four.',
    },
    yes: {
      label: { am: 'እያሳልኩ እቀበላለሁ', en: 'Cough and accept' },
      reaction: { am: 'ሾርባው ጣፋጭ ነው። ሳሌም ተሻሽሏል።', en: 'The soup is good. My cough is getting better too.' },
      effects: { money: 10, peace: -10 },
    },
    no: {
      label: { am: 'ድኛለሁ እላለሁ', en: "Say I'm cured" },
      reaction: { am: '«እንግዲያው ዛሬ እንውጣ!» አሉ።', en: '"Then let\'s go out tonight!" they said.' },
      effects: { money: -10, reputation: 5 },
    },
  },
  {
    id: 'match-family',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'ሻይ አብሬው የጠጣሁት ሰው ቤተሰብ ከእናቴ ጋር መገናኘት ይፈልጋል። የጠጣነው አንድ ሻይ ነው።',
      en: 'The family of the person I had tea with wants to meet my mom. It was one tea.',
    },
    yes: {
      label: { am: 'ይገናኙ', en: 'Let them meet' },
      reaction: {
        am: 'እናቶቹ ጓደኛ ሆኑ። እኛ ግን ከዚያ ወዲህ አልተነጋገርንም።',
        en: "The mothers became friends. The two of us haven't spoken since.",
      },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'አይሆንም እላለሁ', en: 'Say no' },
      reaction: { am: 'ስልኩን ሳልዘጋ ዜናው ሦስት ከተማ ደረሰ።', en: 'The news reached three cities before I hung up.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'tech-support',
    who: 'uncle',
    isRequest: true,
    text: {
      am: 'የአጎቴን ስልክ ስላስተካከልኩ፣ ዘመድ ሁሉ ስልኩን ይዞ ተሰልፏል።',
      en: "Because I fixed my uncle's phone, all my relatives have lined up with theirs.",
    },
    yes: {
      label: { am: 'አንድ በአንድ አያለሁ', en: 'Fix them one by one' },
      reaction: { am: 'ክፍያው ሻይ ነበር። ዘጠኝ ሻይ።', en: 'I was paid in tea. Nine teas.' },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'የእኔም ተበላሽቷል', en: 'Mine is broken too' },
      reaction: { am: 'ሁሉም በአንድ ጊዜ ደወሉልኝ። ጠራ።', en: 'They all called me at once. It rang.' },
      effects: { family: -10, peace: 5 },
    },
  },
  {
    id: 'my-sticker',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'እናቴ የለጠፈችው የልጅነት ፎቶዬ የክፍሉ ስቲከር ሆኗል። መምህሩም ተጠቅመውታል።',
      en: 'The childhood photo Mom posted is now a class sticker. Even the lecturer has used it.',
    },
    yes: {
      label: { am: 'እኔም እጠቀመዋለሁ', en: 'Use it myself' },
      reaction: { am: 'አሁን ማንም አይስቅም። እኔም አልስቅም።', en: 'Now nobody laughs. Including me.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'እንዲያጠፉት እጠይቃለሁ', en: 'Ask them to delete it' },
      reaction: { am: 'አጠፉት። በባሰ ፎቶ ተኩት።', en: 'They deleted it. They replaced it with a worse one.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'edir-secretary',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'የእድር ጸሐፊ ሆኜ ስለተመረጥኩ፣ ሁለት ጎረቤቶች የወንበር ክርክራቸውን ለእኔ አመጡ።',
      en: 'Because I was elected edir secretary, two neighbors brought me their dispute about chairs.',
    },
    yes: {
      label: { am: 'ሁለቱንም እሰማለሁ', en: 'Hear both sides' },
      reaction: { am: 'ክርክሩ ዕድሜው ከእኔ ይበልጣል።', en: 'The dispute is older than I am.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ሥራውን እለቃለሁ', en: 'Resign' },
      reaction: { am: 'መልቀቂያዬ ለሚቀጥለው ስብሰባ ተቀጠረ።', en: 'My resignation was moved to the next meeting.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'aunt-parcel',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ሌሊት ስልኳን ያነሳሁላት አክስቴ ከውጭ ዕቃ ላከችልኝ። ዘመድ ሁሉ ሊያየው ተሰብስቧል።',
      en: 'The aunt whose 3 a.m. call I answered sent me a parcel. All my relatives have gathered to see it.',
    },
    yes: {
      label: { am: 'ለሁሉም አካፍላለሁ', en: 'Share it out' },
      reaction: { am: 'ለእኔ የደረሰኝ ሳጥኑ ነው። ጥሩ ሳጥን ነው።', en: "I was left with the box. It's a good box." },
      effects: { family: 10 },
    },
    no: {
      label: { am: 'ለብቻዬ እከፍተዋለሁ', en: 'Open it alone' },
      reaction: { am: 'ቸኮሌት ነበር። የሁሉም ስም ተጽፎበታል።', en: "It was chocolate. With everyone's name on it." },
      effects: { money: 10, family: -10 },
    },
  },
  {
    id: 'present-twice',
    who: 'lecturer',
    isRequest: false,
    text: {
      am: '«አለሁ» ያልኩለት ጓደኛዬ ዛሬ ራሱ ክፍል መጣ። መምህሩ ግራ ገብቷቸዋል።',
      en: 'The friend I answered for came to class himself today. The lecturer is confused.',
    },
    yes: {
      label: { am: 'እኔ ነበርኩ እላለሁ', en: 'Admit it was me' },
      reaction: { am: 'ለድምፅ ችሎታዬ አደነቁኝ። ከዚያ ቀጡኝ።', en: 'He admired my voice acting. Then he punished me.' },
      effects: { reputation: -10, peace: 10 },
    },
    no: {
      label: { am: 'እኔም ግራ እጋባለሁ', en: 'Look confused too' },
      reaction: { am: 'ሦስታችንም ግራ ገባን። አንዳችን ብቻ እያስመሰለ።', en: 'All three of us were confused. Only one was pretending.' },
      effects: { reputation: 5, peace: -10 },
    },
  },
  {
    id: 'club-event',
    who: 'friend',
    isRequest: false,
    text: {
      am: 'የክበብ ፕሬዚዳንት ስለሆንኩ፣ ዝግጅቱን የማዘጋጀው እኔ ነኝ። በጀቱ 40 ብር ነው።',
      en: 'Because I became club president, I have to organize the event. The budget is 40 birr.',
    },
    yes: {
      label: { am: 'ከኪሴ እጨምራለሁ', en: 'Add my own money' },
      reaction: { am: 'ዝግጅቱ አማረ። የመጡት ሦስት ሰዎች ተደሰቱ።', en: 'It was beautiful. All three guests enjoyed it.' },
      effects: { money: -20, reputation: 10 },
    },
    no: {
      label: { am: 'በ40 ብር ይሆናል', en: '40 birr will do' },
      reaction: { am: 'አንድ ለስላሳ፣ 30 ስትሮ።', en: 'One soda, thirty straws.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'soap-day',
    who: 'mate',
    isRequest: false,
    text: {
      am: 'ውኃ መደበቄ ታወቀ። ዛሬ ሳሙና ተቀብቼ ሳለ ውኃው ጠፋ። ዶርሙ ሁሉ ግን ውኃ አለው።',
      en: 'They found out I hid the water. Today the tap ran dry while I was covered in soap. The dorm has water.',
    },
    yes: {
      label: { am: 'ይቅርታ እጠይቃለሁ', en: 'Apologize' },
      reaction: { am: 'አንድ ኩባያ ሰጡኝ። ከንግግር ጋር።', en: 'They gave me one cup. With a speech.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'በሳሙናው እወጣለሁ', en: 'Go out in soap' },
      reaction: { am: 'ግቢው በሙሉ አየኝ። መዓዛዬ ግን ጥሩ ነበር።', en: 'The whole campus saw me. But I smelled wonderful.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'joke-test',
    who: 'lecturer',
    isRequest: true,
    text: {
      am: 'በቀልዳቸው ስለሳቅኩ፣ መምህሩ አሁን አዲስ ቀልዳቸውን መጀመሪያ ለእኔ ይነግሩኛል።',
      en: 'Because I laughed at his joke, the lecturer now tries out his new ones on me first.',
    },
    yes: {
      label: { am: 'መሳቄን እቀጥላለሁ', en: 'Keep laughing' },
      reaction: { am: 'ሆዴን አመመኝ። ከሳቅ ግን አይደለም።', en: 'My stomach hurts. But not from laughing.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'አልገባኝም እላለሁ', en: "Say I don't get it" },
      reaction: { am: 'አብራሩልኝ። 40 ደቂቃ ፈጀ።', en: 'He explained it. It took 40 minutes.' },
      effects: { reputation: -10, peace: -5 },
    },
  },
  {
    id: 'coffee-gossip',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'ቡና ላይ የሰማሁትን ወሬ ያሰራጨሁት እኔ ነኝ ተብሏል። ወሬው ስለ ጎረቤታችን ነው።',
      en: 'They say I spread the gossip I heard over coffee. The gossip is about our neighbor.',
    },
    yes: {
      label: { am: 'ሄጄ አስረዳታለሁ', en: 'Go and explain' },
      reaction: { am: 'አስረዳኋት። በዚያውም ቡና ተፈላ።', en: 'I explained. Naturally, coffee was made.' },
      effects: { reputation: 10, peace: -10 },
    },
    no: {
      label: { am: 'ያልፋል', en: 'It will pass' },
      reaction: { am: 'አላለፈም። ቅርንጫፍ ከፈተ።', en: "It didn't pass. It opened a branch." },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'bread-orders',
    who: 'mate',
    isRequest: true,
    text: {
      am: 'ለዶርሙ ዳቦ ስለገዛሁ፣ አሁን ጠዋት ጠዋት በሬ ላይ የትእዛዝ ዝርዝር አገኛለሁ።',
      en: 'Because I bought bread for the dorm, I now find an order list on my door every morning.',
    },
    yes: {
      label: { am: 'ትእዛዙን እቀበላለሁ', en: 'Take the orders' },
      reaction: { am: 'አንዱ «ትኩስ ካልሆነ ይመለስ» ብሎ ጽፏል።', en: 'One of them wrote, "Return it if it isn\'t hot."' },
      effects: { money: -5, reputation: 10, peace: -5 },
    },
    no: {
      label: { am: 'ዝርዝሩን እጥላለሁ', en: 'Throw the list away' },
      reaction: { am: 'በማግስቱ በፕላስቲክ ተሸፍኖ መጣ።', en: 'The next day it came back laminated.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'slow-wifi',
    who: 'neighbor',
    isRequest: false,
    text: {
      am: 'የዋይፋይ ይለፍ ቃል የሰጠኋት ጎረቤታችን መጣች። «ኢንተርኔታችሁ ቀርፋፋ ነው» አለች።',
      en: 'The neighbor I gave our Wi-Fi password to came by. "Your internet is slow," she said.',
    },
    yes: {
      label: { am: 'ይቅርታ እጠይቃለሁ', en: 'Apologize' },
      reaction: { am: 'ቅሬታዋን በጽሑፍም ላከችልኝ። በእኛው ዋይፋይ።', en: 'She also sent her complaint in writing. Over our Wi-Fi.' },
      effects: { reputation: 5, peace: -10 },
    },
    no: {
      label: { am: 'የይለፍ ቃሉን እቀይራለሁ', en: 'Change the password' },
      reaction: { am: 'የሰፈሩ ልጆች በሙሉ በራችን ላይ ተሰበሰቡ።', en: 'All the neighborhood kids gathered at our door.' },
      effects: { reputation: -10, peace: 5 },
    },
  },
  {
    id: 'shop-job',
    who: 'neighbor',
    isRequest: true,
    text: {
      am: 'ሱቁን ስለጠበቅኩላት፣ ባለሱቋ ቅዳሜ ቅዳሜ እንድሸጥላት ጠየቀችኝ። ትንሽ ትከፍላለች።',
      en: 'Because I watched her shop, the owner wants me to sell there on Saturdays. She pays a little.',
    },
    yes: {
      label: { am: 'እሸጥላታለሁ', en: 'Take the job' },
      reaction: { am: 'ጓደኞቼ ሁሉ በዱቤ ገዙ።', en: 'All my friends bought on credit.' },
      effects: { money: 20, peace: -10 },
    },
    no: {
      label: { am: 'ቅዳሜ አርፋለሁ', en: 'I rest on Saturdays' },
      reaction: { am: '«ወጣት ደግሞ ምን ዕረፍት ያስፈልገዋል?» አለች።', en: '"What does a young person need rest for?" she said.' },
      effects: { reputation: -5, peace: 5 },
    },
  },
  {
    id: 'wrong-way-dinner',
    who: 'uncle',
    isRequest: false,
    text: {
      am: 'የተሳሳተ መንገድ የጠቆምኩት ሰውዬ የአጎቴ ጓደኛ ነው። ዛሬ እራት አብረን ነን።',
      en: "The man I sent the wrong way is my uncle's friend. Tonight we're all having dinner together.",
    },
    yes: {
      label: { am: 'ራሴን አስተዋውቃለሁ', en: 'Introduce myself' },
      reaction: { am: '«ተገናኝተናል» አለ። ሌላ ምንም አልተናገረም።', en: '"We\'ve met," he said. He said nothing else.' },
      effects: { family: 10, peace: -10 },
    },
    no: {
      label: { am: 'ፊቴን በሜኑ እሸፍናለሁ', en: 'Hide behind the menu' },
      reaction: { am: 'ሜኑውን የያዝኩት ገልብጬ ነው።', en: 'I was holding it upside down.' },
      effects: { family: -10, peace: 5 },
    },
  },
]
