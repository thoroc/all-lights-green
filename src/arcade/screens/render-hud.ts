import { byId, makeElement } from '../dom'
import type { Game } from '../game'
import { countDone, totalScore } from '../score'

// The header, as the first lines of the originals' render(): score, jobs done, three cups of coffee (the round's, or
// full between rounds) and the sound button.
export const renderHud = ({ doc, config, save, round }: Game): void => {
  const coffee = round ? round.coffee : 3
  byId(doc, 'hScore').textContent = String(totalScore(config.stations, save.done, save.bonus))
  byId(doc, 'hJobs').textContent = `${countDone(config.stations, save.done)}/${config.jobs}`
  byId(doc, 'hCof').textContent = `${coffee} of 3`
  const cups = byId(doc, 'cups')
  cups.innerHTML = ''
  for (let cup = 0; cup < 3; cup++) cups.appendChild(makeElement(doc, 'i', cup < coffee ? '' : 'off'))
  const sound = byId(doc, 'snd')
  sound.textContent = save.snd ? 'Sound on' : 'Sound off'
  sound.setAttribute('aria-pressed', save.snd ? 'true' : 'false')
}
