// A value as one quoted CSV cell, as the originals' csvCell: a leading =, +, -, @, tab or carriage return gets a ' so a
// spreadsheet does not run it as a formula, and quotes inside are doubled.
export const csvCell = (value: unknown): string => {
  const text = String(value)
  const safe = /^[=+\-@\t\r]/.test(text) ? `'${text}` : text
  return `"${safe.replace(/"/g, '""')}"`
}
