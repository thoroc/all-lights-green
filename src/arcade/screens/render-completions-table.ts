import type { CompletionRow } from '../completions'
import { dayMonthYear } from '../completions'
import { makeElement } from '../dom'
import type { Game } from '../game'

// The completions list as a table, as the originals': a heading row, then each player's name, completion day, score,
// rank and side quests out of the game's jobs.
export const renderCompletionsTable = ({ doc, config }: Game, rows: CompletionRow[]): HTMLElement => {
  const table = makeElement(doc, 'table')
  const heading = makeElement(doc, 'tr')
  const body = makeElement(doc, 'tbody')
  ;['Name', 'Completed', 'Score', 'Rank', 'Side quests'].forEach(title => {
    const cell = makeElement(doc, 'th', '', title) as HTMLTableCellElement
    cell.scope = 'col'
    heading.appendChild(cell)
  })
  const head = makeElement(doc, 'thead')
  head.appendChild(heading)
  table.appendChild(head)
  rows.forEach(row => {
    const line = makeElement(doc, 'tr')
    ;[row.name, dayMonthYear(row.at), row.score, row.rank, `${row.q} / ${config.jobs}`].forEach(value =>
      line.appendChild(makeElement(doc, 'td', '', String(value))),
    )
    body.appendChild(line)
  })
  table.appendChild(body)
  return table
}
