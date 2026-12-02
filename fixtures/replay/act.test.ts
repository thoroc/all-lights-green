import { describe, expect, it } from 'bun:test'
import { act } from './act'
import { runPage } from './run-page'

const page = `<!doctype html><html><body><canvas id="cv" width="640" height="328"></canvas>
<button id="left">L</button><div id="panel"><button class="go">NO</button><button class="go">YES</button></div>
<input id="name"><script>
  var seen = [];
  function note(e) { seen.push(e.type + ':' + (e.key || e.target.id || e.target.textContent) + (e.clientX != null && e.type === 'pointerdown' ? '@' + e.clientX + ',' + e.clientY : '') + (e.target === document.body ? ':body' : '')); }
  ['keydown', 'keyup'].forEach(function (t) { document.addEventListener(t, note); });
  ['pointerdown', 'pointerup', 'click', 'touchstart', 'touchend', 'input', 'blur'].forEach(function (t) { document.addEventListener(t, note, true); });
  window.seen = seen;
</script></body></html>`

describe('act', () => {
  const setUp = () => runPage({ html: page, url: 'https://alg.test/g.html', seed: 1, storage: {} })

  it('presses and releases keys on the page body, as a player with nothing focused does', () => {
    const run = setUp()
    act(run, { key: 'ArrowRight' })
    act(run, { key: 'ArrowRight', up: true })
    expect(run.win.seen).toEqual(['keydown:ArrowRight:body', 'keyup:ArrowRight:body'])
  })
  it('clicks the element a selector finds, or the one whose text matches', () => {
    const run = setUp()
    act(run, { click: '#left' })
    act(run, { click: '#panel .go', text: 'YES' })
    expect(run.win.seen).toEqual(['click:left', 'click:YES'])
  })
  it('taps the canvas at a point: a pointer down, then a click', () => {
    const run = setUp()
    act(run, { tap: [100, 50] })
    expect(run.win.seen).toEqual(['pointerdown:cv@100,50', 'click:cv'])
  })
  it('touches and lets go of a pad button', () => {
    const run = setUp()
    act(run, { touch: '#left' })
    act(run, { touch: '#left', up: true })
    expect(run.win.seen).toEqual(['touchstart:left', 'touchend:left'])
  })
  it('presses and releases a key on an element, such as a focused pad button', () => {
    const run = setUp()
    act(run, { key: 'Enter', on: '#left' })
    act(run, { key: 'Enter', on: '#left', up: true })
    expect(run.win.seen).toEqual(['keydown:Enter', 'keyup:Enter'])
  })
  it('holds and lets go of a pad button with a pointer', () => {
    const run = setUp()
    act(run, { pointer: '#left' })
    act(run, { pointer: '#left', up: true })
    expect(run.win.seen).toEqual(['pointerdown:left@0,0', 'pointerup:left'])
  })
  it('takes the focus away from an element', () => {
    const run = setUp()
    act(run, { blur: '#left' })
    expect(run.win.seen).toEqual(['blur:left'])
  })
  it('types into a field', () => {
    const run = setUp()
    act(run, { type: 'Ada', into: '#name' })
    expect(run.win.document.getElementById('name').value).toBe('Ada')
    expect(run.win.seen).toEqual(['input:name'])
  })
  it('waits by advancing the clock', () => {
    const run = setUp()
    act(run, { wait: 250 })
    expect(run.clock.now()).toBe(250)
  })
  it('throws on an action it does not know, rather than treating it as a wait', () => {
    const run = setUp()
    expect(() => act(run, { jump: 1 } as never)).toThrow('jump')
  })
  it('fails loudly when nothing matches, so a journey cannot silently skip a step', () => {
    const run = setUp()
    expect(() => act(run, { click: '#missing' })).toThrow('#missing')
    expect(() => act(run, { click: '#panel .go', text: 'MAYBE' })).toThrow('MAYBE')
  })
})
