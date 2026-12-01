import type { Summary } from './summary'

export const checkTest = (summary: Summary): string[] => {
  const names = [...summary.exported, ...summary.local]
  if (names.length === 0) return []
  return [`a test holds no top-level function (${names.join(', ')}); move it to a module of its own`]
}
