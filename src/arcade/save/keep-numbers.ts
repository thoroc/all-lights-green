import { z } from 'zod'
import { storedSave } from './save'

// The entries of a stored map whose values are numbers, in order; nothing when the value is not a map.
export const keepNumbers = (value: unknown): Record<string, number> | undefined => {
  const map = storedSave.safeParse(value)
  if (!map.success) return undefined
  return Object.fromEntries(
    Object.entries(map.data).filter((entry): entry is [string, number] => z.number().safeParse(entry[1]).success),
  )
}
