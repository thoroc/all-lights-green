import { describe, expect, it } from 'bun:test'
import { runPage } from './run-page'

const page = `<!doctype html><html><head><title>t</title></head><body><canvas id="cv"></canvas><script>
  var g = document.getElementById('cv').getContext('2d');
  setTimeout(function () { g.fillRect(Math.random(), 0, 1, 1); document.title = localStorage.getItem('k') + new Date().toISOString(); }, 10);
  if (window.claude) document.body.dataset.claude = 'yes';
</script></body></html>`

describe('runPage', () => {
  it('runs the page under the fakes, with storage seeded and time standing still until advanced', () => {
    const run = runPage({ html: page, url: 'https://alg.test/g.html', seed: 1, storage: { k: 'v' } })
    expect(run.win.document.title).toBe('t')
    run.clock.advance(10)
    expect(run.win.document.title).toBe('v2026-12-01T10:00:00.010Z')
    expect(run.canvasLog).toHaveLength(1)
    expect(run.win.document.body.dataset.claude).toBe('yes')
  })
  it('repeats exactly for the same seed', () => {
    const draw = () => {
      const run = runPage({ html: page, url: 'https://alg.test/g.html', seed: 3, storage: {} })
      run.clock.advance(10)
      return run.canvasLog
    }
    expect(draw()).toEqual(draw())
  })
  it('keeps the canvas calls of the latest frame only, and what is drawn after it', () => {
    const loop = `<!doctype html><html><body><canvas id="cv"></canvas><script>
      var g = document.getElementById('cv').getContext('2d');
      g.fillRect(0, 0, 1, 1);
      (function frame(ts) { g.fillRect(ts, 0, 1, 1); requestAnimationFrame(frame); })(0);
    </script></body></html>`
    const run = runPage({ html: loop, url: 'https://alg.test/g.html', seed: 1, storage: {} })
    run.clock.advance(48)
    run.win.document.getElementById('cv').getContext('2d').fillRect(9, 9, 1, 1)
    expect(run.canvasLog).toEqual(['c0.fillRect(48,0,1,1)', 'c1.fillRect(9,9,1,1)'])
  })
  it('writes a score of 0 set as a number, as a browser shows it', () => {
    const score = `<!doctype html><html><body><b id="s"></b><script>document.getElementById('s').textContent = 0;</script></body></html>`
    const run = runPage({ html: score, url: 'https://alg.test/g.html', seed: 1, storage: {} })
    expect(run.win.document.getElementById('s').outerHTML).toBe('<b id="s">0</b>')
  })
})
