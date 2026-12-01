import { renderLights } from '../lights'
import { isComplete, type Progress } from '../progress'
import { renderStat } from './render-stat'

export const renderBasement = (root: Document, basement: Progress): void => {
  const lights = root.getElementById('l-basement')
  const stat = root.getElementById('s-basement')
  if (lights) renderLights(lights, basement.done.length, basement.of)
  if (stat) renderStat(stat, basement, 'basement complete')
  const label = !basement.started
    ? 'ENTER THE BASEMENT'
    : isComplete(basement)
      ? 'REVISIT THE BASEMENT'
      : 'CARRY ON DOWNSTAIRS'
  root.getElementById('g-basement')?.replaceChildren(label)
}
