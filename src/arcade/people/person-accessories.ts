import type { View } from '../canvas'
import { drawBunAndMug } from './draw-bun-and-mug'
import { drawCapAndNotepad } from './draw-cap-and-notepad'
import { drawGlassesTieAndClipboard } from './draw-glasses-tie-and-clipboard'
import { drawHardHatAndCollar } from './draw-hard-hat-and-collar'
import { drawHeadset } from './draw-headset'
import { drawShadesAndTie } from './draw-shades-and-tie'
import type { PersonLayout } from './person-layout'

// What a person wears or carries, after the body is drawn.
export type PersonAccessory = (view: View, x: number, at: PersonLayout, dr: number, p: string[]) => void

// The originals' accessories by number: a colleague's acc picks one; the player has none (-1).
export const personAccessories: PersonAccessory[] = [
  drawBunAndMug,
  drawCapAndNotepad,
  drawShadesAndTie,
  drawHeadset,
  drawHardHatAndCollar,
  drawGlassesTieAndClipboard,
]
