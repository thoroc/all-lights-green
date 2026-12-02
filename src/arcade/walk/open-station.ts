import { recordCompletion } from '../completions'
import { byId } from '../dom'
import type { Game } from '../game'
import { saveGame } from '../save'
import { countDone } from '../score'
import { newRound } from '../round'
import { renderScreen } from '../screens'

// Opening a station, as the originals' openSt: the way out opens on the certificate once every job is done, and records
// the completion (and shuts otherwise); a station whose colleague has not been met says who to talk to; any other opens its mini-game with a fresh
// round, the player stopped at it, keys let go, saved, and scrolled into view. The certificate is ported later.
export const openStation = (game: Game, place: number): void => {
  const { save, room, config, doc } = game
  const station = config.stations[place]
  if (!station) return
  if (station.door) {
    if (countDone(config.stations, save.done) < config.jobs) return
    save.screen = 'cert'
    saveGame(game)
    renderScreen(game)
    recordCompletion(game)
    return
  }
  const level = station.lv ?? 0
  if (!save.met[level]) {
    byId(doc, 'hint').textContent = `Locked. Talk to ${config.colleagues[level]?.name} first.`
    return
  }
  save.screen = 'game'
  save.cur = place
  save.x = station.x
  game.round = newRound(game, station)
  room.keys = { l: 0, r: 0 }
  saveGame(game)
  renderScreen(game)
  byId(doc, 'stage').scrollIntoView({ block: 'nearest', behavior: room.view.still ? 'auto' : 'smooth' })
}
