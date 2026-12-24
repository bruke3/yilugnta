import { endings } from '../../content'
import type { EndingId } from '../../engine/types'
import type { Labels } from '../../i18n/labels'
import { say } from '../../i18n/say'
import type { Settings } from '../../storage/settings'
import { buttonStyle } from '../../ui/button'
import { Eyes } from '../../ui/Eyes'
import { ScreenTitle } from '../../ui/ScreenTitle'

const all = Object.keys(endings) as EndingId[]

export function CollectionScreen({ t, settings, titles }: { t: Labels; settings: Settings; titles: EndingId[] }) {
  return (
    <>
      <header className="flex items-center justify-between">
        <ScreenTitle>{t.titles}</ScreenTitle>
        <span>
          {titles.length}/{all.length}
        </span>
      </header>
      {titles.length === 0 && <p>{t.collectionEmpty}</p>}
      <ul className="grid flex-1 grid-cols-3 gap-2.5 text-center text-[13px] leading-snug">
        {all.map((id) => {
          const found = titles.includes(id)
          return (
            <li
              key={id}
              className={`flex flex-col justify-center gap-1.5 rounded-[14px] border-3 border-ink px-1.5 py-2 ${found ? 'bg-paper font-black' : 'border-dashed'}`}
            >
              <Eyes closed={!found} />
              {found ? say(endings[id].title, settings) : t.notYet}
            </li>
          )
        })}
      </ul>
      <a href="#/home" className={buttonStyle.plain}>
        {t.back}
      </a>
    </>
  )
}
