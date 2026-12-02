import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../../fixtures/games'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { GROUND_PROPS } from './ground-props'

describe('GROUND_PROPS', () => {
  it("are the original's props, Kevin where the auditor put him", () => {
    const original = loadOriginal({ page: 'ground-control.html', names: ['PROPS'], storage: groundLock })
    original.inside('S.reg.plant = 2')
    const { game } = testGame({
      save: { screen: 'room', done: {}, q: {}, met: {}, reg: { plant: 2 } },
      config: { plants: [240, 478, 716, 846] },
    })
    const placed = (props: { x: unknown }[], at: (x: any) => number) => props.map(prop => ({ ...prop, x: at(prop.x) }))
    expect(placed(GROUND_PROPS, x => (typeof x === 'function' ? x(game) : x))).toEqual(
      JSON.parse(JSON.stringify(placed(original.exports.PROPS, x => (typeof x === 'function' ? x() : x)))),
    )
  })
})
