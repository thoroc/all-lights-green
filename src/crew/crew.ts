import type { Member } from './member'

// Pip and the nine colleagues, with the roles the games give them. All of them are made up.
export const CREW: Member[] = [
  { name: 'Pip', role: 'your coding agent', floor: 'Both floors', colour: '#62e0e6', agent: true },
  { name: 'Agnes', role: 'on call since forever', floor: 'Basement', colour: '#5cc070', agent: false },
  { name: 'Bartek', role: 'keeper of the spec', floor: 'Basement', colour: '#ffd447', agent: false },
  { name: 'Priya', role: 'InfoSec', floor: 'Basement', colour: '#b0a8d2', agent: false },
  { name: 'Mhairi', role: 'team lead', floor: 'Basement', colour: '#ff6fa8', agent: false },
  { name: 'Callum', role: 'release manager', floor: 'Basement', colour: '#ff7a6b', agent: false },
  { name: 'Odile', role: 'product owner', floor: 'Ground Control', colour: '#f6c38a', agent: false },
  { name: 'Tobias', role: 'test lead', floor: 'Ground Control', colour: '#8fd3ff', agent: false },
  { name: 'Ingrid', role: 'on call', floor: 'Ground Control', colour: '#c9a0ff', agent: false },
  { name: 'Fenella', role: 'risk', floor: 'Ground Control', colour: '#9be7b0', agent: false },
]
