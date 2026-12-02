import { Window } from 'happy-dom'
import { createView } from '../../src/arcade'
import type { View } from '../../src/arcade'
import { installMedia } from '../replay'

// A view over a recording canvas, for piece tests: its calls are logged under the same names the original page's are
// (c0 the room canvas, c1 and c2 the scratch canvases), so the two logs compare directly.
export const recordingView = (still = false): { view: View; log: string[] } => {
  const win: any = new Window()
  const log: string[] = []
  // A view makes no sound, so the audio clock is never read: Number() stands in for a clock at 0.
  installMedia(win, { canvasLog: log, audioLog: [], now: Number })
  return { view: createView(win.document, win.document.createElement('canvas'), still), log }
}
