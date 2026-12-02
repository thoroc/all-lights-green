import type { Journey, Played } from '../../fixtures/replay'

// The journey's `shows` markers that appear in none of its steps: not in the markup, storage, address or downloads.
// The text is searched as the page holds it, so a marker never needs JSON escaping.
export const markersMissing = (journey: Journey, played: Played): string[] => {
  const seen = played.steps
    .flatMap(({ shot }) => [
      ...Object.values(shot.markup),
      ...Object.values(shot.storage),
      shot.location,
      ...shot.downloads,
    ])
    .join('\n')
  return (journey.shows ?? []).filter(marker => !seen.includes(marker))
}
