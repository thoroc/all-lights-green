import { loadSave } from '../save'
import type { StoragePort } from '../storage'
import type { Game, GameConfig } from './game'

export type GameSetup = { doc: Document; storage: StoragePort; config: GameConfig }

// A game ready to render: its save loaded as the originals load it, and no round in play.
export const createGame = ({ doc, storage, config }: GameSetup): Game => ({
  doc,
  storage,
  config,
  save: loadSave(storage, config),
  round: null,
})
