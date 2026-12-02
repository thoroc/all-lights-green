import { describe, expect, it } from 'bun:test'
import { completionsCsv } from './completions-csv'

describe('completionsCsv', () => {
  it("writes the list as the original's CSV: a header, one quoted row each, CRLF line ends", () => {
    const rows = [
      { id: 'a', name: 'Name not available', at: '2026-11-25T14:30:00.000Z', score: 640, rank: '=Rank', q: 10 },
      { id: 'b', name: 'Name not available', at: '', score: 0, rank: '', q: 0 },
    ]
    expect(completionsCsv(rows)).toBe(
      'Name,Completed,Score,Rank,Side quests\r\n' +
        '"Name not available","25-11-2026","640","\'=Rank","10"\r\n' +
        '"Name not available","","0","","0"\r\n',
    )
  })
})
