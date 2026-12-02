import { changeSky } from './change-sky'
import { greyGroundSweater } from './grey-ground-sweater'
import { labelGroundBucket } from './label-ground-bucket'
import { moveGroundPlant } from './move-ground-plant'
import { resetCounter } from './reset-counter'
import { setClockWrong } from './set-clock-wrong'
import { toggleHiVis } from './toggle-hi-vis'

// The auditor's changes to Ground Control, in the order it makes them (the original's REG), and what Pip says each
// time it leaves (PIPREG).
export const GROUND_REGULATOR_EVENTS = [
  changeSky,
  resetCounter,
  toggleHiVis,
  moveGroundPlant,
  greyGroundSweater,
  labelGroundBucket,
  setClockWrong,
]
export const GROUND_PIP_AFTER_AUDITOR = [
  'Requirement changed. Update the contract first, then the crew re-plans.',
  'A change request is just a new acceptance criterion holding a clipboard.',
  'Put the new rule in CLAUDE.md, or the crew will have forgotten it by tomorrow.',
  'He never reads the code either. He reads the evidence. He might be the future.',
]
