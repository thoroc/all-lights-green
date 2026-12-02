import { describe, expect, it } from 'bun:test'
import { recordingContext } from '../../../fixtures/fakes'
import { drawFinePrint } from './draw-fine-print'

describe('drawFinePrint', () => {
  it('wraps the small print in grey 10-pixel lines no wider than 1220, from y 880, 9 apart', () => {
    const log: string[] = []
    drawFinePrint(recordingContext(log, 'p', null), `${'word '.repeat(60)}end`)
    expect(log.slice(0, 2)).toEqual(['p.font=10px "VT323", "Courier New", monospace', 'p.fillStyle=#9a8f7a'])
    const lines = log.filter(line => line.startsWith('p.fillText('))
    expect(lines).toEqual([
      `p.fillText(${'word '.repeat(40).trim()},700,880)`,
      `p.fillText(${'word '.repeat(20).trim()} end,700,889)`,
    ])
  })
})
