// A stand-in for AudioContext, used with new as the games do. Every call and every value set on the context or on a
// node it creates is appended to log ("n1.start(0.25)", "n1.frequency.value=440"); nodes are named n1, n2... in the
// order they are created. currentTime follows the given clock, in seconds.
export const recordingAudio = (log: string[], now: () => number): new () => AudioContext => {
  const names = new WeakMap<object, string>()
  let made = 0
  const show = (value: unknown): string => {
    if (typeof value === 'number') return String(Math.round(value * 1000) / 1000)
    if (typeof value === 'string') return value
    return names.get(value as object) ?? typeof value
  }
  const result = (name: string, args: unknown[]): unknown => {
    if (name.endsWith('.createBuffer')) return { getChannelData: () => new Float32Array(Number(args[1])) }
    if (name.includes('.create')) return node(`n${++made}`)
    return undefined
  }
  const node = (name: string, own: Record<string, unknown> = {}): Record<string, any> => {
    // The target only makes the node callable; any function will do, and show is one already covered by tests.
    const proxy = new Proxy(show, {
      get: (_target, key) => {
        // Not a thenable: awaiting a node must not hang.
        if (typeof key !== 'string' || key === 'then') return undefined
        return key in own ? own[key] : node(`${name}.${key}`)
      },
      set: (_target, key: string, value: unknown) => {
        log.push(`${name}.${key}=${show(value)}`)
        own[key] = value
        return true
      },
      apply: (_target, _self, args: unknown[]) => {
        log.push(`${name}(${args.map(show).join(',')})`)
        return result(name, args)
      },
    })
    names.set(proxy, name)
    return proxy as unknown as Record<string, any>
  }
  return function RecordingAudioContext() {
    const own: Record<string, unknown> = { state: 'suspended', sampleRate: 48000, destination: node('ac.destination') }
    own.resume = () => {
      own.state = 'running'
      return Promise.resolve()
    }
    Object.defineProperty(own, 'currentTime', { get: () => now() / 1000 })
    return node('ac', own)
  } as unknown as new () => AudioContext
}
