const routes = ['home', 'game', 'collection', 'settings'] as const

export type Route = (typeof routes)[number]

/** Reads a URL hash such as "#/game". Anything unknown shows the home screen. */
export function parseRoute(hash: string): Route {
  const name = hash.replace(/^#\//, '')
  return routes.find((route) => route === name) ?? 'home'
}
