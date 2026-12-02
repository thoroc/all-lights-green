import type { Journey } from '../../replay'
import { basement, basementPage, basementSave } from './saves'

// Each of the auditor's changes to the room, both ways where it toggles. The save's reg.n picks which change comes
// next; the auditor first turns up 22 seconds after the room opens, for a player who has met Agnes.
export const basementRegulator: Journey[] = [
  {
    name: 'regulator-moves-the-plant',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({ ...basementSave, x: 300, met: { 0: 1 }, reg: { ...basementSave.reg, n: 1 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['That plant was blocking a fire route.'],
  },
  {
    name: 'regulator-removes-the-asterisk',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({
        ...basementSave,
        x: 300,
        met: { 0: 1 },
        reg: { ...basementSave.reg, n: 2, star: 1 },
      }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['on review the asterisk was misleading'],
  },
  {
    name: 'regulator-greys-the-sweater',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({ ...basementSave, x: 300, met: { 0: 1 }, reg: { ...basementSave.reg, n: 3 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['your sweater is too cheerful'],
  },
  {
    name: 'regulator-ungreys-the-sweater',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({
        ...basementSave,
        x: 300,
        met: { 0: 1 },
        reg: { ...basementSave.reg, n: 3, top: 1 },
      }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['On review, the grey was not compliant either.'],
  },
  {
    name: 'regulator-labels-the-bucket',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({ ...basementSave, x: 300, met: { 0: 1 }, reg: { ...basementSave.reg, n: 4 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['I have labelled the bucket.'],
  },
  {
    name: 'regulator-unlabels-the-bucket',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({
        ...basementSave,
        x: 300,
        met: { 0: 1 },
        reg: { ...basementSave.reg, n: 4, label: 1 },
      }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['the bucket label was in the wrong font'],
  },
  {
    name: 'regulator-corrects-the-clock',
    page: basementPage,
    seed: 7,
    storage: {
      [basement]: JSON.stringify({ ...basementSave, x: 300, met: { 0: 1 }, reg: { ...basementSave.reg, n: 5 } }),
    },
    steps: [
      { label: 'arrives', do: [{ wait: 23500 }] },
      { label: 'speaks', do: [{ wait: 1500 }] },
    ],
    shows: ['That clock was wrong.'],
  },
]
