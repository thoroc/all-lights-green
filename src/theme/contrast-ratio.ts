import { relativeLuminance } from './relative-luminance'

// WCAG 2 contrast ratio between two #rrggbb colours, rounded to two decimals.
export const contrastRatio = (first: string, second: string): number => {
  const [light = 0, dark = 0] = [relativeLuminance(first), relativeLuminance(second)].toSorted((a, b) => b - a)
  return Math.round(((light + 0.05) / (dark + 0.05)) * 100) / 100
}
