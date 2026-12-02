import type { View } from '../canvas'
import { drawExitDoor } from './draw-exit-door'
import { drawKettle } from './draw-kettle'
import { drawLabelDesk } from './draw-label-desk'
import { drawLaptopDesk } from './draw-laptop-desk'
import { drawMergeButton } from './draw-merge-button'
import { drawParcel } from './draw-parcel'
import { drawPrinter } from './draw-printer'
import { drawReplyPhone } from './draw-reply-phone'
import { drawServerRack } from './draw-server-rack'
import { drawTerminalDesk } from './draw-terminal-desk'
import { drawWhiteboard } from './draw-whiteboard'

// A station drawing, at the station's x, done or not, with the auditor's changes for a drawing that shows them.
export type StationDrawing = (view: View, x: number, done: boolean, reg: Record<string, number>) => void

// The originals' D list, 0 to 10: identical in both games. A station's d picks its drawing; Ground Control adds its own.
export const stationDrawings: StationDrawing[] = [
  drawTerminalDesk,
  drawWhiteboard,
  drawServerRack,
  drawPrinter,
  drawParcel,
  drawLabelDesk,
  drawReplyPhone,
  drawMergeButton,
  drawExitDoor,
  drawKettle,
  drawLaptopDesk,
]
