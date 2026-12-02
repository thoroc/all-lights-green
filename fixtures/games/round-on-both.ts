import { newRound, renderScreen } from '../../src/arcade'
import type { Game, Round } from '../../src/arcade'
import { loadOriginal } from '../oracle'
import { testGame } from './test-game'

export type RoundSetup = { place: number; round?: Partial<Round>; save?: object; still?: boolean }
export type RoundOnBoth = {
  game: Game
  inside: (code: string) => unknown
  port: () => string[]
  original: () => string[]
}

// One Basement Bootcamp round, the same in the port and in the original: the game screen at a station, every colleague
// met, a fresh round with the changes given (the original's G holding the shuffled cards or the steps' order as its
// deck), and reduced motion or not. port and original render the screen and return the panel and the stage's class.
export const roundOnBoth = ({ place, round = {}, save = {}, still = false }: RoundSetup): RoundOnBoth => {
  const full = {
    screen: 'game',
    x: 85,
    done: {},
    q: {},
    met: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 },
    miss: {},
    flag: {},
    ask: {},
    bonus: 0,
    hi: 1,
    snd: false,
    cur: place,
    ...save,
  }
  const { game } = testGame({ save: full, still })
  Object.assign(game.save, full)
  const station = game.config.stations[place]
  if (!station) throw new Error(`Basement Bootcamp has no station ${place}`)
  game.round = { ...newRound(game, station), ...round }
  const { cards, order, ...rest } = game.round
  const deck = station.kind === 'sort' ? cards : station.kind === 'order' ? order : null
  const { inside } = loadOriginal({ page: 'basement-bootcamp.html', names: [] })
  inside(`S = ${JSON.stringify(full)}; G = ${JSON.stringify({ ...rest, deck })}; still = ${still}`)
  const read = "[document.getElementById('panel').innerHTML, document.getElementById('stage').className]"
  return {
    game,
    inside,
    port: () => {
      renderScreen(game)
      return [document.getElementById('panel')?.innerHTML ?? '', document.getElementById('stage')?.className ?? '']
    },
    original: () => JSON.parse(JSON.stringify(inside(`render(); ${read}`))) as string[],
  }
}
