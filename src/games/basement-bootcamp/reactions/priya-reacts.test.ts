import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../../fixtures/oracle'
import { priyaReacts } from './priya-reacts'

describe('priyaReacts', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['NPC'] })
  const ids = ['prompt', 'clear', 'plan', 'spec', 'allow', 'data', 'trap', 'label', 'reply', 'merge']
  const cases = [0, 1, 2].flatMap(each =>
    [{}, { env: 1 }].map(flag => ({ miss: Object.fromEntries(ids.map(id => [id, each])), flag })),
  )
  it.each(cases)("reacts at the end as the original's colleague 2 does: %o", ({ miss, flag }) => {
    original.inside(`S.miss = ${JSON.stringify(miss)}; S.flag = ${JSON.stringify(flag)}`)
    expect(priyaReacts({ miss, flag })).toBe(original.exports.NPC[2].react())
  })
})
