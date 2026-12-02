import type { Journey } from '../../replay'
import { ground, groundAllDone, groundLock, groundPage } from './saves'

// The lift: the certificate at each rank, its small print, the name, the PNG download and the completion record; then
// the completions list behind ?admin, with its CSV. The download step has no wait after it, so the snapshot keeps the
// calls that drew the certificate before the next frame clears them.
export const groundFinish: Journey[] = [
  {
    name: 'certificate-ground-controller',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundAllDone,
        x: 890,
        q: { contract: 1, crew: 1, second: 1, gates: 1, evidence: 1, morning: 1, line: 1 },
      }),
    },
    steps: [
      { label: 'go-to-the-lift', do: [{ click: '#panel .go', text: 'GO TO THE LIFT' }, { wait: 500 }] },
      { label: 'collect', do: [{ click: '#panel .go', text: 'G: COLLECT YOUR CERTIFICATE' }, { wait: 100 }] },
      { label: 'name', do: [{ type: 'participant_001', into: '#name' }] },
      { label: 'small-print-1', do: [{ click: '#panel .fine' }, { click: '#panel .fine' }, { click: '#panel .fine' }] },
      { label: 'small-print-2', do: [{ click: '#panel .fine' }, { click: '#panel .fine' }, { click: '#panel .fine' }] },
      { label: 'peek-hides', do: [{ wait: 4500 }] },
      { label: 'download', do: [{ click: '#panel .go', text: 'DOWNLOAD (PNG)' }] },
      { label: 'escape', do: [{ key: 'Escape' }, { wait: 300 }] },
      { label: 'again', do: [{ click: '#panel .go', text: 'GO TO THE LIFT' }, { wait: 500 }] },
      { label: 'collect-again', do: [{ click: '#panel .go', text: 'G: COLLECT YOUR CERTIFICATE' }, { wait: 100 }] },
    ],
    shows: [
      'CERTIFICATE OF GROUND CONTROL',
      'Rank: Ground Controller',
      'participant_001',
      'ground-control-certificate.png',
      'Your completion is recorded in this browser',
    ],
  },
  {
    name: 'certificate-senior-hands-off-engineer',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundAllDone,
        x: 890,
        done: { contract: 75, crew: 75, second: 75, gates: 75, evidence: 75, morning: 75, line: 75 },
        q: { contract: 1 },
        bonus: 0,
      }),
    },
    steps: [
      { label: 'settle', do: [{ wait: 100 }] },
      { label: 'use', do: [{ key: 'ArrowUp' }, { wait: 300 }] },
      { label: 'collect', do: [{ click: '#panel .go', text: 'G: COLLECT YOUR CERTIFICATE' }, { wait: 100 }] },
      { label: 'back', do: [{ click: '#panel .btn', text: 'Back to the floor' }, { wait: 300 }] },
    ],
    shows: [
      'All seven lights are green. Your certificate is ready.',
      'Rank: Senior Hands-Off Engineer',
      'YOUR NAME HERE',
    ],
  },
  {
    name: 'certificate-hands-off-engineer',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundAllDone,
        x: 890,
        done: { contract: 25, crew: 25, second: 25, gates: 25, evidence: 25, morning: 25, line: 25 },
        bonus: 25,
      }),
    },
    steps: [
      { label: 'settle', do: [{ wait: 100 }] },
      { label: 'use', do: [{ click: '#use' }, { wait: 300 }] },
      { label: 'collect', do: [{ click: '#panel .go', text: 'G: COLLECT YOUR CERTIFICATE' }, { wait: 100 }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['Rank: Hands-Off Engineer', 'Score 200'],
  },
  {
    name: 'completions-list-and-csv',
    page: groundPage,
    query: '?admin',
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify(groundAllDone),
      'all-lights-green-player-v1': 'participant_001',
      'ground-control-completions-v1': JSON.stringify({
        participant_001: {
          completedAt: '2026-11-20T09:00:00.000Z',
          updatedAt: '2026-11-21T10:00:00.000Z',
          score: 775,
          sideQuests: 7,
          rank: 'Ground Controller',
        },
        participant_002: {
          completedAt: '2026-11-25T14:30:00.000Z',
          updatedAt: '2026-11-25T14:30:00.000Z',
          score: 300,
          sideQuests: 1,
          rank: '+Hands-Off Engineer',
        },
      }),
    },
    steps: [
      { label: 'open-list', do: [{ click: '#adm' }, { wait: 100 }] },
      { label: 'download', do: [{ click: '#panel .go', text: 'DOWNLOAD (CSV)' }] },
      { label: 'escape', do: [{ key: 'Escape' }, { wait: 100 }] },
    ],
    shows: ['2 people have completed the training.', 'ground-control-completions.csv', "'+Hands-Off Engineer"],
  },
  {
    name: 'completions-list-empty',
    page: groundPage,
    query: '?admin',
    seed: 7,
    storage: groundLock,
    steps: [
      { label: 'open-list', do: [{ click: '#adm' }, { wait: 100 }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 100 }] },
    ],
    shows: ['Nobody has finished yet.'],
  },
]
