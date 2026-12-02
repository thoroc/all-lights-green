import {
  browserHost,
  browserStorage,
  byId,
  createGame,
  createView,
  ensurePlayerId,
  prefersStill,
  renderScreen,
} from '../../arcade'
import { basementConfig } from './data'

const view = createView(document, byId(document, 'cv') as HTMLCanvasElement, prefersStill(window))
const game = createGame({
  doc: document,
  storage: browserStorage(window),
  host: browserHost(window),
  config: basementConfig,
  view,
})
renderScreen(game)
ensurePlayerId(game.storage, crypto)
