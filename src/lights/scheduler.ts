// Runs tick every ms milliseconds and returns a function that stops it. setInterval in the page, a fake in tests.
export type Scheduler = (tick: () => void, ms: number) => () => void
