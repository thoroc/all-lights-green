import { describe, expect, it } from 'bun:test'
import { playJourney } from './play-journey'

const page = `<!doctype html><html><body><div id="hint"></div><script>
  document.addEventListener('keydown', function (e) {
    if (e.key === 'n') Promise.resolve().then(function () { document.getElementById('hint').textContent = 'next'; });
    if (e.key === 'q') location.replace('index.html?locked=1');
  });
</script></body></html>`

describe('playJourney', () => {
  const base = { page: 'g.html', seed: 1, storage: {} }

  it('snapshots the loaded page, then each step once its promises settle', async () => {
    const played = await playJourney(page, { ...base, name: 'n', steps: [{ label: 'press', do: [{ key: 'n' }] }] })
    expect(played.steps.map(step => [step.label, step.shot.markup.hint])).toEqual([
      ['load', '<div id="hint"></div>'],
      ['press', '<div id="hint">next</div>'],
    ])
  })
  it('opens the page at its address under /all-lights-green/, with the query given', async () => {
    const played = await playJourney(page, { ...base, name: 'q', query: '?admin', steps: [] })
    expect(played.steps[0]?.shot.location).toBe('/all-lights-green/g.html?admin')
  })
  it('stops at the first change of address, since a real browser would leave the page', async () => {
    const played = await playJourney(page, {
      ...base,
      name: 'r',
      steps: [
        { label: 'leave', do: [{ key: 'q' }] },
        { label: 'after', do: [{ key: 'n' }] },
      ],
    })
    expect(played.steps.map(step => step.label)).toEqual(['load', 'leave'])
    expect(played.steps[1]?.shot.location).toBe('/all-lights-green/index.html?locked=1')
  })
})
