import { openCertificate } from '../flow'
import type { Game } from '../game'
import { countDone } from '../score'

// The way out, as Basement Bootcamp's door: shut until every job is done, then the certificate.
export const openWayOut = (game: Game): void => {
  if (countDone(game.config.stations, game.save.done) >= game.config.jobs) openCertificate(game)
}
