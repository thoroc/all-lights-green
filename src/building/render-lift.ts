import { isComplete, type Progress } from '../progress'
import { CLASSES } from './classes'

export const renderLift = (root: Document, basement: Progress): void => {
  const open = isComplete(basement)
  const sign = root.getElementById('shaft-sign')
  const lamp = root.getElementById('car-lamp')
  if (sign) {
    sign.className = open ? CLASSES.signOpen : CLASSES.signLocked
    sign.replaceChildren(open ? 'LIFT OPEN' : `LIFT LOCKED · ${basement.of - basement.done.length} LEFT`)
  }
  if (lamp) lamp.className = open ? CLASSES.lampOpen : CLASSES.lampLocked
}
