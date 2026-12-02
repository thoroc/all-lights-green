import { byId } from '../dom'
import type { Game } from '../game'
import { renderHud } from './render-hud'
import { renderGame } from './render-game'
import { renderIntro } from './render-intro'
import { renderAdmin } from './render-admin'
import { renderAsk } from './render-ask'
import { renderCert } from './render-cert'
import { renderRoom } from './render-room'
import { renderTalk } from './render-talk'
import { renderTitle } from './render-title'
import { showHint } from './show-hint'
import { stageClass } from './stage-class'

// The originals' render(), so far: the header, the cleared panel and title layer, the pad shown only in the room, the
// hint line, the subtitle cleared away from the room, the stage's class, then the title, the room's jobs, the intro's window, the
// talk screen, an interruption, a station's mini-game, the
// certificate, the completions list, or a screen of the game's own.
export const renderScreen = (game: Game): void => {
  const { doc, save, config } = game
  renderHud(game)
  const over = byId(doc, 'over')
  byId(doc, 'panel').innerHTML = ''
  over.innerHTML = ''
  over.hidden = save.screen !== 'title'
  byId(doc, 'pad').hidden = save.screen !== 'room'
  showHint(game)
  byId(doc, 'stage').className = stageClass(game)
  if (save.screen !== 'room') byId(doc, 'sub').textContent = ''
  if (save.screen === 'title') renderTitle(game)
  else if (save.screen === 'room') renderRoom(game)
  else if (save.screen === 'intro') renderIntro(game)
  else if (save.screen === 'talk') renderTalk(game)
  else if (save.screen === 'ask') renderAsk(game)
  else if (save.screen === 'game') renderGame(game)
  else if (save.screen === 'cert') renderCert(game)
  else if (save.screen === 'admin') renderAdmin(game)
  else config.screens?.[save.screen]?.(game)
}
