import { recordingAudio, recordingContext } from '../fakes'

export type MediaLogs = { canvasLog: string[]; audioLog: string[]; now: () => number }

// Canvas and sound, recorded: each canvas gets a recording context named c0, c1... in the order a context is asked
// for; a canvas exported as an image is a fixed PNG data URL; AudioContext records every node and call.
export const installMedia = (win: any, { canvasLog, audioLog, now }: MediaLogs): void => {
  let made = 0
  win.HTMLCanvasElement.prototype.getContext = function (this: HTMLCanvasElement) {
    return recordingContext(canvasLog, `c${made++}`, this)
  }
  win.HTMLCanvasElement.prototype.toDataURL = () => `data:image/png;base64,${btoa('FAKE')}`
  win.AudioContext = recordingAudio(audioLog, now)
  win.webkitAudioContext = win.AudioContext
}
