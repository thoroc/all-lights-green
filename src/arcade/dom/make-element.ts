// An element with an optional class and text, as the originals' el(tag, cls, text): an empty class is left out, and
// text is set unless it is missing (null or undefined), so empty text and zero are kept.
export const makeElement = (doc: Document, tag: string, cls?: string, text?: string | number | null): HTMLElement => {
  const element = doc.createElement(tag)
  if (cls) element.className = cls
  if (text != null) element.textContent = String(text)
  return element
}
