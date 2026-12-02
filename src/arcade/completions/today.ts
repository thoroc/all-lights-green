// The day of a time in milliseconds, as DD-MM-YYYY in local time, as the originals' today.
export const today = (ms: number): string => {
  const day = new Date(ms)
  return [day.getDate(), day.getMonth() + 1]
    .map(part => String(part).padStart(2, '0'))
    .concat(String(day.getFullYear()))
    .join('-')
}
