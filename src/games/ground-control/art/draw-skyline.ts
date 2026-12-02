import { rect, ROOM_WIDTH } from '../../../arcade'
import type { View } from '../../../arcade'
import { parallaxRect } from './parallax-rect'

// The city through the glass, as Ground Control's draw: thin clouds drifting by, a far skyline and a near one with
// lit windows, each sliding at its own speed, and a bird crossing unless motion is reduced.
export const drawSkyline = (view: View, ts: number): void => {
  for (let i = 0; i < 6; i++)
    parallaxRect(
      view,
      0.15,
      40 + i * 120 + (view.still ? 0 : (ts / 400) % 120),
      26 + (i % 3) * 7,
      22 + (i % 2) * 10,
      2,
      'rgba(255,255,255,0.18)',
    )
  for (let i = 0; i < 34; i++) {
    const tall = 14 + ((i * 13) % 30)
    parallaxRect(view, 0.3, i * 22, 96 - tall, 14 + ((i * 7) % 9), tall, '#5a3a7a')
  }
  for (let i = 0; i < 30; i++) {
    const tall = 12 + ((i * 11) % 26)
    const nx = i * 30
    parallaxRect(view, 0.6, nx, 96 - tall, 20 + ((i * 5) % 8), tall, '#2a1f4f')
    for (let j = 0; j < 3; j++)
      if ((i + j) % 2)
        parallaxRect(
          view,
          0.6,
          nx + 3 + j * 6,
          98 - tall + ((j * 5 + i) % 8),
          2,
          2,
          (i + j + view.tick) % 9 ? '#f9c96b' : '#2a1f4f',
        )
  }
  if (view.still) return
  const bx = ((ts / 30) % (ROOM_WIDTH + 200)) - 60
  const flap = Math.floor(ts / 200) % 2
  rect(view, bx, 34, 3, 1, '#17122b')
  rect(view, bx - 2, 33 - flap, 2, 1, '#17122b')
  rect(view, bx + 3, 33 - flap, 2, 1, '#17122b')
}
