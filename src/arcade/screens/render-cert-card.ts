import { rankName, today } from '../completions'
import { makeElement } from '../dom'
import type { Game } from '../game'
import { countQuests, totalScore } from '../score'
import { renderFinePrint } from './render-fine-print'

// The certificate itself, as the originals': the heading, the name (or YOUR NAME HERE), what was cleared, the rank, the
// score, side quests and date, the etiquette, Pip's signature and the small print. Gives back the name, which the name
// field keeps current.
export const renderCertCard = (game: Game, body: HTMLElement): HTMLElement => {
  const { doc, save, config, host } = game
  const total = totalScore(config.stations, save.done, save.bonus)
  const card = makeElement(doc, 'div')
  card.id = 'cert'
  card.appendChild(makeElement(doc, 'h2', '', config.cert.heading))
  card.appendChild(makeElement(doc, 'p', '', 'This certifies that'))
  const who = makeElement(doc, 'div', 'who', save.name || 'YOUR NAME HERE')
  card.appendChild(who)
  card.appendChild(makeElement(doc, 'p', '', config.cert.cleared))
  card.appendChild(makeElement(doc, 'p', '', rankName(config, total)))
  const scores = makeElement(doc, 'div', 'row')
  scores.style.justifyContent = 'center'
  scores.appendChild(makeElement(doc, 'span', '', `Score ${total}`))
  scores.appendChild(makeElement(doc, 'span', '', `Side quests ${countQuests(save.q)} / ${config.jobs}`))
  scores.appendChild(makeElement(doc, 'span', '', today(host.dateNow())))
  card.appendChild(scores)
  card.appendChild(makeElement(doc, 'p', 'et', 'Transparent, safe, considerate, accountable.'))
  card.appendChild(makeElement(doc, 'p', '', 'Signed, Pip (the agent)'))
  renderFinePrint(game, card)
  body.appendChild(card)
  return who
}
