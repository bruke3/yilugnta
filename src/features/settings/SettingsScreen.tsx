import { useState } from 'react'
import type { Labels } from '../../i18n/labels'
import type { Settings } from '../../storage/settings'
import { buttonStyle } from '../../ui/button'
import { addressOptions, ChoiceButtons } from '../../ui/ChoiceButtons'
import { Eyes } from '../../ui/Eyes'
import { ScreenTitle } from '../../ui/ScreenTitle'

type Props = {
  t: Labels
  settings: Settings
  onChange: (settings: Settings) => void
  onDeleteAll: () => void
}

export function SettingsScreen({ t, settings, onChange, onDeleteAll }: Props) {
  const [asking, setAsking] = useState(false)

  return (
    <>
      <ScreenTitle>{t.settings}</ScreenTitle>
      <ChoiceButtons
        title={t.language}
        value={settings.language}
        options={[
          { value: 'am', label: 'አማርኛ', lang: 'am' },
          { value: 'en', label: 'English', lang: 'en' },
        ]}
        onChange={(language) => onChange({ ...settings, language })}
      />
      <ChoiceButtons
        title={t.address}
        value={settings.address}
        options={addressOptions}
        onChange={(address) => onChange({ ...settings, address })}
      />
      <section className="grid gap-2">
        <h2>{t.savedData}</h2>
        <p role="status">{asking ? t.deleteQuestion : t.savedHere}</p>
        {asking ? (
          <div className="grid grid-cols-2 gap-2">
            <button type="button" autoFocus className={buttonStyle.plain} onClick={() => setAsking(false)}>
              {t.cancel}
            </button>
            <button
              type="button"
              className={buttonStyle.plain}
              onClick={() => {
                setAsking(false)
                onDeleteAll()
              }}
            >
              {t.deleteConfirm}
            </button>
          </div>
        ) : (
          <button type="button" className={buttonStyle.plain} onClick={() => setAsking(true)}>
            {t.deleteAll}
          </button>
        )}
      </section>
      <Eyes className="mx-6 mt-auto" />
      <a href="#/home" className={buttonStyle.plain}>
        {t.back}
      </a>
    </>
  )
}
