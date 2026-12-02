import { describe, expect, it } from 'bun:test'
import { loadOriginal } from './load-original'

describe('loadOriginal', () => {
  it('reads data the original keeps inside its script', () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['N', 'ST'] })
    expect(exports.N).toBe(10)
    expect(exports.ST.at(-1).name).toBe('The way out')
  })
  it('calls a pure function of the original', () => {
    const { exports } = loadOriginal({ page: 'basement-bootcamp.html', names: ['rank', 'csvCell'] })
    expect([exports.rank(95), exports.rank(60), exports.rank(10)]).toEqual(['A', 'B', 'C'])
    expect(exports.csvCell('=1+1')).toBe(`"'=1+1"`)
  })
  it('hands back the run, so the canvas calls of a drawing can be compared', () => {
    const { exports, run } = loadOriginal({ page: 'basement-bootcamp.html', names: ['R'] })
    run.canvasLog.length = 0
    exports.R(10, 20, 3, 4, '#fff')
    expect(run.canvasLog).toEqual(['c0.fillStyle=#fff', 'c0.fillRect(10,20,3,4)'])
  })
  it('opens Ground Control past its lock when the storage holds a finished basement', () => {
    const done = { prompt: 1, clear: 1, plan: 1, spec: 1, allow: 1, data: 1, trap: 1, label: 1, reply: 1, merge: 1 }
    const { exports, run } = loadOriginal({
      page: 'ground-control.html',
      names: ['N'],
      storage: { 'basement-bootcamp-v3': JSON.stringify({ done }) },
    })
    expect(exports.N).toBe(7)
    expect(run.win.location.search).toBe('')
  })
  it("reads and sets the original's inner state, so a piece can be compared in any state", () => {
    const { exports, run, inside } = loadOriginal({ page: 'basement-bootcamp.html', names: ['R'] })
    expect(inside('cam')).toBe(0)
    inside('cam = 50; tick = 3')
    expect(inside('tick')).toBe(3)
    run.canvasLog.length = 0
    exports.R(60, 20, 3, 4, '#fff')
    expect(run.canvasLog).toEqual(['c0.fillStyle=#fff', 'c0.fillRect(10,20,3,4)'])
  })
  it('throws, naming each name the original does not define', () => {
    expect(() => loadOriginal({ page: 'basement-bootcamp.html', names: ['N', 'nope', 'nor'] })).toThrow('nope, nor')
  })
})
