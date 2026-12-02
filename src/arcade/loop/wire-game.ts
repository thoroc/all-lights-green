import { fitCanvas } from '../canvas'
import { byId } from '../dom'
import { restart } from '../flow'
import type { Game } from '../game'
import { holdPad, onKeyDown, onKeyUp, tapCanvas } from '../input'
import { renderScreen } from '../screens'
import { resumeSound, toggleSound } from '../sound'
import { act } from '../walk'
import { frame } from './frame'

// Sets a game going on its page, in the originals' order: the music (the first timer) and sound resuming on a press;
// the canvas fitted on resize; the pad; USE; taps on the canvas (a click within 0.8 s of a press is the same tap); start
// again; sound; keys, and keys let go when the window loses focus; then the first render, a fit and the first frame.
export const wireGame = (game: Game, win: Window): void => {
  const { doc, room, host, config } = game
  const canvas = room.view.main.canvas
  config.startMusic(game)
  doc.addEventListener('pointerdown', () => resumeSound(game))
  const fit = () =>
    fitCanvas(game, canvas, {
      width: byId(doc, 'scene').clientWidth,
      innerHeight: win.innerHeight,
      dpr: win.devicePixelRatio || 1,
    })
  win.addEventListener('resize', fit)
  const { ResizeObserver } = win as unknown as typeof globalThis
  if (ResizeObserver) new ResizeObserver(fit).observe(byId(doc, 'scene'))
  holdPad(game, 'left', 'l')
  holdPad(game, 'right', 'r')
  byId(doc, 'use').addEventListener('click', () => {
    if (game.save.screen === 'room' && room.near >= 0) act(game, room.near)
  })
  canvas.addEventListener('pointerdown', event => {
    room.lastTap = host.dateNow()
    tapCanvas(game, event)
  })
  canvas.addEventListener('click', event => {
    if (host.dateNow() - room.lastTap > 800) tapCanvas(game, event)
  })
  byId(doc, 'restart').addEventListener('click', () => restart(game))
  byId(doc, 'snd').addEventListener('click', () => toggleSound(game))
  doc.addEventListener('keydown', event => onKeyDown(game, event))
  doc.addEventListener('keyup', event => onKeyUp(game, event))
  win.addEventListener('blur', () => {
    room.keys.l = 0
    room.keys.r = 0
  })
  renderScreen(game)
  fit()
  host.requestFrame(ts => frame(game, ts))
}
