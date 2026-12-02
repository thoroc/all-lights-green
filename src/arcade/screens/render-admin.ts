import { ADMIN_NOTE, completionRows, completionsCsv } from '../completions'
import type { CompletionRow } from '../completions'
import { makeElement } from '../dom'
import type { Game } from '../game'
import { openWindow } from './open-window'
import { renderCompletionsTable } from './render-completions-table'

// The completions list, as the originals' admin screen: its window, closed by going back; how many have completed
// (or that nobody has, or that the list could not be loaded); the table; DOWNLOAD (CSV) with its note; and who can see
// the list.
export const renderAdmin = (game: Game): void => {
  const { doc, config, host } = game
  const body = openWindow(doc, 'COMPLETIONS.CSV', game.actions.back)
  body.appendChild(makeElement(doc, 'h2', '', 'Who has completed the training'))
  const status = makeElement(doc, 'p', '', 'Loading the list...')
  const box = makeElement(doc, 'div', 'tbl')
  const row = makeElement(doc, 'div', 'row')
  const note = makeElement(doc, 'p', 'note')
  status.setAttribute('aria-live', 'polite')
  ;[status, box, row, note, makeElement(doc, 'p', 'note', ADMIN_NOTE)].forEach(part => body.appendChild(part))
  let rows: CompletionRow[]
  try {
    rows = completionRows(game)
  } catch {
    status.textContent = 'Could not load the list.'
    return
  }
  const count = rows.length === 1 ? '1 person has' : `${rows.length} people have`
  status.textContent = rows.length
    ? `${count} completed the training.`
    : 'Nobody has finished yet. People appear here when they reach the certificate.'
  if (!rows.length) return
  box.appendChild(renderCompletionsTable(game, rows))
  const csv = makeElement(doc, 'button', 'go', 'DOWNLOAD (CSV)')
  csv.setAttribute('type', 'button')
  csv.addEventListener('click', () => {
    host.download(`${config.page}-completions.csv`, completionsCsv(rows))
    note.textContent = 'Saved.'
  })
  row.appendChild(csv)
}
