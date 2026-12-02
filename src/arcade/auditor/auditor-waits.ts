import type { Auditor } from '../room'

// The auditor standing where it spoke, then turning to leave after 4.5 seconds, as the originals' regTick.
export const auditorWaits = (auditor: Auditor, ts: number): void => {
  if (ts - auditor.t > 4500) auditor.st = 2
}
