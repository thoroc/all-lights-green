import { describe, expect, it } from 'bun:test'
import { readFileSync } from 'node:fs'
import { BASEMENT_STATIONS } from './basement'
import { GROUND_STATIONS } from './ground'

describe('the station lists match the original games', () => {
  const basement = readFileSync('fixtures/originals/basement-bootcamp.html', 'utf8')
  const ground = readFileSync('fixtures/originals/ground-control.html', 'utf8')

  it.each(BASEMENT_STATIONS)('Basement Bootcamp has $id', ({ id, name, lesson }) =>
    expect(basement).toContain(`id: '${id}', name: '${name}', tag: '${lesson}'`),
  )
  it.each(GROUND_STATIONS)('Ground Control has $id', ({ id, name, lesson }) =>
    expect(ground).toContain(`"id": "${id}", "name": "${name}", "tag": "${lesson}"`),
  )
  it('lists every station the games have', () => {
    expect(basement.match(/id: '[a-z]+', name: '[^']+', tag: '/g)).toHaveLength(BASEMENT_STATIONS.length)
    expect(ground.match(/"id": "[a-z]+", "name": "[^"]+", "tag": "/g)).toHaveLength(GROUND_STATIONS.length)
  })
})
