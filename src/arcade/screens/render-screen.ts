import { byId } from '../dom'
import type { Game } from '../game'
import { renderHud } from './render-hud'
import { renderIntro } from './render-intro'
import { renderRoom } from './render-room'
import { renderTitle } from './render-title'
import { showHint } from './show-hint'

// The screens that cover the room, so the stage is drawn as a modal.
const covering = ['game', 'talk', 'ask', 'cert', 'admin', 'stairs', 'lift']

// The originals' render(), so far: the header, the cleared panel and title layer, the pad shown only in the room, the
// hint line, the subtitle cleared away from the room, the stage marked modal when covered, then the title, the room's jobs, or the
// intro's window.
// The other screens are ported in later steps.
export const renderScreen = (game: Game): void => {
  const { doc, save } = game
  renderHud(game)
  const over = byId(doc, 'over')
  byId(doc, 'panel').innerHTML = ''
  over.innerHTML = ''
  over.hidden = save.screen !== 'title'
  byId(doc, 'pad').hidden = save.screen !== 'room'
  showHint(game)
  byId(doc, 'stage').className = `stage${covering.includes(save.screen) ? ' modal' : ''}`
  if (save.screen !== 'room') byId(doc, 'sub').textContent = ''
  if (save.screen === 'title') renderTitle(game)
  else if (save.screen === 'room') renderRoom(game)
  else if (save.screen === 'intro') renderIntro(game)
}
