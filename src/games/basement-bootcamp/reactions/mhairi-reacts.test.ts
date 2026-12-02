import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { mhairiReacts } from './mhairi-reacts'

describe('mhairiReacts', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['NPC'] })
  const ids = ['prompt', 'clear', 'plan', 'spec', 'allow', 'data', 'trap', 'label', 'reply', 'merge']
  const cases = [0, 1, 2].flatMap(each =>
    [{}, { env: 1 }].map(flag => ({ miss: Object.fromEntries(ids.map(id => [id, each])), flag })),
  )
  it.each(cases)("reacts at the end as the original's colleague 3 does: %o", ({ miss, flag }) => {
    original.inside(`S.miss = ${JSON.stringify(miss)}; S.flag = ${JSON.stringify(flag)}`)
    expect(mhairiReacts({ miss, flag })).toBe(original.exports.NPC[3].react())
  })
})
