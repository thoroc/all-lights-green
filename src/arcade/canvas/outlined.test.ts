import { describe, expect, it } from 'bun:test'
import { loadOriginal } from '../../../fixtures/oracle'
import { recordingView } from '../../../fixtures/views'
import { outlined } from './outlined'
import { rect } from './rect'

describe('outlined', () => {
  it("paints on the scratch canvas and stamps it outlined, as the original's ol does", () => {
    const original = loadOriginal({ page: 'basement-bootcamp.html', names: ['ol', 'R'] })
    original.inside('cam = 20')
    original.run.canvasLog.length = 0
    original.exports.ol(61, 104, 10, 9, () => original.exports.R(62, 108, 5, 4, '#ffd447'))
    original.exports.R(1, 1, 1, 1, '#000')
    const { view, log } = recordingView()
    view.cam = 20
    outlined(view, 61, 104, 10, 9, () => rect(view, 62, 108, 5, 4, '#ffd447'))
    rect(view, 1, 1, 1, 1, '#000')
    expect(log).toEqual(original.run.canvasLog)
    expect({ cam: view.cam, yo: view.yo, target: view.target }).toEqual({ cam: 20, yo: 0, target: view.main })
  })
  it('draws nothing for an object off either side of the screen', () => {
    const { view, log } = recordingView()
    outlined(view, 330, 104, 10, 9, () => rect(view, 331, 108, 5, 4, '#fff'))
    outlined(view, -20, 104, 10, 9, () => rect(view, -19, 108, 5, 4, '#fff'))
    expect(log).toEqual([])
  })
})
