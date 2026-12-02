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

  it('starts fresh when nothing is saved, the save is corrupt, or a required field is empty', () => {
    expect(loadSave(reading(null), config).screen).toBe('title')
    expect(loadSave(reading('{"screen":'), config).screen).toBe('title')
    expect(loadSave(reading('{"screen":"room","done":{},"q":{}}'), config).screen).toBe('title')
    expect(loadSave(reading('[1]'), config).screen).toBe('title')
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
  it('keeps a save it accepts, with every field it does not know', () => {
    const save = loadSave(
      reading('{"screen":"room","x":300,"done":{"a":90},"q":{},"met":{"0":1},"future":{"lift":"B2"}}'),
      config,
    )
    expect(save.future).toEqual({ lift: 'B2' })
    expect(save.done).toEqual({ a: 90 })
  })
  it('fills in the fields older saves lack, in the order the original adds them', () => {
    const save = loadSave(reading('{"screen":"room","x":300,"done":{},"q":{},"met":{}}'), config)
    expect(Object.keys(save)).toEqual(['screen', 'x', 'done', 'q', 'met', 'miss', 'flag', 'ask', 'bonus', 'reg'])
    expect(save.reg).toEqual({ wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0, sky: 0 })
  })
  it('adds missing extra regulator fields to a saved regulator', () => {
    const save = loadSave(reading('{"screen":"room","done":{},"q":{},"met":{},"reg":{"n":3,"sky":2}}'), config)
    expect(save.reg).toEqual({ n: 3, sky: 2 })
    const older = loadSave(reading('{"screen":"room","done":{},"q":{},"met":{},"reg":{"n":3}}'), config)
    expect(older.reg).toEqual({ n: 3, sky: 0 })
  })
  it("returns a player left on one of the game's reset screens to the room, and keeps any other screen", () => {
    for (const screen of ['game', 'talk', 'intro', 'ask', 'admin'])
      expect(loadSave(reading(`{"screen":"${screen}","done":{},"q":{},"met":{}}`), config).screen).toBe('room')
    for (const screen of ['title', 'room', 'cert', 'lift', 'stairs'])
      expect(loadSave(reading(`{"screen":"${screen}","done":{},"q":{},"met":{}}`), config).screen).toBe(screen)
  })
})
