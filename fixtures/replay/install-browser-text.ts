// Makes an element's textContent take any value as a browser does: converted to text, so 0 is written as "0", and null
// as nothing. happy-dom writes text only when the value is truthy, so a score of 0 set as a number came out empty.
export const installBrowserText = (win: any): void => {
  const original = Object.getOwnPropertyDescriptor(win.Element.prototype, 'textContent')
  Object.defineProperty(win.Element.prototype, 'textContent', {
    configurable: true,
    get(this: Element) {
      return original?.get?.call(this)
    },
    set(this: Element, value: unknown) {
      original?.set?.call(this, value === null ? '' : String(value))
    },
  })
}
