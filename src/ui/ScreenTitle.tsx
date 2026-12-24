/** Screen heading. App.tsx moves focus here when the screen changes. */
export function ScreenTitle({ children }: { children: string }) {
  return (
    <h1 tabIndex={-1} className="text-xl">
      {children}
    </h1>
  )
}
