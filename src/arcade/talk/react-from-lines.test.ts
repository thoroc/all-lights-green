import { describe, expect, it } from 'bun:test'
import { groundLock } from '../../../fixtures/journeys'
import { loadOriginal } from '../../../fixtures/oracle'
import { groundColleagues } from '../../games'
import { reactFromLines } from './react-from-lines'

describe('reactFromLines', () => {
  it.each([0, 1, 2, 3])(
    "says a colleague's line on their stations' mistakes as the original's react: colleague %i",
    k => {
      const { inside } = loadOriginal({ page: 'ground-control.html', names: [], storage: groundLock })
      const colleague = groundColleagues[k]
      if (!colleague) throw new Error(`no colleague ${k}`)
      for (const each of [0, 1, 2]) {
        const miss = Object.fromEntries((colleague.rs ?? []).map(id => [id, each]))
        expect(reactFromLines(colleague, { miss })).toBe(
          inside(`S.miss = ${JSON.stringify(miss)}; NPC[${k}].react()`) as string,
        )
      }
    },
  )
})
