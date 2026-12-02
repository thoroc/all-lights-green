import { ROOM_WIDTH } from '../room'
import { talkCamera } from './talk-camera'

// Where the camera stands on each screen, as the originals' draw: centred on the player and kept inside the room; on
// the talk and interruption screens, framing the player and the speaker; on the title, panning slowly across the room
// (still at the left with reduced motion). The intro and the shake move it after this.
export const roomCamera = (screen: string, x: number, vw: number, still: boolean, ts: number): number => {
  if (screen === 'title') return still ? 0 : Math.round(((Math.sin(ts / 5000) + 1) / 2) * (ROOM_WIDTH - vw))
  if (screen === 'talk' || screen === 'ask') return talkCamera(x, vw)
  return Math.max(0, Math.min(ROOM_WIDTH - vw, Math.round(x - vw / 2)))
}
