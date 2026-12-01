import type { Scheduler } from './scheduler'

// For a new visitor: the lights turn green one by one, hold for a moment, then reset. Returns the stop function.
export const startDemo = (cells: HTMLElement[], schedule: Scheduler): (() => void) => {
  let step = 0
  return schedule(() => {
    cells[step]?.classList.add('on')
    step += 1
    if (step > cells.length + 4) {
      cells.forEach(cell => cell.classList.remove('on'))
      step = 0
    }
  }, 260)
}
