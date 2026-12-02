import { browserStorage, createGame, renderScreen } from '../../arcade'
import { basementConfig } from './data'

const game = createGame({ doc: document, storage: browserStorage(window), config: basementConfig })
renderScreen(game)
