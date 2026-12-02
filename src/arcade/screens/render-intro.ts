import { makeElement } from '../dom'
import type { Game } from '../game'
import { openWindow } from './open-window'

// The intro's window, as the originals': how to skip it.
export const renderIntro = ({ doc, config }: Game): void => {
  openWindow(doc, 'INTRO.EXE').appendChild(makeElement(doc, 'p', '', config.introText))
}
