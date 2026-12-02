import { byId } from '../dom'
import type { Game } from '../game'
import { renderHud } from './render-hud'
import { renderTitle } from './render-title'

// The screens that cover the room, so the stage is drawn as a modal.
const covering = ['game', 'talk', 'ask', 'cert', 'admin', 'stairs', 'lift']

// The originals' render(), so far: the header, the cleared panel and title layer, the pad shown only in the room, the
// hint and subtitle cleared away from the room, the stage marked modal when covered, then the title screen. The other
// screens are ported in later steps.
export const renderScreen = (game: Game): void => {
  const { doc, save } = game
  renderHud(game)
  const over = byId(doc, 'over')
  byId(doc, 'panel').innerHTML = ''
  over.innerHTML = ''
  over.hidden = save.screen !== 'title'
  byId(doc, 'pad').hidden = save.screen !== 'room'
  if (save.screen !== 'room') byId(doc, 'hint').textContent = ''
  byId(doc, 'stage').className = `stage${covering.includes(save.screen) ? ' modal' : ''}`
  if (save.screen !== 'room') byId(doc, 'sub').textContent = ''
  if (save.screen === 'title') renderTitle(game)
}
