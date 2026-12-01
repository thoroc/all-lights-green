import type { Progress } from './progress'

export const isComplete = (progress: Progress): boolean => progress.done.length >= progress.of
