import type { View } from '../canvas'
import type { Host } from '../host'
import { createRoom } from '../room'
import { loadSave } from '../save'
import type { StoragePort } from '../storage'
import type { Game, GameConfig } from './game'

export type GameSetup = { doc: Document; storage: StoragePort; host: Host; config: GameConfig; view: View }

// A game ready to render: its save loaded as the originals load it, no round in play, the room as it starts, and no sound yet.
export const createGame = ({ doc, storage, host, config, view }: GameSetup): Game => ({
  doc,
  storage,
  host,
  config,
  save: loadSave(storage, config),
  round: null,
  room: createRoom(view),
  sound: { context: null, step: 0 },
})
