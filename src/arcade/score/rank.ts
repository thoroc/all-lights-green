// A station score's grade, as the originals' rank: A from 90, B from 60, C below.
export const rank = (score: number): string => (score >= 90 ? 'A' : score >= 60 ? 'B' : 'C')
