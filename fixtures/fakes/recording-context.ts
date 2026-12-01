// A stand-in for a canvas 2D context, since happy-dom has none. It appends every call and every property set to log,
// as "tag.name(args)" or "tag.name=value", numbers rounded to three decimals so the log is the same on every machine.
// The few calls a game reads an answer from get a fixed one: text is 6 units wide per character.
export const recordingContext = (log: string[], tag: string, canvas: unknown): CanvasRenderingContext2D => {
  const record = (name: string, values: unknown[], form: (shown: string) => string): void => {
    const shown = values.map(value => {
      if (typeof value === 'number') return String(Math.round(value * 1000) / 1000)
      return typeof value === 'string' ? value : typeof value
    })
    log.push(`${tag}.${name}${form(shown.join(','))}`)
  }
  const call = (name: string, args: unknown[]): unknown => {
    record(name, args, shown => `(${shown})`)
    if (name === 'measureText') return { width: String(args[0]).length * 6 }
    if (name === 'getImageData') return { data: new Uint8ClampedArray(Number(args[2]) * Number(args[3]) * 4) }
    if (name.startsWith('create')) return { addColorStop: () => undefined }
    return undefined
  }
  const state: Record<string, unknown> = { canvas }
  const context = new Proxy(state, {
    get: (target, name: string) => (name in target ? target[name] : (...args: unknown[]) => call(name, args)),
    set: (target, name: string, value: unknown) => {
      record(name, [value], shown => `=${shown}`)
      target[name] = value
      return true
    },
  })
  return context as unknown as CanvasRenderingContext2D
}
