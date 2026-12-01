import { el } from '../dom'
import { renderLights } from '../lights'
import { isComplete, type Progress } from '../progress'
import { CLASSES } from './classes'
import { renderStat } from './render-stat'

// Ground Control's floor: locked until every basement light is green, then the lift link opens.
export const renderGround = (root: Document, basement: Progress, ground: Progress): void => {
  const button = root.getElementById('g-ground')
  const stat = root.getElementById('s-ground')
  const lights = root.getElementById('l-ground')
  const open = isComplete(basement)
  if (lights) renderLights(lights, ground.done.length, ground.of)
  root.getElementById('f-ground')?.classList.toggle('border-dashed', !open)
  if (!button || !stat) return
  if (open) {
    button.className = CLASSES.buttonOpen
    button.setAttribute('href', 'ground-control.html')
    button.removeAttribute('aria-disabled')
    button.removeAttribute('role')
    button.replaceChildren(
      !ground.started ? 'TAKE THE LIFT' : isComplete(ground) ? 'REVISIT GROUND CONTROL' : 'BACK UP TO GROUND CONTROL',
    )
    renderStat(stat, ground, 'Ground Control complete')
    return
  }
  button.className = CLASSES.buttonLocked
  button.removeAttribute('href')
  button.setAttribute('aria-disabled', 'true')
  button.setAttribute('role', 'link')
  button.replaceChildren('LOCKED')
  stat.replaceChildren(
    el('span', 'text-alarm', 'Locked. '),
    `Turn all ${basement.of} basement lights green to open the lift (${basement.done.length} of ${basement.of} so far).`,
  )
}
