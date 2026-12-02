import { addLeadNote } from './add-lead-note'
import { leadDegree } from './lead-degree'
import type { AddEvent, CompiledTune, Tune, TuneEvent } from './tune'

// A tune compiled to its sounds by step, as Ground Control's compile: every bar twice through, each step's lead note
// and then the tune's style.
export const compileTune = (tune: Tune): CompiledTune => {
  const ev: TuneEvent[][] = []
  const bars = tune.prog.length
  const st = tune.step / 1000
  const add: AddEvent = (k, event) => void (ev[k] ??= []).push(event)
  for (let pass = 0; pass < 2; pass++)
    for (let bar = 0; bar < bars; bar++) {
      const chord = tune.prog[bar] ?? []
      const line = tune.lead[bar] ?? ''
      for (let i = 0; i < tune.spb; i++) {
        const k = (pass * bars + bar) * tune.spb + i
        const degree = leadDegree(line.charAt(i))
        if (degree) addLeadNote(add, { tune, line, i, k, pass, st, degree })
        tune.style(add, k, i, chord, pass, st, tune, bar)
      }
    }
  return { ev, n: 2 * bars * tune.spb }
}
