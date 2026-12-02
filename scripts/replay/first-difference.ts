import type { Played } from '../../fixtures/replay'
import { flattenStep } from './flatten-step'

// Where a played journey first parts from its golden, as "step <n> "<label>": <part>", or undefined when it matches.
export const firstDifference = (golden: Played, played: Played): string | undefined => {
  if (golden.steps.length !== played.steps.length)
    return `steps: ${golden.steps.length} recorded, ${played.steps.length} played`
  for (const [n, step] of golden.steps.entries()) {
    const want = flattenStep(step)
    const got = flattenStep(played.steps[n] ?? step)
    const part = [...new Set([...Object.keys(want), ...Object.keys(got)])].find(
      name => JSON.stringify(want[name]) !== JSON.stringify(got[name]),
    )
    if (part) return `step ${n} "${step.label}": ${part}`
  }
  return undefined
}
