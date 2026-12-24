/** Reading and writing can fail, for example when privacy settings block storage or it is full. */

export function read(key: string): string | null {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function write(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // The game still works for this visit.
  }
}

export function remove(key: string): void {
  try {
    localStorage.removeItem(key)
  } catch {
    // Nothing could have been saved.
  }
}

/** Saved text can be missing, damaged or edited by hand. Returns null when it is not JSON. */
export function parseJson(saved: string | null): unknown {
  try {
    return JSON.parse(saved ?? 'null')
  } catch {
    return null
  }
}

export function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}
