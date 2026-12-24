import type { Labels } from '../../i18n/labels'
import type { Address } from '../../storage/settings'
import { buttonStyle } from '../../ui/button'
import { addressOptions } from '../../ui/ChoiceButtons'
import { Eyes } from '../../ui/Eyes'

/** Asked once, before an Amharic player's first run. */
export function AddressScreen({ t, onChoose }: { t: Labels; onChoose: (address: Address) => void }) {
  return (
    <>
      <Eyes className="mt-auto" />
      <h1 tabIndex={-1} className="text-center text-3xl">
        {t.address}
      </h1>
      <div className="mb-auto grid grid-cols-2 gap-2.5">
        {addressOptions.map(({ value, label }) => (
          <button key={value} type="button" lang="am" className={`${buttonStyle.plain} min-h-15 text-xl`} onClick={() => onChoose(value)}>
            {label}
          </button>
        ))}
      </div>
      <a href="#/home" className={buttonStyle.plain}>
        {t.back}
      </a>
    </>
  )
}
