import { describe, expect, it } from 'bun:test'
import { runPage } from './run-page'
import { snapshot } from './snapshot'

const page = `<!doctype html><html><body><b id="hScore">10</b><div id="panel"><p>Hi</p></div><canvas id="cv"></canvas><script>
  localStorage.setItem('b', '2'); localStorage.setItem('a', '1');
  document.getElementById('cv').getContext('2d').fillRect(0, 0, 1, 1);
  new AudioContext().createGain();
</script></body></html>`

describe('snapshot', () => {
  it('records the game markup, sorted storage, the address, the canvas, the sound and the downloads', () => {
    const run = runPage({ html: page, url: 'https://alg.test/g.html?x=1', seed: 1, storage: {} })
    run.downloads.push('f.csv a')
    const shot = snapshot(run)
    expect(shot.markup.hScore).toBe('<b id="hScore">10</b>')
    expect(shot.markup.panel).toBe('<div id="panel"><p>Hi</p></div>')
    expect(shot.markup.hint).toBe('')
    expect(Object.keys(shot.storage)).toEqual(['a', 'b'])
    expect(shot.location).toBe('/g.html?x=1')
    expect(shot.canvas.calls).toBe(1)
    expect(shot.canvas.hash).toMatch(/^[0-9a-f]{16}$/)
    expect(shot.sound).toEqual(['ac.createGain()'])
    expect(shot.downloads).toEqual(['f.csv a'])
  })
  it('starts each snapshot afresh: calls since the last one only', () => {
    const run = runPage({ html: page, url: 'https://alg.test/g.html', seed: 1, storage: {} })
    snapshot(run)
    const next = snapshot(run)
    expect([next.canvas.calls, next.sound, next.downloads]).toEqual([0, [], []])
  })
})
