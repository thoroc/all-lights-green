import type { Journey } from '../../replay'
import { basement, basementPage, basementSave, basementWrittenByTheOriginal } from './saves'

// Saves the game finds on load: one the original wrote, a corrupt one, one from before the later fields, one with
// fields it does not know, one left mid-screen, and one missing a field, which the port repairs rather than starting
// fresh (decision q22).
export const basementSaved: Journey[] = [
  {
    name: 'save-written-by-the-original',
    page: basementPage,
    seed: 7,
    storage: { [basement]: basementWrittenByTheOriginal },
    steps: [{ label: 'escape', do: [{ key: 'Escape' }, { wait: 100 }] }],
    shows: ['CERTIFICATE OF BASEMENT COMPETENCE', 'participant_001', 'Every light is green.'],
  },
  {
    name: 'save-corrupt',
    page: basementPage,
    seed: 7,
    storage: { [basement]: '{"screen":"room",' },
    steps: [{ label: 'start', do: [{ click: '#over .go', text: 'PRESS START' }, { wait: 100 }] }],
    shows: ['PRESS START', 'INTRO.EXE'],
  },
  {
    name: 'save-older-shape',
    page: basementPage,
    seed: 7,
    storage: { [basement]: JSON.stringify({ screen: 'room', x: 300, done: { prompt: 90 }, q: {}, met: { 0: 1 } }) },
    steps: [{ label: 'sound-on', do: [{ click: '#snd' }, { wait: 100 }] }],
    shows: ['"bonus":0', '"reg":{"wall":0'],
  },
  {
    name: 'save-with-fields-it-does-not-know',
    page: basementPage,
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementSave, screen: 'game', cur: 3, future: { lift: 'B2' } }) },
    steps: [{ label: 'sound-on', do: [{ click: '#snd' }, { wait: 100 }] }],
    shows: ['"future":{"lift":"B2"}', 'JOBS.TXT'],
  },
  {
    name: 'save-left-on-the-completions-list',
    page: basementPage,
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementSave, screen: 'admin' }) },
    steps: [{ label: 'settle', do: [{ wait: 100 }] }],
    shows: ['JOBS.TXT'],
  },
  {
    name: 'save-without-done',
    page: basementPage,
    seed: 7,
    storage: { [basement]: JSON.stringify({ screen: 'room', q: {}, met: {} }) },
    steps: [{ label: 'settle', do: [{ wait: 100 }] }],
    shows: ['JOBS.TXT'],
  },
]
