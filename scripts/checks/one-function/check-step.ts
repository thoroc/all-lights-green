import type { Summary } from './summary'

export const checkStep = (summary: Summary): string[] => {
  const names = [...summary.exported, ...summary.local]
  if (names.length > 0) return [`a step module holds no function (${names.join(', ')})`]
  return summary.calls === 1 ? [] : [`a step module holds exactly one registration, found ${summary.calls}`]
}
