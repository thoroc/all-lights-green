import { el } from '../dom'
import { isComplete, type Progress } from '../progress'

export const renderStat = (stat: HTMLElement, progress: Progress, doneText: string): void => {
  if (!progress.started) {
    stat.replaceChildren('Not started yet.')
    return
  }
  stat.replaceChildren(
    'Lights green: ',
    el('b', 'font-normal text-ink', `${progress.done.length} of ${progress.of}`),
    ` · score ${progress.score}`,
    ...(isComplete(progress) ? [el('span', 'text-good', ` · ${doneText}`)] : []),
  )
}
