export const el = (tag: string, className: string, text?: string): HTMLElement => {
  const made = document.createElement(tag)
  made.className = className
  if (text !== undefined) made.textContent = text
  return made
}
