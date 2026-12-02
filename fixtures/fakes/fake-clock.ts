type Timer = { at: number; every: number; id: number; run: () => void }

export type FakeClock = {
  now: () => number
  setTimeout: (run: () => void, ms?: number) => number
  setInterval: (run: () => void, ms?: number) => number
  clear: (id: number) => void
  requestFrame: (run: (ts: number) => void) => number
  advance: (ms: number) => void
}

// Time that moves only when advanced. Timers run when due, in the order they were set; animation frames run on every
// frameMs tick, each requested frame once. When a timer and a frame are due together, the timer runs first, then the
// frame.
export const fakeClock = (frameMs = 16): FakeClock => {
  let time = 0
  let nextFrame = frameMs
  let lastId = 0
  let timers: Timer[] = []
  let frames: ((ts: number) => void)[] = []
  const add = (run: () => void, after: number, every: number): number => {
    lastId += 1
    timers.push({ at: time + after, every, id: lastId, run })
    return lastId
  }
  const fire = (timer: Timer): void => {
    if (timer.every) timer.at += timer.every
    else timers = timers.filter(other => other !== timer)
    timer.run()
  }
  const tick = (): void => {
    nextFrame += frameMs
    const due = frames
    frames = []
    for (const run of due) run(time)
  }
  return {
    now: () => time,
    setTimeout: (run, ms = 0) => add(run, ms, 0),
    setInterval: (run, ms = 0) => add(run, Math.max(ms, 1), Math.max(ms, 1)),
    clear: id => {
      timers = timers.filter(timer => timer.id !== id)
    },
    requestFrame: run => frames.push(run),
    advance: ms => {
      const end = time + ms
      for (;;) {
        const timer = timers.toSorted((a, b) => a.at - b.at || a.id - b.id)[0]
        const at = Math.min(timer?.at ?? Infinity, nextFrame)
        if (at > end) break
        time = at
        if (timer?.at === at) fire(timer)
        else tick()
      }
      time = end
    },
  }
}
