import { makeElement } from '../dom'
import type { Game } from '../game'
import { ETIQUETTE } from '../talk'
import { openWindow } from './open-window'

// An interruption from upstairs, as the originals' ask screen: who asks and what, then the options. Once one is picked
// (by the game's answer action), the reason, the AI etiquette point it teaches, and the button back to work.
export const renderAsk = (game: Game): void => {
  const { doc, save, room, config } = game
  const ask = config.asks[save.cur]
  if (!ask) return
  const body = openWindow(doc, 'INCOMING.TXT')
  body.appendChild(makeElement(doc, 'div', 'eyebrow', 'Interruption from upstairs'))
  body.appendChild(makeElement(doc, 'h2', '', ask.who))
  body.appendChild(makeElement(doc, 'p', '', ask.q))
  if (room.askDone == null) {
    const options = makeElement(doc, 'div', 'pick lines')
    ask.opts.forEach((text, pick) => {
      const option = makeElement(doc, 'button', '', text)
      option.setAttribute('type', 'button')
      option.addEventListener('click', () => game.actions.answer(pick))
      options.appendChild(option)
    })
    body.appendChild(options)
    return
  }
  const right = room.askDone === 1
  body.appendChild(
    makeElement(doc, 'p', right ? '' : 'why', `${right ? 'Good call. 25 bonus points. ' : 'Not that. '}${ask.why}`),
  )
  const [point = '', meaning = ''] = ETIQUETTE[ask.et] ?? []
  const learned = makeElement(doc, 'div', 'learned')
  const line = makeElement(doc, 'p')
  line.appendChild(makeElement(doc, 'strong', '', `AI etiquette, ${point.toLowerCase()}: `))
  line.appendChild(doc.createTextNode(meaning))
  learned.appendChild(line)
  body.appendChild(learned)
  const back = makeElement(doc, 'button', 'go', 'BACK TO WORK')
  back.setAttribute('type', 'button')
  back.addEventListener('click', game.actions.backToWork)
  const row = makeElement(doc, 'div', 'row')
  row.appendChild(back)
  body.appendChild(row)
}
