import type { Summary } from './summary'

export const checkEntry = (summary: Summary): string[] => {
  const names = [...summary.exported, ...summary.local]
  return names.length === 0 ? [] : [`an entry module holds no function (${names.join(', ')})`]
}
