import { describe, expect, it } from 'bun:test'
import { auditorWaits } from './auditor-waits'

describe('auditorWaits', () => {
  it('turns to leave once it has stood for 4.5 seconds', () => {
    const auditor = { x: 326, home: 1, tx: 326, st: 1, t: 1000 }
    auditorWaits(auditor, 5500)
    expect(auditor.st).toBe(1)
    auditorWaits(auditor, 5501)
    expect(auditor.st).toBe(2)
  })
})
