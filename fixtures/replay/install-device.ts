export type Device = { reducedMotion: boolean; sceneWidth: number }

// The screen the games ask about: whether reduced motion is on (the only media query they make), the width of the
// #scene element they size the canvas from, one device pixel per pixel, and a ResizeObserver that never fires.
export const installDevice = (win: any, { reducedMotion, sceneWidth }: Device): void => {
  win.matchMedia = (query: string) => ({
    matches: reducedMotion && query === '(prefers-reduced-motion: reduce)',
    media: query,
    addEventListener: () => undefined,
    addListener: () => undefined,
  })
  Object.defineProperty(win.HTMLElement.prototype, 'clientWidth', {
    configurable: true,
    get(this: HTMLElement) {
      return this.id === 'scene' ? sceneWidth : 0
    },
  })
  Object.defineProperty(win, 'devicePixelRatio', { configurable: true, value: 1 })
  win.ResizeObserver = function () {
    return { observe: () => undefined, disconnect: () => undefined }
  }
}
