import type { Save, SaveConfig } from './save'

// A new player's save, as the originals' fresh(): on the title screen at the game's start x, with the shared regulator
// fields and then the game's extra ones.
export const freshSave = ({ startX, regExtra }: Pick<SaveConfig, 'startX' | 'regExtra'>): Save => ({
  screen: 'title',
  x: startX,
  done: {},
  q: {},
  met: {},
  miss: {},
  flag: {},
  ask: {},
  bonus: 0,
  hi: 0,
  reg: {
    wall: 0,
    plant: 0,
    star: 0,
    top: 0,
    label: 0,
    clock: 0,
    n: 0,
    ...Object.fromEntries(regExtra.map(field => [field, 0])),
  },
  name: '',
  snd: false,
  cur: 0,
})
