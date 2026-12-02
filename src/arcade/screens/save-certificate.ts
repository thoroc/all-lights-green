import { certificatePng } from '../completions'
import type { Game } from '../game'

// DOWNLOAD (PNG), as the originals': the certificate drawn and saved as <page>-certificate.png, the note saying so, or
// saying it could not be drawn.
export const saveCertificate = (game: Game, note: HTMLElement): void => {
  let png: Uint8Array
  try {
    png = certificatePng(game)
  } catch {
    note.textContent = 'Could not draw the certificate here. A screenshot works too.'
    return
  }
  game.host.download(`${game.config.page}-certificate.png`, png)
  note.textContent = 'Saved.'
}
