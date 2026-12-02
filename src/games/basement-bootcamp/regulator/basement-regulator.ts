import { correctClock } from './correct-clock'
import { greySweater } from './grey-sweater'
import { movePlant } from './move-plant'
import { repaintWall } from './repaint-wall'
import { toggleAsterisk } from './toggle-asterisk'
import { toggleBucketLabel } from './toggle-bucket-label'

// The auditor's changes to the basement, in the order it makes them (the original's REG), and what Pip says each time
// it leaves (PIPREG).
export const BASEMENT_REGULATOR_EVENTS = [
  repaintWall,
  movePlant,
  toggleAsterisk,
  greySweater,
  toggleBucketLabel,
  correctClock,
]
export const BASEMENT_PIP_AFTER_AUDITOR = [
  'Requirement changed. Update the spec first, then ask me to re-plan.',
  'A new rule? Put it in CLAUDE.md, or I will have forgotten it by the next session.',
  'That was not in the spec. It is now. That is how specs work.',
]
