import type { Station } from './station'

// Ground Control's stations, as the game defines them.
export const GROUND_STATIONS: Station[] = [
  { id: 'contract', name: 'The contract board', lesson: 'Checks a machine can run' },
  { id: 'crew', name: 'The crew desk', lesson: 'Give each agent one job' },
  { id: 'second', name: 'The second opinion desk', lesson: 'Nobody marks their own homework' },
  { id: 'gates', name: 'The gates', lesson: 'Guardrails for what you do not read' },
  { id: 'evidence', name: 'The evidence wall', lesson: 'Judge the evidence, not the confidence' },
  { id: 'morning', name: 'The on-call phone', lesson: 'Recover without reading the code' },
  { id: 'line', name: 'The line', lesson: 'Hands off is not eyes shut' },
]
