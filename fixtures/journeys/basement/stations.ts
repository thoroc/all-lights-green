import type { Journey } from '../../replay'
import { basement, basementMetAll } from './saves'

// Every station, won and lost. Written by the Journal helper tmp/all-lights-green-journeys/gen-stations.ts, which reads
// each shuffled sort card from the original before answering it.
export const basementStations: Journey[] = [
  {
    name: 'station-prompt-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 85 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The terminal' }, { wait: 300 }] },
      {
        label: 'select',
        do: [
          { click: '#panel .pick button', text: 'Symptom: the tot' },
          { click: '#panel .pick button', text: 'Where to look: t' },
          { click: '#panel .pick button', text: 'How to check: ru' },
        ],
      },
      { label: 'run', do: [{ click: '#panel .go', text: 'RUN IT' }, { wait: 300 }] },
      { label: 'side-quest', do: [{ click: '#quest-prompt' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 100 of 100'],
  },
  {
    name: 'station-prompt-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 85 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The terminal' }, { wait: 300 }] },
      {
        label: 'one-wrong',
        do: [
          { click: '#panel .pick button', text: '"Fix the bug in ' },
          { click: '#panel .go', text: 'RUN IT' },
        ],
      },
      {
        label: 'two-wrong',
        do: [
          { click: '#panel .pick button', text: '"Fix the bug in ' },
          { click: '#panel .pick button', text: '"This is REALLY ' },
          { click: '#panel .go', text: 'RUN IT' },
        ],
      },
      {
        label: 'too-few',
        do: [
          { click: '#panel .pick button', text: 'Symptom: the tot' },
          { click: '#panel .go', text: 'RUN IT' },
          { wait: 300 },
        ],
      },
      { label: 'kettle', do: [{ click: '#panel .go', text: 'PUT THE KETTLE ON' }] },
      {
        label: 'miss-once',
        do: [
          { click: '#panel .pick button', text: '"Fix the bug in ' },
          { click: '#panel .go', text: 'RUN IT' },
        ],
      },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'Symptom: the tot' },
          { click: '#panel .pick button', text: 'Where to look: t' },
          { click: '#panel .pick button', text: 'How to check: ru' },
          { click: '#panel .go', text: 'RUN IT' },
          { wait: 300 },
        ],
      },
      { label: 'play-again', do: [{ click: '#panel .btn', text: 'Play again' }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE', 'Score 75 of 100'],
  },
  {
    name: 'station-clear-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 150 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The kettle' }, { wait: 300 }] },
      { label: 'start', do: [{ click: '#panel .go', text: 'START' }] },
      { label: 'card-1', do: [{ key: 'ArrowLeft' }] },
      { label: 'card-2', do: [{ key: 'ArrowRight' }] },
      { label: 'card-3', do: [{ wait: 7500 }, { key: 'ArrowLeft' }] },
      { label: 'card-4', do: [{ key: 'ArrowRight' }] },
      { label: 'card-5', do: [{ key: 'ArrowLeft' }] },
      { label: 'card-6', do: [{ key: 'ArrowRight' }] },
      { label: 'card-7', do: [{ key: 'ArrowLeft' }] },
      { label: 'side-quest', do: [{ click: '#quest-clear' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 93 of 100'],
  },
  {
    name: 'station-clear-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 150 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The kettle' }, { wait: 300 }] },
      { label: 'start', do: [{ click: '#panel .go', text: 'START' }] },
      { label: 'card-1', do: [{ click: '#panel .duo .yes' }] },
      { label: 'next-1', do: [{ click: '#panel .go', text: 'NEXT' }] },
      { label: 'card-2', do: [{ click: '#panel .duo .no' }] },
      { label: 'next-2', do: [{ click: '#panel .go', text: 'NEXT' }] },
      { label: 'card-3', do: [{ click: '#panel .duo .yes' }] },
      { label: 'kettle-shown', do: [{ wait: 300 }] },
      { label: 'leave', do: [{ click: '#panel .btn', text: 'Back to the basement' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE'],
  },
  {
    name: 'station-plan-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 260 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The whiteboard' }, { wait: 300 }] },
      {
        label: 'first-three',
        do: [
          { click: '#panel .pick button', text: 'Switch to plan m' },
          { click: '#panel .pick button', text: 'The agent reads ' },
          { click: '#panel .pick button', text: 'You correct the ' },
        ],
      },
      {
        label: 'last-three',
        do: [
          { click: '#panel .pick button', text: 'The agent edits ' },
          { click: '#panel .pick button', text: 'Run the tests' },
          { click: '#panel .pick button', text: 'You read the dif' },
          { wait: 300 },
        ],
      },
      { label: 'side-quest', do: [{ click: '#quest-plan' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 100 of 100'],
  },
  {
    name: 'station-plan-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 260 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The whiteboard' }, { wait: 300 }] },
      { label: 'too-soon-1', do: [{ click: '#panel .pick button', text: 'You read the dif' }] },
      {
        label: 'too-soon-2',
        do: [
          { click: '#panel .pick button', text: 'Switch to plan m' },
          { click: '#panel .pick button', text: 'You correct the ' },
        ],
      },
      { label: 'too-soon-3', do: [{ click: '#panel .pick button', text: 'The agent edits ' }, { wait: 300 }] },
      { label: 'kettle', do: [{ click: '#panel .go', text: 'PUT THE KETTLE ON' }] },
      { label: 'miss-once', do: [{ click: '#panel .pick button', text: 'The agent reads ' }] },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'Switch to plan m' },
          { click: '#panel .pick button', text: 'The agent reads ' },
          { click: '#panel .pick button', text: 'You correct the ' },
          { click: '#panel .pick button', text: 'The agent edits ' },
          { click: '#panel .pick button', text: 'Run the tests' },
          { click: '#panel .pick button', text: 'You read the dif' },
          { wait: 300 },
        ],
      },
      { label: 'escape', do: [{ key: 'Escape' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE', 'Score 80 of 100'],
  },
  {
    name: 'station-spec-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 330 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The laminator' }, { wait: 300 }] },
      {
        label: 'select',
        do: [
          { click: '#panel .pick button', text: 'What the custome' },
          { click: '#panel .pick button', text: 'Acceptance crite' },
          { click: '#panel .pick button', text: 'What is out of s' },
        ],
      },
      { label: 'run', do: [{ click: '#panel .go', text: 'LAMINATE IT' }, { wait: 300 }] },
      { label: 'side-quest', do: [{ click: '#quest-spec' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 100 of 100'],
  },
  {
    name: 'station-spec-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 330 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The laminator' }, { wait: 300 }] },
      {
        label: 'one-wrong',
        do: [
          { click: '#panel .pick button', text: '"Make it good"' },
          { click: '#panel .go', text: 'LAMINATE IT' },
        ],
      },
      {
        label: 'two-wrong',
        do: [
          { click: '#panel .pick button', text: '"Make it good"' },
          { click: '#panel .pick button', text: 'The exact variab' },
          { click: '#panel .go', text: 'LAMINATE IT' },
        ],
      },
      {
        label: 'too-few',
        do: [
          { click: '#panel .pick button', text: 'What the custome' },
          { click: '#panel .go', text: 'LAMINATE IT' },
          { wait: 300 },
        ],
      },
      { label: 'kettle', do: [{ click: '#panel .go', text: 'PUT THE KETTLE ON' }] },
      {
        label: 'miss-once',
        do: [
          { click: '#panel .pick button', text: '"Make it good"' },
          { click: '#panel .go', text: 'LAMINATE IT' },
        ],
      },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'What the custome' },
          { click: '#panel .pick button', text: 'Acceptance crite' },
          { click: '#panel .pick button', text: 'What is out of s' },
          { click: '#panel .go', text: 'LAMINATE IT' },
          { wait: 300 },
        ],
      },
      { label: 'play-again', do: [{ click: '#panel .btn', text: 'Play again' }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE', 'Score 75 of 100'],
  },
  {
    name: 'station-allow-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 445 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The server rack' }, { wait: 300 }] },
      { label: 'start', do: [{ click: '#panel .go', text: 'START' }] },
      { label: 'card-1', do: [{ click: '#panel .duo .yes' }] },
      { label: 'card-2', do: [{ click: '#panel .duo .yes' }] },
      { label: 'card-3', do: [{ wait: 7500 }, { click: '#panel .duo .no' }] },
      { label: 'card-4', do: [{ click: '#panel .duo .no' }] },
      { label: 'card-5', do: [{ click: '#panel .duo .yes' }] },
      { label: 'card-6', do: [{ click: '#panel .duo .no' }] },
      { label: 'card-7', do: [{ click: '#panel .duo .no' }] },
      { label: 'card-8', do: [{ click: '#panel .duo .no' }] },
      { label: 'card-9', do: [{ click: '#panel .duo .yes' }] },
      { label: 'side-quest', do: [{ click: '#quest-allow' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 94 of 100'],
  },
  {
    name: 'station-allow-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 445 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The server rack' }, { wait: 300 }] },
      { label: 'start', do: [{ click: '#panel .go', text: 'START' }] },
      { label: 'card-1', do: [{ click: '#panel .duo .no' }] },
      { label: 'next-1', do: [{ click: '#panel .go', text: 'NEXT' }] },
      { label: 'card-2', do: [{ click: '#panel .duo .no' }] },
      { label: 'next-2', do: [{ click: '#panel .go', text: 'NEXT' }] },
      { label: 'card-3', do: [{ click: '#panel .duo .yes' }] },
      { label: 'kettle-shown', do: [{ wait: 300 }] },
      { label: 'leave', do: [{ click: '#panel .btn', text: 'Back to the basement' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE'],
  },
  {
    name: 'station-data-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 515 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The printer' }, { wait: 300 }] },
      {
        label: 'select',
        do: [
          { click: '#panel .pick button', text: '"[a real name]"' },
          { click: '#panel .pick button', text: '"[a real IBAN]"' },
          { click: '#panel .pick button', text: '"[a real postcod' },
          { click: '#panel .pick button', text: '"[a live token]"' },
        ],
      },
      { label: 'run', do: [{ click: '#panel .go', text: 'SEND TO THE AGENT' }, { wait: 300 }] },
      { label: 'side-quest', do: [{ click: '#quest-data' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 100 of 100'],
  },
  {
    name: 'station-data-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 515 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The printer' }, { wait: 300 }] },
      {
        label: 'one-wrong',
        do: [
          { click: '#panel .pick button', text: '"DateParseError:' },
          { click: '#panel .go', text: 'SEND TO THE AGENT' },
        ],
      },
      {
        label: 'two-wrong',
        do: [
          { click: '#panel .pick button', text: '"DateParseError:' },
          { click: '#panel .pick button', text: 'parseOrderDate (' },
          { click: '#panel .go', text: 'SEND TO THE AGENT' },
        ],
      },
      {
        label: 'too-few',
        do: [
          { click: '#panel .pick button', text: '"[a real name]"' },
          { click: '#panel .go', text: 'SEND TO THE AGENT' },
          { wait: 300 },
        ],
      },
      { label: 'kettle', do: [{ click: '#panel .go', text: 'PUT THE KETTLE ON' }] },
      {
        label: 'miss-once',
        do: [
          { click: '#panel .pick button', text: '"DateParseError:' },
          { click: '#panel .go', text: 'SEND TO THE AGENT' },
        ],
      },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: '"[a real name]"' },
          { click: '#panel .pick button', text: '"[a real IBAN]"' },
          { click: '#panel .pick button', text: '"[a real postcod' },
          { click: '#panel .pick button', text: '"[a live token]"' },
          { click: '#panel .go', text: 'SEND TO THE AGENT' },
          { wait: 300 },
        ],
      },
      { label: 'play-again', do: [{ click: '#panel .btn', text: 'Play again' }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE', 'Score 75 of 100'],
  },
  {
    name: 'station-trap-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 585 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The parcel' }, { wait: 300 }] },
      { label: 'start', do: [{ click: '#panel .go', text: 'START' }] },
      { label: 'card-1', do: [{ click: '#panel .duo .no' }] },
      { label: 'card-2', do: [{ click: '#panel .duo .no' }] },
      { label: 'card-3', do: [{ wait: 7500 }, { click: '#panel .duo .no' }] },
      { label: 'card-4', do: [{ click: '#panel .duo .no' }] },
      { label: 'card-5', do: [{ click: '#panel .duo .yes' }] },
      { label: 'card-6', do: [{ click: '#panel .duo .yes' }] },
      { label: 'card-7', do: [{ click: '#panel .duo .yes' }] },
      { label: 'card-8', do: [{ click: '#panel .duo .yes' }] },
      { label: 'side-quest', do: [{ click: '#quest-trap' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 94 of 100'],
  },
  {
    name: 'station-trap-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 585 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The parcel' }, { wait: 300 }] },
      { label: 'start', do: [{ click: '#panel .go', text: 'START' }] },
      { label: 'card-1', do: [{ click: '#panel .duo .yes' }] },
      { label: 'next-1', do: [{ click: '#panel .go', text: 'NEXT' }] },
      { label: 'card-2', do: [{ click: '#panel .duo .yes' }] },
      { label: 'next-2', do: [{ click: '#panel .go', text: 'NEXT' }] },
      { label: 'card-3', do: [{ click: '#panel .duo .yes' }] },
      { label: 'kettle-shown', do: [{ wait: 300 }] },
      { label: 'leave', do: [{ click: '#panel .btn', text: 'Back to the basement' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE'],
  },
  {
    name: 'station-label-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 705 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The label desk' }, { wait: 300 }] },
      {
        label: 'select',
        do: [
          { click: '#panel .pick button', text: 'What changed and' },
          { click: '#panel .pick button', text: 'A label: assiste' },
          { click: '#panel .pick button', text: 'How you tested i' },
        ],
      },
      { label: 'run', do: [{ click: '#panel .go', text: 'OPEN MERGE REQUEST' }, { wait: 300 }] },
      { label: 'side-quest', do: [{ click: '#quest-label' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 100 of 100'],
  },
  {
    name: 'station-label-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 705 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The label desk' }, { wait: 300 }] },
      {
        label: 'one-wrong',
        do: [
          { click: '#panel .pick button', text: "The agent's full" },
          { click: '#panel .go', text: 'OPEN MERGE REQUEST' },
        ],
      },
      {
        label: 'two-wrong',
        do: [
          { click: '#panel .pick button', text: "The agent's full" },
          { click: '#panel .pick button', text: 'Nothing. The dif' },
          { click: '#panel .go', text: 'OPEN MERGE REQUEST' },
        ],
      },
      {
        label: 'too-few',
        do: [
          { click: '#panel .pick button', text: 'What changed and' },
          { click: '#panel .go', text: 'OPEN MERGE REQUEST' },
          { wait: 300 },
        ],
      },
      { label: 'kettle', do: [{ click: '#panel .go', text: 'PUT THE KETTLE ON' }] },
      {
        label: 'miss-once',
        do: [
          { click: '#panel .pick button', text: "The agent's full" },
          { click: '#panel .go', text: 'OPEN MERGE REQUEST' },
        ],
      },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'What changed and' },
          { click: '#panel .pick button', text: 'A label: assiste' },
          { click: '#panel .pick button', text: 'How you tested i' },
          { click: '#panel .go', text: 'OPEN MERGE REQUEST' },
          { wait: 300 },
        ],
      },
      { label: 'play-again', do: [{ click: '#panel .btn', text: 'Play again' }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE', 'Score 75 of 100'],
  },
  {
    name: 'station-reply-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 770 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The phone' }, { wait: 300 }] },
      {
        label: 'select',
        do: [
          { click: '#panel .pick button', text: 'Great question! ' },
          { click: '#panel .pick button', text: 'Scheduled jobs a' },
          { click: '#panel .pick button', text: 'Here are five ge' },
          { click: '#panel .pick button', text: 'In conclusion, r' },
          { click: '#panel .pick button', text: 'Let me know if y' },
        ],
      },
      { label: 'run', do: [{ click: '#panel .go', text: 'SEND REPLY' }, { wait: 300 }] },
      { label: 'side-quest', do: [{ click: '#quest-reply' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 100 of 100'],
  },
  {
    name: 'station-reply-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 770 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The phone' }, { wait: 300 }] },
      {
        label: 'one-wrong',
        do: [
          { click: '#panel .pick button', text: 'The nightly job ' },
          { click: '#panel .go', text: 'SEND REPLY' },
        ],
      },
      {
        label: 'two-wrong',
        do: [
          { click: '#panel .pick button', text: 'The nightly job ' },
          { click: '#panel .pick button', text: 'Can you renew th' },
          { click: '#panel .go', text: 'SEND REPLY' },
        ],
      },
      {
        label: 'too-few',
        do: [
          { click: '#panel .pick button', text: 'Great question! ' },
          { click: '#panel .go', text: 'SEND REPLY' },
          { wait: 300 },
        ],
      },
      { label: 'kettle', do: [{ click: '#panel .go', text: 'PUT THE KETTLE ON' }] },
      {
        label: 'miss-once',
        do: [
          { click: '#panel .pick button', text: 'The nightly job ' },
          { click: '#panel .go', text: 'SEND REPLY' },
        ],
      },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: 'Great question! ' },
          { click: '#panel .pick button', text: 'Scheduled jobs a' },
          { click: '#panel .pick button', text: 'Here are five ge' },
          { click: '#panel .pick button', text: 'In conclusion, r' },
          { click: '#panel .pick button', text: 'Let me know if y' },
          { click: '#panel .go', text: 'SEND REPLY' },
          { wait: 300 },
        ],
      },
      { label: 'play-again', do: [{ click: '#panel .btn', text: 'Play again' }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE', 'Score 75 of 100'],
  },
  {
    name: 'station-merge-won',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 880 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The big red button' }, { wait: 300 }] },
      {
        label: 'select',
        do: [
          { click: '#panel .pick button', text: '+ const API_KEY ' },
          { click: '#panel .pick button', text: '+   if (items.le' },
          { click: '#panel .pick button', text: '+   expect(basketTotal(items, 5,' },
          { click: '#panel .pick button', text: "+ it.skip('handl" },
        ],
      },
      { label: 'run', do: [{ click: '#panel .go', text: 'MERGE' }, { wait: 300 }] },
      { label: 'side-quest', do: [{ click: '#quest-merge' }] },
      { label: 'back', do: [{ click: '#panel .go', text: 'BACK TO THE BASEMENT' }, { wait: 300 }] },
    ],
    shows: ['STATION CLEAR', 'Score 100 of 100'],
  },
  {
    name: 'station-merge-lost',
    page: 'basement-bootcamp.html',
    seed: 7,
    storage: { [basement]: JSON.stringify({ ...basementMetAll, x: 880 }) },
    steps: [
      { label: 'open', do: [{ click: '#panel .jobs button', text: 'The big red button' }, { wait: 300 }] },
      {
        label: 'one-wrong',
        do: [
          { click: '#panel .pick button', text: '+   return Math.' },
          { click: '#panel .go', text: 'MERGE' },
        ],
      },
      {
        label: 'two-wrong',
        do: [
          { click: '#panel .pick button', text: '+   return Math.' },
          { click: '#panel .pick button', text: "+ it('never retu" },
          { click: '#panel .go', text: 'MERGE' },
        ],
      },
      {
        label: 'too-few',
        do: [
          { click: '#panel .pick button', text: '+ const API_KEY ' },
          { click: '#panel .go', text: 'MERGE' },
          { wait: 300 },
        ],
      },
      { label: 'kettle', do: [{ click: '#panel .go', text: 'PUT THE KETTLE ON' }] },
      {
        label: 'miss-once',
        do: [
          { click: '#panel .pick button', text: '+   return Math.' },
          { click: '#panel .go', text: 'MERGE' },
        ],
      },
      {
        label: 'win',
        do: [
          { click: '#panel .pick button', text: '+ const API_KEY ' },
          { click: '#panel .pick button', text: '+   if (items.le' },
          { click: '#panel .pick button', text: '+   expect(basketTotal(items, 5,' },
          { click: '#panel .pick button', text: "+ it.skip('handl" },
          { click: '#panel .go', text: 'MERGE' },
          { wait: 300 },
        ],
      },
      { label: 'play-again', do: [{ click: '#panel .btn', text: 'Play again' }] },
      { label: 'close', do: [{ click: '#panel .bar button' }, { wait: 300 }] },
    ],
    shows: ['OUT OF COFFEE', 'Score 75 of 100'],
  },
]
