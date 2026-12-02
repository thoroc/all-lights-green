// A lead line character as [scale degree, octave], as Ground Control's deg: 1-7 the degrees, q-u an octave above,
// a-j an octave below; a hold, a rest or anything else is none.
export const leadDegree = (character: string): [number, number] | null => {
  const rows: [string, number][] = [
    ['1234567', 0],
    ['qwertyu', 1],
    ['asdfghj', -1],
  ]
  for (const [row, octave] of rows) if (row.includes(character) && character) return [row.indexOf(character), octave]
  return null
}
