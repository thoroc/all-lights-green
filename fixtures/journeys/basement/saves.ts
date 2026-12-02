// The saves Basement Bootcamp journeys start from, in the shape the original writes under basement-bootcamp-v3.
export const basement = 'basement-bootcamp-v3'
export const basementPage = 'basement-bootcamp.html'

// A player standing in the room, who has seen Pip's hello and met nobody yet.
export const basementSave = {
  screen: 'room',
  x: 62,
  done: {},
  q: {},
  met: {},
  miss: {},
  flag: {},
  ask: {},
  bonus: 0,
  hi: 1,
  reg: { wall: 0, plant: 0, star: 0, top: 0, label: 0, clock: 0, n: 0 },
  name: '',
  snd: false,
  cur: 0,
}

export const basementMetAll = { ...basementSave, met: { 0: 1, 1: 1, 2: 1, 3: 1, 4: 1 } }

export const basementAllDone = {
  ...basementMetAll,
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
  ask: { 0: 1, 1: 1, 2: 1 },
  bonus: 75,
}

// What the original wrote at the end of the certificate-head-of-basement journey (a player with every station done,
// every side quest ticked, a name typed and the completion recorded), copied from its storage on 02-12-2026.
export const basementWrittenByTheOriginal =
  '{"screen":"cert","x":940,"done":{"prompt":100,"clear":100,"plan":100,"spec":100,"allow":100,"data":100,"trap":100,"label":100,"reply":100,"merge":100},"q":{"prompt":1,"clear":1,"plan":1,"spec":1,"allow":1,"data":1,"trap":1,"label":1,"reply":1,"merge":1},"met":{"0":1,"1":1,"2":1,"3":1,"4":1},"miss":{},"flag":{},"ask":{"0":1,"1":1,"2":1},"bonus":75,"hi":1,"reg":{"wall":0,"plant":0,"star":0,"top":0,"label":0,"clock":0,"n":0},"name":"participant_001","snd":false,"cur":0,"rec":{"s":1075,"q":10}}'
