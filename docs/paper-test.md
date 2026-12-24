# Paper test

**Purpose:** find out whether the situations are funny before we write game code.

The Amharic below is a first draft by Claude. Correct anything that sounds unnatural before testing.

## How to run it

1. Test at least 5 people, one at a time if possible. Include some who are not close friends.
2. Say only: "You're a student. It's 30 days until your next money. What do you do?"
3. Read each situation and both answers aloud. Do not explain the jokes.
4. Write down laughs, arguments, confusion and any story they tell you.
5. At the end, ask: "Has something like this happened to you?"

Do not ask "Is this a good idea?" Friends will say yes out of yilugnta.

## Situations

Situations 2, 6 and 9 are one chain. If someone refuses in 2, say "Imagine you lent it" before reading 6. If someone pays in 6, say "Imagine you refused" before reading 9.

| # | Situation | Yes | No |
|--:|---|---|---|
| 1 | ከጓደኞቼ ጋር ቡና ጠጣን። ሂሳቡ መጣ። ሁሉም ዝም አለ።<br>We had coffee with friends. The bill came. Everyone went quiet. | እኔ እከፍላለሁ!<br>I'll pay! | ስልኬን አያለሁ<br>Look at my phone |
| 2 | የክፍል ጓደኛዬ 50 ብር እንዳበድረው ጠየቀኝ። «ነገ እመልሳለሁ» አለ።<br>A classmate asked to borrow 50 birr. "I'll return it tomorrow," he said. | እሺ፣ ችግር የለም<br>Sure, no problem | እኔም የለኝም<br>I don't have any either |
| 3 | እናቴ ደወለች። ለአክስቴ ከደወልኩ ሦስት ወር እንደሆነ ነገረችኝ።<br>Mom called. She says it's been three months since I called my aunt. | አሁኑኑ እደውላለሁ<br>I'll call right now | ነገ እደውላለሁ<br>I'll call tomorrow |
| 4 | ዘመድ ቤት ሄድኩ። ሦስት ጊዜ በልቻለሁ። አሁንም እንጀራ እየጨመሩልኝ ነው።<br>I'm visiting relatives. I've eaten three rounds. They're still adding injera. | እሺ፣ ትንሽ ብቻ<br>Okay, just a little | በቃኝ፣ በእውነት<br>I'm full, really |
| 5 | የቡድን ሥራ አለን። አምስት ነን። የምሠራው እኔ ብቻ ነኝ።<br>We have group work. There are five of us. Only I am working. | ብቻዬን እጨርሰዋለሁ<br>I'll finish it alone | ለቡድኑ እናገራለሁ<br>I'll confront the group |
| 6 | 50 ብር ያበደርኩት ልጅ ጓደኛውን ይዞ መጣ። ስለ ደግነቴ ነግሮታል። ጓደኛው 200 ብር ይፈልጋል።<br>The guy I lent 50 birr brought a friend. He told him how kind I am. The friend needs 200. | እሺ፣ ለዚህ ጊዜ ብቻ<br>Okay, just this once | በዚህ ጊዜ አልችልም<br>I can't this time |
| 7 | ታክሲ ውስጥ የሰፈር ሰው አገኘሁ። ረዳቱ ሂሳብ እየሰበሰበ ነው።<br>I met a neighbor in the taxi. The conductor is collecting fares. | የሁለት ሰው እከፍላለሁ<br>Pay for two | በመስኮት አያለሁ<br>Stare out the window |
| 8 | ለማላውቀው ልጅ የልደት መዋጮ እየተሰበሰበ ነው። ሁሉም 100 ብር አዋጥቷል።<br>They're collecting for the birthday of someone I don't know. Everyone gave 100 birr. | እኔም አዋጣለሁ<br>I'll chip in too | ማን እንደሆነ እጠይቃለሁ<br>Ask who that is |
| 9 | 200 ብር ስለከለከልኩ፣ ተለውጬአለሁ ተብሎ በግቢው እየተወራ ነው።<br>Because I refused the 200 birr, the campus is saying I've changed. | ሁሉንም ሻይ እጋብዛለሁ<br>Buy everyone tea | ያውሩ<br>Let them talk |
| 10 | አጎቴ 500 ብር ኪሴ ውስጥ ሊከት ነው።<br>My uncle is about to put 500 birr in my pocket. | እሺ፣ አመሰግናለሁ<br>Okay, thank you | ኧረ አይሆንም!<br>No, no, I can't! |

## Draft effects (for us, not for testers)

| # | Yes | No |
|--:|---|---|
| 1 | Money −10, reputation +10 | Reputation −10 |
| 2 | Money −5, reputation +5, leads to 6 | Reputation −5 |
| 3 | Family +10, peace −10 | Family −10 |
| 4 | Family +10, peace −10 | Family −10, peace +5 |
| 5 | Reputation +10, peace −20 | Reputation −10, peace +5 |
| 6 | Money −20, reputation +10 | Reputation −10, peace +5, leads to 9 |
| 7 | Money −5, reputation +5 | Reputation −5, peace −5 |
| 8 | Money −10, reputation +5 | Reputation −10 |
| 9 | Money −10, reputation +10 | Reputation −10, peace +5 |
| 10 | Money +20, reputation −10 | Reputation +5 |

## Results sheet

| Person | Laughed or argued? | Told their own story? | Best situation | Weakest situation | Notes |
|---|---|---|---|---|---|
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

**Pass:** at least 3 of 5 laugh or argue, and at least 3 of 5 tell a story of their own. If you test more people, use 60%.
