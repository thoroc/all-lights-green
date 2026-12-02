import type { View } from '../canvas'
import { COMPLETIONS_ADDRESS } from '../completions'
import { answerAsk, back, backToWork, start } from '../flow'
import { advanceCard, answerCard, beginSort, checkPicks, markQuest, retryRound, takeStep, togglePick } from '../play'
import type { Host } from '../host'
import { createRoom } from '../room'
import { loadSave } from '../save'
import type { StoragePort } from '../storage'
import { walkTo } from '../walk'
import type { Game, GameConfig } from './game'

export type GameSetup = { doc: Document; storage: StoragePort; host: Host; config: GameConfig; view: View }

// A game ready to render: its save loaded as the originals load it, no round in play, the room as it starts, no sound
// yet, and the actions its screens' buttons take.
export const createGame = ({ doc, storage, host, config, view }: GameSetup): Game => {
  const game: Game = {
    doc,
    storage,
    host,
    config,
    save: loadSave(storage, config),
    round: null,
    room: createRoom(view),
    sound: { context: null, step: 0, noise: null },
    completion: { player: null, admin: false, ready: false, state: '', address: COMPLETIONS_ADDRESS },
    actions: {
      start: () => start(game),
      back: () => back(game),
      walkTo: place => walkTo(game, place),
      answer: pick => answerAsk(game, pick),
      backToWork: () => backToWork(game),
      play: {
        toggle: item => togglePick(game, item),
        check: () => checkPicks(game),
        step: step => takeStep(game, step),
        begin: () => beginSort(game),
        choose: side => answerCard(game, side),
        next: () => advanceCard(game),
        retry: () => retryRound(game),
        quest: done => markQuest(game, done),
      },
    },
  }
  return game
}
