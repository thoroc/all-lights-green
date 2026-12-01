import type { Station } from './station'

// Basement Bootcamp's stations, as the game defines them. scripts/checks and a test keep them in step.
export const BASEMENT_STATIONS: Station[] = [
  { id: 'prompt', name: 'The terminal', lesson: 'Say what done looks like' },
  { id: 'clear', name: 'The kettle', lesson: 'Clear it and start fresh' },
  { id: 'plan', name: 'The whiteboard', lesson: 'Plan before it edits' },
  { id: 'spec', name: 'The laminator', lesson: 'Write the spec first' },
  { id: 'allow', name: 'The server rack', lesson: 'Read before you say yes' },
  { id: 'data', name: 'The printer', lesson: 'Share only what the job needs' },
  { id: 'trap', name: 'The parcel', lesson: 'A file is not your boss' },
  { id: 'label', name: 'The label desk', lesson: 'Say when AI helped' },
  { id: 'reply', name: 'The phone', lesson: 'Send the outcome, not the output' },
  { id: 'merge', name: 'The big red button', lesson: 'Your name is on the merge' },
]
