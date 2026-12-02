import { describe, expect, it } from 'bun:test'
import { testGame } from '../../../fixtures/games'
import { loadOriginal } from '../../../fixtures/oracle'
import { fitCanvas } from './fit-canvas'

describe('fitCanvas', () => {
  it.each([375, 800, 1400])("sizes the canvas to a scene %i pixels wide, as the original's fit does", width => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['fit'] })
    Object.defineProperty(original.run.win, 'innerHeight', { configurable: true, value: 700 })
    original.inside(
      `Object.defineProperty(document.getElementById('scene'), 'clientWidth', { configurable: true, value: ${width} })`,
    )
    original.exports.fit()
    const { game } = testGame()
    const canvas = { width: 640, height: 328, style: { width: '', height: '' } } as HTMLCanvasElement
    fitCanvas(game, canvas, { width, innerHeight: 700, dpr: 1 })
    expect([
      game.room.view.k,
      game.room.view.vw,
      canvas.width,
      canvas.height,
      canvas.style.width,
      canvas.style.height,
    ]).toEqual([
      original.inside('K'),
      original.inside('VW'),
      original.inside('cv.width'),
      original.inside('cv.height'),
      original.inside('cv.style.width'),
      original.inside('cv.style.height'),
    ])
  })
  it('leaves the canvas alone while the scene has no width', () => {
    const { game } = testGame()
    const canvas = { width: 640, height: 328, style: { width: '', height: '' } } as HTMLCanvasElement
    fitCanvas(game, canvas, { width: 0, innerHeight: 700, dpr: 1 })
    expect([game.room.view.vw, canvas.width]).toEqual([320, 640])
  })
})
