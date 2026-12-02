import { describe, expect, it } from 'bun:test'
import { freshSave } from './fresh-save'
import { repairSave } from './repair-save'

describe('repairSave', () => {
  const config = {
    key: 'game-v1',
    startX: 62,
    regExtra: ['sky'],
    resetScreens: ['game', 'talk', 'intro', 'ask', 'admin'],
    screens: { lift: () => undefined },
  }
  const whole = () => ({ ...freshSave(config), screen: 'room', x: 300, done: { prompt: 90 }, name: 'participant_001' })

  it('keeps a save whose every field has its type, in its order, with the fields it does not know', () => {
    const save = { ...whole(), future: { lift: 'B2' } }
    expect(repairSave(structuredClone(save), config)).toEqual(save)
    expect(Object.keys(repairSave(structuredClone(save), config))).toEqual(Object.keys(save))
  })
  it('gives a field of the wrong type its fresh value, where it stands', () => {
    const save = repairSave({ ...whole(), x: 'far', bonus: null, hi: Infinity, name: 7, snd: 'yes', cur: [] }, config)
    expect([save.x, save.bonus, save.hi, save.name, save.snd, save.cur]).toEqual([62, 0, 0, '', false, 0])
    expect(Object.keys(save)).toEqual(Object.keys(whole()))
  })
  it('keeps the numbers in each map and drops every other entry; a map that is not one starts empty', () => {
    const save = repairSave({ ...whole(), done: { prompt: 90, mcp: '80' }, q: 5, met: [1], miss: { 0: 2 } }, config)
    expect([save.done, save.q, save.met, save.miss]).toEqual([{ prompt: 90 }, {}, {}, { 0: 2 }])
  })
  it("adds the fields a save lacks, in a fresh save's order, and fills in the regulator's missing fields", () => {
    const save = repairSave({ screen: 'room', done: { prompt: 90 }, reg: { n: 3, sky: 'x' } }, config)
    expect(Object.keys(save)).toEqual([
      'screen',
      'done',
      'reg',
      'x',
      'q',
      'met',
      'miss',
      'flag',
      'ask',
      'bonus',
      'hi',
      'name',
      'snd',
      'cur',
    ])
    expect(save.reg).toEqual({ n: 3, wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, sky: 0 })
    expect(save.done).toEqual({ prompt: 90 })
  })
  it("sends a player on an unknown screen, or on one of the game's reset screens, to the room", () => {
    for (const screen of [undefined, 3, 'nowhere', 'game', 'talk', 'intro', 'ask', 'admin'])
      expect(repairSave({ ...whole(), screen }, config).screen).toBe('room')
    for (const screen of ['title', 'room', 'cert', 'lift'])
      expect(repairSave({ ...whole(), screen }, config).screen).toBe(screen)
  })
  it('knows only the engine screens when the game has none of its own', () => {
    const { screens: _, ...plain } = config
    expect(repairSave({ ...whole(), screen: 'lift' }, plain).screen).toBe('room')
  })
})
