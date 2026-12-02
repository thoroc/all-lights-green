import type { Journey } from '../../replay'
import { ground, groundLock, groundPage, groundSave, groundWrittenByTheOriginal } from './saves'

// Saves the game finds on load: one the original wrote, a corrupt one, one from before the regulator's newer fields,
// one with fields it does not know, and one left mid-screen.
export const groundSaved: Journey[] = [
  {
    name: 'save-written-by-the-original',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: groundWrittenByTheOriginal },
    steps: [{ label: 'escape', do: [{ key: 'Escape' }, { wait: 100 }] }],
    shows: ['CERTIFICATE OF GROUND CONTROL', 'participant_001', 'Every light is green.'],
  },
  {
    name: 'save-corrupt',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: '{"screen":"room",' },
    steps: [{ label: 'start', do: [{ click: '#over .go', text: 'PRESS START' }, { wait: 100 }] }],
    shows: ['PRESS START'],
  },
  {
    name: 'save-older-shape',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        screen: 'room',
        x: 300,
        done: { contract: 90 },
        q: {},
        met: { 0: 1 },
        reg: { wall: 0, plant: 1, star: 0, top: 0, label: 0, clock: 0, n: 3 },
      }),
    },
    steps: [{ label: 'sound-on', do: [{ click: '#snd' }, { wait: 100 }] }],
    shows: ['"bonus":0', '"sky":0,"zero":0,"vis":0'],
  },
  {
    name: 'save-with-fields-it-does-not-know',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: JSON.stringify({ ...groundSave, screen: 'lift', future: { roof: 'R' } }) },
    steps: [{ label: 'sound-on', do: [{ click: '#snd' }, { wait: 100 }] }],
    shows: ['"future":{"roof":"R"}'],
  },
  {
    name: 'save-left-mid-station',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: JSON.stringify({ ...groundSave, screen: 'game', cur: 2 }) },
    steps: [{ label: 'settle', do: [{ wait: 100 }] }],
    shows: ['JOBS.TXT'],
  },
]
