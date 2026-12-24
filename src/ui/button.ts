const base =
  'flex min-h-12 items-center justify-center rounded-[14px] border-3 border-ink px-3.5 py-2 text-center'

/** Shared look for buttons and for links that look like buttons. */
export const buttonStyle = {
  plain: `${base} bg-paper`,
  main: `${base} min-h-15 bg-ink text-xl font-black text-white`,
  selected: `${base} bg-ink font-black text-white`,
}
