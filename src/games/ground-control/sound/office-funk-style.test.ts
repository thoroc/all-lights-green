import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../../fixtures/journeys'
import { loadOriginal } from '../../../../fixtures/oracle'
import { OFFICE_FUNK } from './office-funk'
import { officeFunkStyle } from './office-funk-style'

describe('officeFunkStyle', () => {
  it.each([0, 3, 4, 6, 10, 14].flatMap(i => [0, 1].map(pass => ({ i, pass }))))(
    "adds the bass, drums and chord stabs for a step as the original's style: %o",
    ({ i, pass }) => {
      const { inside } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
      const want = inside(
        `var got = []; TUNES[0].style(function (k, x) { got.push([k, x]); }, 7, ${i}, [0, 3, 7], ${pass}, 0.125, TUNES[0]); got`,
      )
      const got: unknown[] = []
      officeFunkStyle((k, event) => void got.push([k, event]), 7, i, [0, 3, 7], pass, 0.125, OFFICE_FUNK)
      expect(JSON.parse(JSON.stringify(got))).toEqual(JSON.parse(JSON.stringify(want)))
    },
  )
})
