import { useEffect, useRef, useState } from 'react'
import { CollectionScreen } from '../features/collection/CollectionScreen'
import { EndingScreen } from '../features/ending/EndingScreen'
import { AddressScreen } from '../features/game/AddressScreen'
import { GameScreen } from '../features/game/GameScreen'
import { HomeScreen } from '../features/home/HomeScreen'
import { SettingsScreen } from '../features/settings/SettingsScreen'
import { labels } from '../i18n/labels'
import { defaultSettings, deleteSettings, loadSettings, saveSettings, type Settings } from '../storage/settings'
import { useGame } from './useGame'
import { useRoute } from './useRoute'

export function App() {
  const route = useRoute()
  const { run, titles, start, choose, deleteAll } = useGame()
  const [settings, setSettings] = useState(loadSettings)
  const t = labels[settings.language]
  const main = useRef<HTMLElement>(null)

  // The game address shows one of several screens. Without a run there is nothing to play.
  const needsAddress = settings.language === 'am' && settings.address === null
  const screen =
    route !== 'game' ? route : !run ? 'home' : run.ending ? 'ending' : needsAddress ? 'address' : 'game'
  const shownScreen = useRef(screen)

  useEffect(() => {
    document.documentElement.lang = settings.language
  }, [settings.language])

  // On a new screen, move focus to its heading. Skipped on first load.
  useEffect(() => {
    if (shownScreen.current === screen) return
    shownScreen.current = screen
    window.scrollTo(0, 0)
    main.current?.querySelector('h1')?.focus()
  }, [screen])

  function changeSettings(next: Settings) {
    setSettings(next)
    saveSettings(next)
  }

  return (
    <main
      ref={main}
      className="mx-auto flex min-h-dvh max-w-[430px] flex-col gap-3 px-4 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))]"
    >
      {screen === 'home' && <HomeScreen t={t} run={run} onStart={start} />}
      {screen === 'address' && (
        <AddressScreen t={t} onChoose={(address) => changeSettings({ ...settings, address })} />
      )}
      {screen === 'game' && run && (
        <GameScreen t={t} settings={settings} run={run} showHelp={titles.length === 0} onAnswer={choose} />
      )}
      {screen === 'ending' && run?.ending && (
        <EndingScreen t={t} settings={settings} run={run} ending={run.ending} onPlayAgain={start} />
      )}
      {screen === 'collection' && <CollectionScreen t={t} settings={settings} titles={titles} />}
      {screen === 'settings' && (
        <SettingsScreen
          t={t}
          settings={settings}
          onChange={changeSettings}
          onDeleteAll={() => {
            deleteAll()
            deleteSettings()
            setSettings(defaultSettings)
          }}
        />
      )}
    </main>
  )
}
