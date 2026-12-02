import { PEEK_LINES } from '../completions'
import { makeElement } from '../dom'
import type { Game } from '../game'
import { drawPipBadge } from '../pip'
import { beep } from '../sound'

// The certificate's small print, as the originals': a button that grows 4 pixels a click up to 23, each click showing
// Pip peeking out with its next line and a note, Pip going back 4.2 seconds after the last click.
export const renderFinePrint = (game: Game, card: HTMLElement): void => {
  const { doc, room, config, host } = game
  const fine = makeElement(doc, 'button', 'fine', config.cert.fine)
  const peek = makeElement(doc, 'div', 'peek')
  const canvas = doc.createElement('canvas')
  const line = makeElement(doc, 'span', '', '')
  const grow = (): void => {
    fine.style.fontSize = `${Math.min(23, 7 + room.fine * 4)}px`
  }
  fine.setAttribute('type', 'button')
  grow()
  peek.setAttribute('aria-live', 'polite')
  canvas.width = 20
  canvas.height = 24
  const pen = canvas.getContext('2d')
  if (pen) drawPipBadge(pen)
  peek.appendChild(canvas)
  peek.appendChild(line)
  fine.addEventListener('click', () => {
    room.fine += 1
    grow()
    line.textContent = PEEK_LINES[Math.min(room.fine, PEEK_LINES.length) - 1] ?? ''
    peek.classList.add('up')
    beep(game, 990, 0.05)
    host.clearTimeout(room.peekTimer ?? 0)
    room.peekTimer = host.setTimeout(() => peek.classList.remove('up'), 4200)
  })
  card.appendChild(fine)
  card.appendChild(peek)
}
