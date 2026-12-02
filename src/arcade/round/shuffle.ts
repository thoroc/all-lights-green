// A list shuffled in place and returned, as the originals' shuffle: from the end, each item swapped with one at or
// before it, drawn at random.
export const shuffle = <T>(list: T[], random: () => number): T[] => {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    const item = list[i] as T
    list[i] = list[j] as T
    list[j] = item
  }
  return list
}
