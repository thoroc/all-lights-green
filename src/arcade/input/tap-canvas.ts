import { endIntro } from '../flow'
import type { Game } from '../game'
import { ROOM_WIDTH } from '../room'
import { walkTo } from '../walk'
import { poke } from './poke'

// A tap on the room, as the originals' tapCanvas: during the intro, skip it; in the room, let what was tapped answer,
// or walk to the station (within 20) or colleague (within 12) tapped, or the game's special place, or else to the spot
// tapped, kept inside the room.
export const tapCanvas = (game: Game, tap: { clientX: number; clientY: number }): void => {
  const { save, room, config } = game
  if (save.screen === 'intro') {
    endIntro(game)
    return
  }
  if (save.screen !== 'room') return
  const { view } = room
  const box = view.main.canvas.getBoundingClientRect()
  const wx = view.cam + ((tap.clientX - box.left) / box.width) * view.vw
  if (poke(game, wx, ((tap.clientY - box.top) / box.height) * view.vh)) return
  let hit = -1
  config.stations.forEach((station, k) => {
    if (Math.abs(wx - station.x) < 20) hit = k
  })
  config.colleagues.forEach((colleague, k) => {
    if (Math.abs(wx - colleague.x) < 12) hit = 100 + k
  })
  if (hit < 0 && config.tapsSpecial?.(wx)) hit = 200
  if (hit >= 0) walkTo(game, hit)
  else {
    room.target = Math.max(12, Math.min(ROOM_WIDTH - 10, wx))
    room.auto = null
  }
}
