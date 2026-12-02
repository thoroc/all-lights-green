import {
  browserHost,
  browserStorage,
  byId,
  createGame,
  createView,
  prefersStill,
  setUpCompletions,
  wireGame,
} from '../../arcade'
import { groundConfig } from './data'

const view = createView(document, byId(document, 'cv') as HTMLCanvasElement, prefersStill(window))
const game = createGame({
  doc: document,
  storage: browserStorage(window),
  host: browserHost(window),
  config: groundConfig,
  view,
})
wireGame(game, window)
setUpCompletions(game, window, crypto)
