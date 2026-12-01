import type { Summary } from './summary'

export const checkSupport = (summary: Summary): string[] => {
  const names = [...summary.exported, ...summary.local]
  if (names.length > 0) return [`a support module holds no function (${names.join(', ')})`]
  return summary.calls <= 1 ? [] : [`a support module holds at most one call, found ${summary.calls}`]
}
