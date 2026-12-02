import { byId } from '../dom'
import type { Game } from '../game'
import { countDone } from '../score'

// The hint line under the scene, and whether USE works, as the originals' hint: empty away from the room; at the special
// place; at a colleague (from 100); away from everything, the all-green line or, before the first colleague is met, how
// to start; at the way out, open or locked; at a station, its name and what it is about. USE works anywhere near
// something, except the way out while it is locked.
export const showHint = ({ doc, save, config, room }: Game): void => {
  const hint = byId(doc, 'hint')
  const use = byId(doc, 'use') as HTMLButtonElement
  const { near } = room
  const all = countDone(config.stations, save.done) >= config.jobs
  if (save.screen !== 'room') {
    hint.textContent = ''
    return
  }
  if (near === 200) {
    hint.textContent = config.hints.special
    use.disabled = false
    return
  }
  const colleague = config.colleagues[near - 100]
  const station = config.stations[near]
  if (colleague) hint.textContent = `${colleague.name.toUpperCase()}, ${colleague.role}. Press USE to talk.`
  else if (near < 0) hint.textContent = all ? config.hints.allGreen : save.met[0] ? '' : config.hints.start
  else if (station?.door) hint.textContent = all ? config.hints.doorOpen : config.hints.doorLocked
  else hint.textContent = `${station?.name.toUpperCase()}: ${station?.tag}. Press USE.`
  use.disabled = near < 0 || (near < 100 && Boolean(station?.door) && !all)
}
