import { buttonStyle } from './button'

type Props<Value extends string> = {
  title: string
  value: Value | null
  options: readonly { value: Value; label: string; lang: string }[]
  onChange: (value: Value) => void
}

/** A titled pair of buttons where at most one is selected. */
export function ChoiceButtons<Value extends string>({ title, value, options, onChange }: Props<Value>) {
  return (
    <fieldset>
      <legend className="mb-1.5 font-black">{title}</legend>
      <div className="grid grid-cols-2 gap-2">
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            lang={option.lang}
            aria-pressed={option.value === value}
            className={option.value === value ? buttonStyle.selected : buttonStyle.plain}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

export const addressOptions = [
  { value: 'm', label: 'አንተ', lang: 'am' },
  { value: 'f', label: 'አንቺ', lang: 'am' },
] as const
