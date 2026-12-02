import { makeElement, openWindow } from '../../../arcade'
import type { Game } from '../../../arcade'

// The stairs, as Ground Control's: down to Basement Bootcamp in a new tab, or stay on this floor.
export const renderStairs = (game: Game): void => {
  const { doc } = game
  const body = openWindow(doc, 'STAIRS.TXT', game.actions.back)
  body.appendChild(makeElement(doc, 'h2', '', 'Down to the basement'))
  body.appendChild(
    makeElement(
      doc,
      'p',
      '',
      'The stairs lead down to Basement Bootcamp: the basics of working with a coding agent, the pipe, the bucket and the old kettle. Your progress up here is kept.',
    ),
  )
  const down = makeElement(doc, 'a', 'go', 'GO DOWN TO THE BASEMENT') as HTMLAnchorElement
  const stay = makeElement(doc, 'button', 'btn', 'Stay on this floor')
  const row = makeElement(doc, 'div', 'row')
  down.href = 'basement-bootcamp.html'
  down.target = '_blank'
  down.rel = 'noopener'
  stay.setAttribute('type', 'button')
  stay.addEventListener('click', game.actions.back)
  row.append(down, stay)
  body.appendChild(row)
}
