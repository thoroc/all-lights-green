import type { PageRun } from './run-page'

export type Action =
  | { key: string; on?: string; up?: boolean }
  | { click: string; text?: string }
  | { tap: [number, number] }
  | { touch: string; up?: boolean }
  | { pointer: string; up?: boolean }
  | { blur: string }
  | { type: string; into: string }
  | { wait: number }

// One thing a player does. Keys go to the page body, as when nothing has focus, or to the element named by `on`; a
// click finds its element by selector, and by text when several match; a tap is a pointer down then a click on the
// canvas, at canvas pixels; a touch or a pointer holds or releases a pad button; a blur takes the focus away; typing sets
// a field and fires input; waiting advances the clock. An element that cannot be found, or an action this does not
// know, throws, so a journey never skips a step without saying so.
export const act = (run: PageRun, action: Action): void => {
  const { win } = run
  const find = (selector: string, text?: string): any => {
    const found = [...win.document.querySelectorAll(selector)].find(
      (element: any) => text === undefined || element.textContent.includes(text),
    )
    if (!found) throw new Error(`nothing matches ${selector}${text === undefined ? '' : ` with "${text}"`}`)
    return found
  }
  const options = { bubbles: true, cancelable: true }
  const handlers: Record<string, (step: any) => void> = {
    wait: step => run.clock.advance(step.wait),
    key: step =>
      (step.on ? find(step.on) : win.document.body).dispatchEvent(
        new win.KeyboardEvent(step.up ? 'keyup' : 'keydown', { ...options, key: step.key }),
      ),
    click: step => find(step.click, step.text).click(),
    tap: step => {
      const [clientX, clientY] = step.tap
      const canvas = find('#cv')
      canvas.dispatchEvent(new win.PointerEvent('pointerdown', { ...options, clientX, clientY }))
      canvas.click()
    },
    touch: step => find(step.touch).dispatchEvent(new win.Event(step.up ? 'touchend' : 'touchstart', options)),
    pointer: step =>
      find(step.pointer).dispatchEvent(new win.PointerEvent(step.up ? 'pointerup' : 'pointerdown', options)),
    blur: step => find(step.blur).dispatchEvent(new win.Event('blur')),
    type: step => {
      const field = find(step.into)
      field.value = step.type
      field.dispatchEvent(new win.Event('input', options))
    },
  }
  const kind = Object.keys(handlers).find(name => name in action)
  if (!kind) throw new Error(`no such action: ${JSON.stringify(action)}`)
  handlers[kind]?.(action)
}
