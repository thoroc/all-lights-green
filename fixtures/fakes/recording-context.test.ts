import { describe, expect, it } from 'bun:test'
import { recordingContext } from './recording-context'

describe('recordingContext', () => {
  it('records each call with its arguments, numbers rounded to three decimals', () => {
    const log: string[] = []
    const g = recordingContext(log, 'c0', null)
    g.fillRect(1, 2.00049, 3, 4)
    g.fillText('hi', 0.1 + 0.2, 5)
    expect(log).toEqual(['c0.fillRect(1,2,3,4)', 'c0.fillText(hi,0.3,5)'])
  })
  it('records a property set and reads the value back', () => {
    const log: string[] = []
    const g = recordingContext(log, 'c1', null)
    g.fillStyle = '#ff0000'
    g.globalAlpha = 0.33333
    expect(log).toEqual(['c1.fillStyle=#ff0000', 'c1.globalAlpha=0.333'])
    expect(g.fillStyle).toBe('#ff0000')
  })
  it('names arguments that are neither numbers nor text by their type', () => {
    const log: string[] = []
    recordingContext(log, 'c0', null).drawImage({} as CanvasImageSource, 0, 0)
    expect(log).toEqual(['c0.drawImage(object,0,0)'])
  })
  it('measures text by its length, the same for the original and the port', () => {
    expect(recordingContext([], 'c0', null).measureText('abcd').width).toBe(24)
  })
  it('returns gradients that take colour stops', () => {
    const gradient = recordingContext([], 'c0', null).createLinearGradient(0, 0, 1, 1)
    expect(() => gradient.addColorStop(0, '#000')).not.toThrow()
  })
  it('returns pixel data of the requested size', () => {
    expect(recordingContext([], 'c0', null).getImageData(0, 0, 2, 3).data).toHaveLength(24)
  })
  it('knows its canvas without recording it', () => {
    const log: string[] = []
    const canvas = { width: 10 }
    expect(recordingContext(log, 'c0', canvas).canvas as unknown).toBe(canvas)
    expect(log).toEqual([])
  })
})
