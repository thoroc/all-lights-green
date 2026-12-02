import { describe, expect, it } from 'bun:test'
import { loadSave } from './load-save'

describe('loadSave', () => {
  const config = {
    key: 'game-v1',
    startX: 62,
    regExtra: ['sky'],
    resetScreens: ['game', 'talk', 'intro', 'ask', 'admin'],
  }
  const reading = (value: string | null) => ({ read: () => value, write: () => undefined })

  it('starts fresh when nothing is saved, the save is corrupt, or it is not an object', () => {
    for (const stored of [null, '{"screen":', 'null', '[1]', '3', '"room"'])
      expect(loadSave(reading(stored), config)).toMatchObject({ screen: 'title', x: 62 })
  })
  it('starts fresh when the store cannot be read', () => {
    const blocked = {
      read: () => {
        throw new Error('blocked')
      },
      write: () => undefined,
    }
    expect(loadSave(blocked, config).x).toBe(62)
  })
  it('repairs a saved object field by field, keeping what is valid and every field it does not know', () => {
    const save = loadSave(
      reading('{"screen":"game","x":300,"done":{"a":90,"b":"x"},"q":{},"future":{"lift":"B2"}}'),
      config,
    )
    expect(save).toMatchObject({ screen: 'room', x: 300, done: { a: 90 }, q: {}, met: {}, future: { lift: 'B2' } })
    expect(save.reg).toEqual({ wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0, sky: 0 })
  })
})
