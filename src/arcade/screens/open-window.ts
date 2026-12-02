import { byId, makeElement } from '../dom'

// A window in the panel, as the originals' win_(title, onClose): a title bar, a close button when it can close, and
// the body the caller fills, which it returns.
export const openWindow = (doc: Document, title: string, onClose?: () => void): HTMLElement => {
  const win = makeElement(doc, 'div', 'win')
  const bar = makeElement(doc, 'div', 'bar')
  bar.appendChild(makeElement(doc, 'span', '', title))
  if (onClose) {
    const close = makeElement(doc, 'button', '', '[x]')
    close.setAttribute('type', 'button')
    close.setAttribute('aria-label', 'Close')
    close.addEventListener('click', onClose)
    bar.appendChild(close)
  }
  win.appendChild(bar)
  const body = makeElement(doc, 'div', 'body')
  win.appendChild(body)
  byId(doc, 'panel').appendChild(win)
  return body
}
