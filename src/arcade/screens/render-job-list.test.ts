import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { renderJobList } from './render-job-list'

describe('renderJobList', () => {
  it('lists each level with its colleague, then its jobs, locked, to do or ranked', () => {
    const { game } = testGame({ save: { screen: 'room', x: 300, done: { prompt: 95 }, q: {}, met: { 0: 1 } } })
    const list = renderJobList(game)
    expect([...list.querySelectorAll('.host')].map(host => host.textContent)).toEqual([
      'LEVEL 1: Agnes, on call since forever',
      'LEVEL 2: Bartek, keeper of the spec (not yet)',
      'LEVEL 3: Priya, InfoSec (not yet)',
      'LEVEL 4: Mhairi, team lead (not yet)',
      'LEVEL 5: Callum, release manager (not yet)',
    ])
    const jobs = [...list.querySelectorAll('li:not(.hostrow) button')] as HTMLButtonElement[]
    expect(jobs.map(job => [job.className, job.disabled, job.querySelector('.st')?.textContent])).toEqual([
      ['done', false, 'RANK A · 95'],
      ['', false, 'TO DO'],
      ...Array.from({ length: 8 }, () => ['', true, 'LOCKED']),
    ])
  })
})
