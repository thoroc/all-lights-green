import type { CompletionRow } from './completion-row'
import { csvCell } from './csv-cell'
import { dayMonthYear } from './day-month-year'

// The completions list as the originals' CSV: a header, then each row's name, completion day, score, rank and side
// quests as quoted cells, every line ending in CRLF.
export const completionsCsv = (rows: CompletionRow[]): string =>
  `Name,Completed,Score,Rank,Side quests\r\n${rows
    .map(row => [row.name, dayMonthYear(row.at), row.score, row.rank, row.q].map(csvCell).join(','))
    .join('\r\n')}\r\n`
