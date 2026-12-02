import { describe, expect, it } from 'bun:test'
import { freshSave } from './fresh-save'

describe('freshSave', () => {
  it("is the original's fresh() for Basement Bootcamp, key for key and in order", () => {
    expect(JSON.stringify(freshSave({ startX: 62, regExtra: [] }))).toBe(
      '{"screen":"title","x":62,"done":{},"q":{},"met":{},"miss":{},"flag":{},"ask":{},"bonus":0,"hi":0,' +
        '"reg":{"wall":0,"plant":0,"star":0,"top":0,"label":0,"clock":0,"n":0},"name":"","snd":false,"cur":0}',
    )
  })
  it('adds the extra regulator fields a game names, after the shared ones', () => {
    expect(Object.keys(freshSave({ startX: 30, regExtra: ['sky', 'zero', 'vis'] }).reg)).toEqual([
      'wall',
      'plant',
      'star',
      'top',
      'label',
      'clock',
      'n',
      'sky',
      'zero',
      'vis',
    ])
  })
  it('makes new objects each time', () => {
    const config = { startX: 62, regExtra: [] }
    expect(freshSave(config).done).not.toBe(freshSave(config).done)
  })
})
