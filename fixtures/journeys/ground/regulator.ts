import type { Journey } from '../../replay'
import { ground, groundLock, groundPage, groundSave } from './saves'

// Each of the auditor's changes to the floor, both ways where it toggles, and the three skies. The save's reg.n picks
// which change comes next; the auditor first turns up 22 seconds after the room opens, for a player who has met Odile.
export const groundRegulator: Journey[] = [
  {
    name: 'regulator-sky-to-night',
    page: groundPage,
    seed: 7,
    storage: { ...groundLock, [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 } }) },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['I have filed it under night.'],
  },
  {
    name: 'regulator-sky-to-sunrise',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, sky: 1 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['On review, the night was unlit.'],
  },
  {
    name: 'regulator-sky-to-sunset',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, sky: 2 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['Sorry, the sunrise was premature.'],
  },
  {
    name: 'regulator-zeroes-the-counter',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 1 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['That counter is not auditable.'],
  },
  {
    name: 'regulator-restores-the-counter',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 1, zero: 1 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['Evidence received for the counter.'],
  },
  {
    name: 'regulator-withdraws-the-hi-vis',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 2, vis: 1 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['Jackets withdrawn.'],
  },
  {
    name: 'regulator-moves-the-plant',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 3 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['that plant was enjoying an unapproved view'],
  },
  {
    name: 'regulator-greys-the-sweater',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 4 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['that sweater is too cheerful'],
  },
  {
    name: 'regulator-ungreys-the-sweater',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 4, top: 1 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['the grey was depressing the skyline'],
  },
  {
    name: 'regulator-labels-the-bucket',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 5 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['I have labelled it PROVISIONAL.'],
  },
  {
    name: 'regulator-unlabels-the-bucket',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 5, label: 1 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['The bucket passed its review.'],
  },
  {
    name: 'regulator-sets-the-clock-wrong',
    page: groundPage,
    seed: 7,
    storage: {
      ...groundLock,
      [ground]: JSON.stringify({ ...groundSave, x: 300, met: { 0: 1 }, reg: { ...groundSave.reg, n: 6 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['I have set it wrong so we can evidence the fix.'],
  },
]
