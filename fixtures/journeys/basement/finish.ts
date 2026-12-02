import type { Journey } from '../../replay'
import { basement, basementAllDone, basementPage } from './saves'

// The way out: the certificate at each rank, its small print, the name, the PNG download and the completion record;
// then the completions list behind ?admin, with its CSV. The download step has no wait after it, so the snapshot keeps
// the calls that drew the certificate before the next frame clears them.
export const basementFinish: Journey[] = [
  {
    name: 'certificate-head-of-basement',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({
        ...basementAllDone,
        x: 930,
        q: { prompt: 1, clear: 1, plan: 1, spec: 1, allow: 1, data: 1, trap: 1, label: 1, reply: 1, merge: 1 },
      }),
    },
    steps: [
      { label: 'go-to-the-door', do: [{ click: '#panel .go', text: 'GO TO THE DOOR' }, { wait: 500 }] },
      { label: 'name', do: [{ type: 'participant_001', into: '#name' }] },
      { label: 'small-print-1', do: [{ click: '#panel .fine' }, { click: '#panel .fine' }, { click: '#panel .fine' }] },
      { label: 'small-print-2', do: [{ click: '#panel .fine' }, { click: '#panel .fine' }, { click: '#panel .fine' }] },
      { label: 'peek-hides', do: [{ wait: 4500 }] },
      { label: 'download', do: [{ click: '#panel .go', text: 'DOWNLOAD (PNG)' }] },
      { label: 'escape', do: [{ key: 'Escape' }, { wait: 300 }] },
      { label: 'again', do: [{ click: '#panel .go', text: 'GO TO THE DOOR' }, { wait: 500 }] },
    ],
    shows: [
      'CERTIFICATE OF BASEMENT COMPETENCE',
      'Rank: Head of Basement',
      'Side quests 10 / 10',
      'participant_001',
      'Fine. It is not small print any more.',
      'basement-bootcamp-certificate.png',
      'Your completion is recorded in this browser',
    ],
  },
  {
    name: 'certificate-senior-basement-engineer',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({
        ...basementAllDone,
        x: 940,
        done: {
          prompt: 75,
          clear: 75,
          plan: 75,
          spec: 75,
          allow: 75,
          data: 75,
          trap: 75,
          label: 75,
          reply: 75,
          merge: 75,
        },
        q: { prompt: 1, plan: 1, merge: 1 },
        bonus: 0,
      }),
    },
    steps: [
      { label: 'settle', do: [{ wait: 100 }] },
      { label: 'use', do: [{ key: 'ArrowUp' }, { wait: 300 }] },
      { label: 'back', do: [{ click: '#panel .btn', text: 'Back to the basement' }, { wait: 300 }] },
    ],
    shows: ['Rank: Senior Basement Engineer', 'You ticked 3 of 10 side quests', 'YOUR NAME HERE'],
  },
  {
    name: 'certificate-basement-engineer',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({
        ...basementAllDone,
        x: 940,
        done: {
          prompt: 25,
          clear: 25,
          plan: 25,
          spec: 25,
          allow: 25,
          data: 25,
          trap: 25,
          label: 25,
          reply: 25,
          merge: 25,
        },
        bonus: 25,
      }),
    },
    steps: [
      { label: 'settle', do: [{ wait: 100 }] },
      { label: 'use', do: [{ click: '#use' }, { wait: 300 }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['Rank: Basement Engineer', 'Score 275'],
  },
  {
    name: 'completions-list-and-csv',
    page: basementPage,
    query: '?admin',
    seed: 7,
    storage: {
      [basement]: JSON.stringify(basementAllDone),
      'all-lights-green-player-v1': 'participant_001',
      'basement-bootcamp-completions-v1': JSON.stringify({
        participant_001: {
          completedAt: '2026-11-20T09:00:00.000Z',
          updatedAt: '2026-11-21T10:00:00.000Z',
          score: 981,
          sideQuests: 3,
          rank: 'Head of Basement',
        },
        participant_002: {
          completedAt: '2026-11-25T14:30:00.000Z',
          updatedAt: '2026-11-25T14:30:00.000Z',
          score: 640,
          sideQuests: 10,
          rank: '=Basement Engineer',
        },
        participant_003: { score: 'not a number' },
      }),
    },
    steps: [
      { label: 'open-list', do: [{ click: '#adm' }, { wait: 100 }] },
      { label: 'download', do: [{ click: '#panel .go', text: 'DOWNLOAD (CSV)' }] },
      { label: 'escape', do: [{ key: 'Escape' }, { wait: 100 }] },
    ],
    shows: [
      'COMPLETIONS.CSV',
      '3 people have completed the training.',
      'basement-bootcamp-completions.csv',
      "'=Basement Engineer",
    ],
  },
  {
    name: 'completions-list-empty',
    page: basementPage,
    query: '?admin',
    seed: 7,
    storage: {},
    steps: [
      { label: 'open-list', do: [{ click: '#adm' }, { wait: 100 }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 100 }] },
    ],
    shows: ['Nobody has finished yet.'],
  },
  {
    name: 'completions-hidden-without-admin',
    page: basementPage,
    seed: 7,
    storage: { [basement]: JSON.stringify(basementAllDone) },
    steps: [{ label: 'settle', do: [{ wait: 100 }] }],
  },
]
