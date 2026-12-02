import { makeElement } from '../dom'
import type { Game } from '../game'
import { levelDone, rank } from '../score'
import type { Station } from '../stations'
import { renderLearned } from './render-learned'
import { renderQuest } from './render-quest'

// A station cleared, as the originals' result screen: the score and rank, the light now green, the level done (and who
// talks next, or the way out after the last), what was learned, the side quest, and the buttons back and to play again.
export const renderResult = (game: Game, body: HTMLElement, station: Station): void => {
  const { doc, round, save, config } = game
  const level = station.lv ?? 0
  body.appendChild(makeElement(doc, 'h2', '', 'STATION CLEAR'))
  const score = round?.won ?? 0
  body.appendChild(
    makeElement(
      doc,
      'p',
      '',
      `Score ${score} of 100. Rank ${rank(score)}. The light above ${station.name.toLowerCase()} is green.`,
    ),
  )
  if (levelDone(config.stations, save.done, level)) {
    const next = config.colleagues[level + 1]
    const line =
      next && level < config.colleagues.length - 1
        ? `That is level ${level + 1} done. ${next.name} will talk to you now.`
        : config.roundTexts.lastJob
    body.appendChild(makeElement(doc, 'p', '', line))
  }
  renderLearned(game, body, station)
  renderQuest(game, body, station)
  const back = makeElement(doc, 'button', 'go', config.roundTexts.resultBack)
  const again = makeElement(doc, 'button', 'btn', 'Play again')
  back.setAttribute('type', 'button')
  again.setAttribute('type', 'button')
  back.addEventListener('click', game.actions.back)
  again.addEventListener('click', game.actions.play.retry)
  const row = makeElement(doc, 'div', 'row')
  row.appendChild(back)
  row.appendChild(again)
  body.appendChild(row)
}
