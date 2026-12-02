import { describe, expect, it } from 'bun:test'
import { recordingContext } from '../../../fixtures/fakes'
import { loadOriginal } from '../../../fixtures/oracle'
import { drawPipBadge } from './draw-pip-badge'

describe('drawPipBadge', () => {
  it("draws Pip on the certificate's small canvas with the same calls as the original", () => {
    const { inside, run } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
    const done = 'prompt clear plan spec allow data trap label reply merge'.split(' ').map(id => `${id}: 100`)
    inside(`S = { screen: 'cert', x: 940, done: { ${done.join(', ')} }, q: {}, met: {}, name: '' }`)
    run.canvasLog.length = 0
    inside('render()')
    const tag = run.canvasLog.at(-1)?.split('.')[0] ?? ''
    const want = run.canvasLog.filter(line => line.startsWith(`${tag}.`)).map(line => line.slice(tag.length))
    const log: string[] = []
    drawPipBadge(recordingContext(log, 'pip', null))
    expect(log.map(line => line.slice('pip'.length))).toEqual(want)
    expect(want.length).toBeGreaterThan(10)
  })
})
