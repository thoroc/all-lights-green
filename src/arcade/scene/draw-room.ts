import { introStep, roomCamera } from '../camera'
import { endIntro } from '../flow'
import type { Game } from '../game'
import { drawPip, drawPipShadow, pipHeight } from '../pip'
import { countDone } from '../score'
import { drawAuditor } from './draw-auditor'
import { drawColleagues } from './draw-colleagues'
import { drawFlash } from './draw-flash'
import { drawIntroCaption } from './draw-intro-caption'
import { drawPlayer } from './draw-player'
import { drawStations } from './draw-stations'
import { prepareCanvas } from './prepare-canvas'

// One frame of the room at time ts, as the originals' draw: the canvas set up; the camera for the screen, walked along
// the colleagues during the intro (which ends here once past the last), shaken after a mistake; the game's scenery;
// the stations, colleagues and auditor; Pip's shadow, the game's crew if it has one, Pip; the
// player; the game's light from the ceiling; the intro's caption; the flash.
export const drawRoom = (game: Game, ts: number): void => {
  const { room, save, config } = game
  const { view } = room
  const all = countDone(config.stations, save.done) >= config.jobs
  prepareCanvas(view)
  view.cam = roomCamera(save.screen, save.x, view.vw, view.still, ts)
  let level = -1
  if (save.screen === 'intro') {
    const step = introStep(ts, room.intro0, room.icam, config.colleagues, view.vw)
    if (step.ended) endIntro(game)
    else {
      level = step.level
      room.icam = step.icam
      view.cam = Math.round(step.icam)
    }
  }
  if (room.shake > 0) {
    view.cam += room.shake % 2 ? 2 : -2
    room.shake--
  }
  config.drawScenery(game, ts)
  drawStations(view, config.stations, config.drawings, save, all, config.stationLamp)
  drawColleagues(view, config.colleagues, config.stations, save, level)
  if (room.reg) drawAuditor(view, room.reg, save.x, ts)
  room.ay0 = pipHeight(ts, view.still)
  drawPipShadow(view, room.ax)
  config.drawCrew?.(game, ts)
  drawPip(view, room.ax, room.ay0)
  drawPlayer(view, save.x, save.reg.top ?? 0, room.walking, room.dir, ts)
  config.drawLight(view)
  const shown = config.colleagues[level]
  if (shown) drawIntroCaption(view, level, shown)
  if (room.flash > 0) {
    drawFlash(view)
    room.flash--
  }
}
