import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { loadOriginal } from '../../../../fixtures/oracle'
import { BASEMENT_PROPS } from './basement-props'

describe('BASEMENT_PROPS', () => {
  it("are the original's props, Kevin where the auditor put him", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['PROPS'] })
    original.inside('S.reg.plant = 2')
    const { game } = testGame({ save: { screen: 'room', done: {}, q: {}, met: {}, reg: { plant: 2 } } })
    const placed = (props: { x: unknown }[], at: (x: any) => number) => props.map(prop => ({ ...prop, x: at(prop.x) }))
    expect(placed(BASEMENT_PROPS, x => (typeof x === 'function' ? x(game) : x))).toEqual(
      JSON.parse(JSON.stringify(placed(original.exports.PROPS, x => (typeof x === 'function' ? x() : x)))),
    )
  })
})
