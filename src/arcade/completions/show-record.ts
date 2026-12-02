import type { Game } from '../game'
import { RECORD_MESSAGES } from './record-messages'

// The record's state written into the certificate's note, as the originals' showRec; nothing when the note is not
// on the page.
export const showRecord = ({ doc, completion }: Game): void => {
  const note = doc.getElementById('rec')
  if (note) note.textContent = RECORD_MESSAGES[completion.state] ?? ''
}
