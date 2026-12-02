import { saveRepair } from './save-repair'
import { textChanges } from './text-changes'

// Every change the port makes to an original on purpose, by page, as [the original's text, the port's]: the reworded
// completion texts, then the save repair. The recorder and the oracle apply them as an original loads.
export const deliberateChanges: Record<string, [string, string][]> = {
  'basement-bootcamp.html': [...(textChanges['basement-bootcamp.html'] ?? []), saveRepair['basement-bootcamp.html']!],
  'ground-control.html': [...(textChanges['ground-control.html'] ?? []), saveRepair['ground-control.html']!],
}
