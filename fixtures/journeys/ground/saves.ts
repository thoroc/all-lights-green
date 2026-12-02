// The saves Ground Control journeys start from, in the shape the original writes under ground-control-v1, and the
// basement save its lock reads before anything else runs.
export const ground = 'ground-control-v1'
export const groundPage = 'ground-control.html'
export const groundLockKey = 'basement-bootcamp-v3'

// The lock opens when every Basement Bootcamp station has a score: here they all do.
export const groundLock = {
  [groundLockKey]: JSON.stringify({
    done: {
      prompt: 100,
      clear: 100,
      plan: 100,
      spec: 100,
      allow: 100,
      data: 100,
      trap: 100,
      label: 100,
      reply: 100,
      merge: 100,
    },
  }),
}

// A player standing in the room, who has seen Pip's hello and met nobody yet.
export const groundSave = {
  screen: 'room',
  x: 30,
  done: {},
  q: {},
  met: {},
  miss: {},
  flag: {},
  ask: {},
  bonus: 0,
  hi: 1,
  reg: { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0, sky: 0, zero: 0, vis: 0 },
  name: '',
  snd: false,
  cur: 0,
}

export const groundMetAll = { ...groundSave, met: { 0: 1, 1: 1, 2: 1, 3: 1 } }

export const groundAllDone = {
  ...groundMetAll,
  done: { contract: 100, crew: 100, second: 100, gates: 100, evidence: 100, morning: 100, line: 100 },
  ask: { 0: 1, 1: 1, 2: 1 },
  bonus: 75,
}

// What the original wrote at the end of the certificate-ground-controller journey (every station done, every side
// quest ticked, a name typed and the completion recorded), copied from its storage on 02-12-2026.
export const groundWrittenByTheOriginal =
  '{"screen":"cert","x":900,"done":{"contract":100,"crew":100,"second":100,"gates":100,"evidence":100,"morning":100,"line":100},"q":{"contract":1,"crew":1,"second":1,"gates":1,"evidence":1,"morning":1,"line":1},"met":{"0":1,"1":1,"2":1,"3":1},"miss":{},"flag":{},"ask":{"0":1,"1":1,"2":1},"bonus":75,"hi":1,"reg":{"wall":0,"plant":0,"star":0,"top":0,"label":0,"clock":0,"n":0,"sky":0,"zero":0,"vis":0},"name":"participant_001","snd":false,"cur":0,"rec":{"s":775,"q":7}}'
