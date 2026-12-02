import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { loadSave } from '../../src/arcade'
import { basementConfig, groundConfig } from '../../src/games'
import { loadOriginal } from '../oracle'
import { saveRepair } from './save-repair'

describe('saveRepair', () => {
  it.each(Object.keys(saveRepair))('replaces the load the original %s has, once', page => {
    const original = readFileSync(new URL(`../originals/${page}`, import.meta.url), 'utf8')
    const [from] = saveRepair[page]!
    expect(original.split(from).length).toBe(2)
  })

  const damaged = [
    '{"screen":"game","x":"far","done":{"prompt":90,"mcp":"x"},"q":5,"met":null,"snd":"loud","future":{"a":1}}',
    '{"screen":"room","q":{},"met":{}}',
    '{"screen":"nowhere","reg":{"n":3,"sky":"x"},"hi":7}',
    '{}',
    '[1]',
    '3',
  ]
  it.each([
    ['basement-bootcamp.html', basementConfig],
    ['ground-control.html', groundConfig],
  ] as const)('repairs a damaged save in the original %s as the port does', (page, config) => {
    for (const stored of damaged) {
      const storage = { [config.key]: stored }
      const original = loadOriginal({ page, names: [], storage: { 'basement-bootcamp-v3': '{}', ...storage } })
      const port = loadSave({ read: () => stored, write: () => undefined }, config)
      expect(JSON.stringify(original.inside('S'))).toBe(JSON.stringify(port))
    }
  })
})
