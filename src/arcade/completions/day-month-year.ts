import { today } from './today'

// A stored ISO date as DD-MM-YYYY in local time, or nothing when it is not a date, as the originals' dmy.
export const dayMonthYear = (iso: string): string => {
  const ms = new Date(iso).getTime()
  return Number.isNaN(ms) ? '' : today(ms)
}
