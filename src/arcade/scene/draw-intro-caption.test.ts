import { describe, expect, it } from 'bun:test'
import { loadOriginal, originalSnippet } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { basementColleagues } from '../../games'
import { drawIntroCaption } from './draw-intro-caption'

describe('drawIntroCaption', () => {
  const original = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  const piece = originalSnippet('basement-bootcamp.html', 'if (ii >= 0) {', 'if (flash > 0)')
  it.each([0, 3])("captions the intro with level %i's colleague, as the original's draw does", ii => {
    original.inside('VW = 280')
    original.run.canvasLog.length = 0
    original.inside(`var ii = ${ii}; ${piece}`)
    const { view, log } = recordingView()
    view.vw = 280
    drawIntroCaption(view, ii, basementColleagues[ii] ?? basementColleagues[0]!)
    expect(log).toEqual(original.run.canvasLog)
  })
})
