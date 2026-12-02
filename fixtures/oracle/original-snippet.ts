import { readFileSync } from 'node:fs'

// The original's own code from the first `from` up to the next `to`, for a piece test to run inside the original
// (loadOriginal's inside) and compare with the port, without retyping it. A marker that is missing, or a `to` that does
// not follow `from`, throws, naming the marker.
export const originalSnippet = (page: string, from: string, to: string): string => {
  const source = readFileSync(new URL(`../originals/${page}`, import.meta.url), 'utf8')
  const start = source.indexOf(from)
  if (start < 0) throw new Error(`${page} has no "${from}"`)
  const end = source.indexOf(to, start)
  if (end < 0) throw new Error(`${page} has no "${to}" after "${from}"`)
  return source.slice(start, end)
}
