import { ROOM_WIDTH } from '../room'

// The camera while the player talks, as the originals' talkCam: the player 70 pixels in from the left, so whoever they
// talk to is in view; kept inside the room.
export const talkCamera = (x: number, vw: number): number => Math.max(0, Math.min(ROOM_WIDTH - vw, Math.round(x - 70)))
