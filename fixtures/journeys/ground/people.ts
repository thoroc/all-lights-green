import type { Journey } from '../../replay'
import { ground, groundAllDone, groundLock, groundMetAll, groundPage, groundSave } from './saves'

// Every colleague: first meeting, idle talk, waiting for an earlier level, and the end-of-game reaction with and
// without mistakes. Then the three interruptions, each after a win that crosses its threshold.
export const groundPeople: Journey[] = [
  {
    name: 'meet-odile',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: JSON.stringify({ ...groundSave, x: 74 }) },
    steps: [
      { label: 'talk', do: [{ click: '#panel .host', text: 'LEVEL 1:' }, { wait: 500 }] },
      { label: 'on-it', do: [{ click: '#panel .go', text: 'RIGHT. ON IT.' }, { wait: 100 }] },
      { label: 'talk-again', do: [{ click: '#panel .host', text: 'LEVEL 1:' }, { wait: 500 }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 100 }] },
      { label: 'talk-to-tobias', do: [{ click: '#panel .host', text: 'LEVEL 2:' }, { wait: 3000 }] },
      { label: 'ok', do: [{ click: '#panel .go', text: 'OK' }, { wait: 100 }] },
    ],
    shows: [
      'ODILE.TXT',
      'Welcome upstairs. We have windows.',
      'TOBIAS.TXT',
      'I do not talk to people without acceptan',
    ],
  },
  {
    name: 'meet-tobias',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 294, met: { 0: 1 }, done: { contract: 100, crew: 100 } }),
    },
    steps: [
      { label: 'talk', do: [{ click: '#panel .host', text: 'LEVEL 2:' }, { wait: 500 }] },
      { label: 'on-it', do: [{ click: '#panel .go', text: 'RIGHT. ON IT.' }, { wait: 100 }] },
      { label: 'talk-again', do: [{ click: '#panel .host', text: 'LEVEL 2:' }, { wait: 500 }] },
      { label: 'escape', do: [{ key: 'Escape' }, { wait: 100 }] },
      { label: 'talk-to-ingrid', do: [{ click: '#panel .host', text: 'LEVEL 3:' }, { wait: 3000 }] },
      { label: 'ok', do: [{ click: '#panel .go', text: 'OK' }, { wait: 100 }] },
    ],
    shows: ['TOBIAS.TXT', 'I am Tobias.', 'INGRID.TXT', 'I am watching four dashboards.'],
  },
  {
    name: 'meet-ingrid',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundSave,
        x: 519,
        met: { 0: 1, 1: 1 },
        done: { contract: 100, crew: 100, second: 100, gates: 100 },
      }),
    },
    steps: [
      { label: 'talk', do: [{ click: '#panel .host', text: 'LEVEL 3:' }, { wait: 500 }] },
      { label: 'on-it', do: [{ click: '#panel .go', text: 'RIGHT. ON IT.' }, { wait: 100 }] },
      { label: 'talk-again', do: [{ click: '#panel .host', text: 'LEVEL 3:' }, { wait: 500 }] },
      { label: 'on-it-again', do: [{ click: '#panel .go', text: 'RIGHT. ON IT.' }, { wait: 100 }] },
      { label: 'talk-to-fenella', do: [{ click: '#panel .host', text: 'LEVEL 4:' }, { wait: 3000 }] },
      { label: 'ok', do: [{ click: '#panel .go', text: 'OK' }, { wait: 100 }] },
    ],
    shows: ['INGRID.TXT', 'Ingrid. On call.', 'FENELLA.TXT', 'Not until Ingrid signs you off.'],
  },
  {
    name: 'meet-fenella',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundSave,
        x: 754,
        met: { 0: 1, 1: 1, 2: 1 },
        done: { contract: 100, crew: 100, second: 100, gates: 100, evidence: 100, morning: 100 },
      }),
    },
    steps: [
      { label: 'talk', do: [{ click: '#panel .host', text: 'LEVEL 4:' }, { wait: 500 }] },
      { label: 'on-it', do: [{ click: '#panel .go', text: 'RIGHT. ON IT.' }, { wait: 100 }] },
      { label: 'talk-again', do: [{ click: '#panel .host', text: 'LEVEL 4:' }, { wait: 500 }] },
      { label: 'on-it-again', do: [{ click: '#panel .go', text: 'RIGHT. ON IT.' }, { wait: 100 }] },
    ],
    shows: ['FENELLA.TXT', 'Fenella. Risk.'],
  },
  {
    name: 'colleagues-at-the-end-without-mistakes',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: JSON.stringify({ ...groundAllDone, x: 74 }) },
    steps: [
      { label: 'odile', do: [{ click: '#panel .host', text: 'LEVEL 1:' }, { wait: 500 }] },
      { label: 'odile-ok', do: [{ click: '#panel .go', text: 'OK' }] },
      { label: 'tobias', do: [{ click: '#panel .host', text: 'LEVEL 2:' }, { wait: 3000 }] },
      { label: 'tobias-ok', do: [{ click: '#panel .go', text: 'OK' }] },
      { label: 'ingrid', do: [{ click: '#panel .host', text: 'LEVEL 3:' }, { wait: 3000 }] },
      { label: 'ingrid-ok', do: [{ click: '#panel .go', text: 'OK' }] },
      { label: 'fenella', do: [{ click: '#panel .host', text: 'LEVEL 4:' }, { wait: 3000 }] },
    ],
    shows: ['ODILE.TXT', 'TOBIAS.TXT', 'INGRID.TXT', 'FENELLA.TXT'],
  },
  {
    name: 'colleagues-at-the-end-with-mistakes',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundAllDone,
        x: 74,
        miss: { contract: 1, second: 1, gates: 1, evidence: 1, line: 2 },
      }),
    },
    steps: [
      { label: 'odile', do: [{ click: '#panel .host', text: 'LEVEL 1:' }, { wait: 500 }] },
      { label: 'odile-ok', do: [{ click: '#panel .go', text: 'OK' }] },
      { label: 'tobias', do: [{ click: '#panel .host', text: 'LEVEL 2:' }, { wait: 3000 }] },
      { label: 'tobias-ok', do: [{ click: '#panel .go', text: 'OK' }] },
      { label: 'ingrid', do: [{ click: '#panel .host', text: 'LEVEL 3:' }, { wait: 3000 }] },
      { label: 'ingrid-ok', do: [{ click: '#panel .go', text: 'OK' }] },
      { label: 'fenella', do: [{ click: '#panel .host', text: 'LEVEL 4:' }, { wait: 3000 }] },
    ],
    shows: ['1 mistake', '2 mistakes'],
  },
  {
    name: 'interruption-one-answered-right',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: JSON.stringify({ ...groundMetAll, x: 110, done: { second: 100 } }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The contract board' }, { wait: 300 }] },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'A confirmation l' },
          { click: '#panel .pick button', text: 'The old address ' },
          { click: '#panel .pick button', text: 'An address alrea' },
          { click: '#panel .go', text: 'SIGN THE CONTRACT' },
        ],
      },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE FLOOR' }, { wait: 100 }] },
      { label: 'answer', do: [{ click: '#panel .pick button', text: 'No. Tell me why it fails first.' }] },
      { label: 'back-to-work', do: [{ click: '#panel .go', text: 'BACK TO WORK' }, { wait: 100 }] },
    ],
    shows: ['INCOMING.TXT', 'The builder agent, very politely', 'Good call. 25 bonus points.'],
  },
  {
    name: 'interruption-two-answered-wrong',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundMetAll,
        x: 110,
        done: { second: 100, gates: 100, evidence: 100 },
        ask: { 0: 1 },
        bonus: 25,
      }),
    },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The contract board' }, { wait: 300 }] },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'A confirmation l' },
          { click: '#panel .pick button', text: 'The old address ' },
          { click: '#panel .pick button', text: 'An address alrea' },
          { click: '#panel .go', text: 'SIGN THE CONTRACT' },
        ],
      },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE FLOOR' }, { wait: 100 }] },
      { label: 'answer', do: [{ click: '#panel .pick button', text: 'Sure. It never finds much anyway.' }] },
      { label: 'back-to-work', do: [{ click: '#panel .go', text: 'BACK TO WORK' }, { wait: 100 }] },
    ],
    shows: ['A product manager, leaning on your desk', 'Not that.'],
  },
  {
    name: 'interruption-three-answered-right',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({
        ...groundMetAll,
        x: 110,
        done: { crew: 100, second: 100, gates: 100, evidence: 100, morning: 100 },
        ask: { 0: 1, 1: 0 },
        bonus: 25,
      }),
    },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The contract board' }, { wait: 300 }] },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'A confirmation l' },
          { click: '#panel .pick button', text: 'The old address ' },
          { click: '#panel .pick button', text: 'An address alrea' },
          { click: '#panel .go', text: 'SIGN THE CONTRACT' },
        ],
      },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE FLOOR' }, { wait: 100 }] },
      { label: 'answer', do: [{ click: '#panel .pick button', text: 'Ask for the evidence' }] },
      { label: 'back-to-work', do: [{ click: '#panel .go', text: 'BACK TO WORK' }, { wait: 100 }] },
    ],
    shows: ['A sub-agent, reporting in', 'Good call. 25 bonus points.'],
  },
]
