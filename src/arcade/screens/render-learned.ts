import { makeElement } from '../dom'
import type { Game } from '../game'
import type { Station } from '../stations'
import { ETIQUETTE } from '../talk'

// What a cleared station teaches, as the originals' result screen: the lesson, the AI etiquette point if it has one,
// and its Claude Code tips if any.
export const renderLearned = ({ doc }: Game, body: HTMLElement, station: Station): void => {
  const learned = makeElement(doc, 'div', 'learned')
  const lesson = makeElement(doc, 'p')
  lesson.appendChild(makeElement(doc, 'strong', '', 'Learned: '))
  lesson.appendChild(doc.createTextNode(station.lesson ?? ''))
  learned.appendChild(lesson)
  const [point, meaning] = station.et == null ? [] : (ETIQUETTE[station.et] ?? [])
  if (point != null) {
    const etiquette = makeElement(doc, 'p')
    etiquette.appendChild(makeElement(doc, 'strong', '', `AI etiquette, ${point.toLowerCase()}: `))
    etiquette.appendChild(doc.createTextNode(meaning ?? ''))
    learned.appendChild(etiquette)
  }
  body.appendChild(learned)
  if (!station.tips) return
  const tips = makeElement(doc, 'div', 'tips')
  tips.appendChild(makeElement(doc, 'div', 'eyebrow', 'Try it in Claude Code'))
  station.tips.forEach(([syntax, what]) => {
    const tip = makeElement(doc, 'p')
    tip.appendChild(makeElement(doc, 'code', '', syntax))
    tip.appendChild(doc.createTextNode(` ${what}`))
    tips.appendChild(tip)
  })
  body.appendChild(tips)
}
