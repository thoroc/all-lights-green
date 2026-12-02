import type { Colleague } from '../../../arcade'

// Basement Bootcamp's five colleagues, as the original's NPC list without their reactions (ported with their talk); the test beside it holds them equal.
export const basementColleagues: Colleague[] = [
  {
    x: 40,
    name: 'Agnes',
    role: 'on call since forever',
    pal: ['#30265e', '#5cc070', '#3f8f52', '#e8c39e', '#c9c4d6'],
    acc: 0,
    wait: '',
    intro: [
      'New start? Good. I have been on call since before the cloud had a name.',
      'First thing you learn down here: when a machine starts talking nonsense, you do not argue with it. You clear it and start fresh. Works on agents. Works on printers. Does not work on management.',
      'Two jobs for you: the terminal and the kettle. The kettle matters more.',
    ],
    done: 'Both green. You may now use the good mugs. Bartek is next along, and he will want it in writing.',
    fail: 'I will put the kettle on. Again.',
    idle: [
      'In my day we cleared the session by pulling the plug. On the whole building.',
      'The kettle has better uptime than anything upstairs.',
      'The big consultancy invoice gets waved through every month. Our AI bill is smaller than their biscuit budget, and it gets a forensic audit.',
    ],
  },
  {
    x: 215,
    name: 'Bartek',
    role: 'keeper of the spec',
    pal: ['#4f3528', '#ffd447', '#c9a020', '#e2b088', '#3a2418'],
    acc: 1,
    wait: 'I cannot talk to you yet. There is no spec for this conversation. Finish the jobs Agnes gave you and I will draft one.',
    intro: [
      'Stop. Before you say anything: do you have a spec?',
      'I once asked an agent for "a quick fix" without one. I got a new login page. In Comic Sans. In Portuguese.',
      'I laminate my specs. A laminated spec cannot be changed on a whim, which is the point. Whiteboard and laminator, please.',
    ],
    done: 'Beautiful. I have laminated your score. Priya from InfoSec is waiting. She has been watching you the whole time.',
    fail: 'This outcome was not in the spec.',
    idle: [
      'I have a spec for making tea. It is on version nine. Agnes ignores it.',
      'Acceptance criteria are just promises you can test.',
      'My specs live in the Fast Track to the Future space. The future, I am told, will still need acceptance criteria.',
    ],
  },
  {
    x: 400,
    name: 'Priya',
    role: 'InfoSec',
    pal: ['#0c0919', '#6a5fa0', '#4a3d85', '#b0794f', '#0c0919'],
    acc: 2,
    wait: 'I cannot verify you yet. Come back when the lights by Bartek are green. I will know.',
    intro: [
      'I am from InfoSec. I do not trust the network, the vending machine, or you. Nothing personal.',
      'Last week a README asked our agent for the Wi-Fi password. Politely. That is how they get you.',
      'Rack, printer, parcel. And see that socket marked THE CLOUD? Do not unplug the cloud.',
    ],
    done: 'Acceptable. I have downgraded you from threat to risk. Mhairi is next. Keep it brief with her.',
    fail: 'This has been logged.',
    idle: [
      'The vending machine asked for my location yesterday. I gave it the one Callum uses.',
      'If a parcel says "trust me", that is the one.',
    ],
  },
  {
    x: 660,
    name: 'Mhairi',
    role: 'team lead',
    pal: ['#30265e', '#62a0e6', '#3f6fb0', '#f0c9a8', '#c2501e'],
    acc: 3,
    wait: 'I would love to chat, but Priya has not cleared you, and I have 400 unread messages.',
    intro: [
      'I read 400 messages before lunch. 380 of them were written by a robot, and not one said so.',
      'If your message needs a table of contents, it is not a message. It is a cry for help.',
      'Label desk and phone. Short and honest. I am begging you.',
    ],
    done: 'Two lines and a label. I could weep. Callum has the button. Do not touch it until he says.',
    fail: 'Take a breath. Then fewer mistakes, please.',
    idle: [
      'Somebody sent me a nine-page summary of a two-line message. With headings.',
      'Assisted by AI. Three words. It is not hard.',
    ],
  },
  {
    x: 835,
    name: 'Callum',
    role: 'release manager',
    pal: ['#30265e', '#ff8a3b', '#c9621e', '#c99570', '#c99570'],
    acc: 4,
    wait: 'Nobody gets near the button until Mhairi says you can write a sentence.',
    intro: [
      'This is the button. I have guarded it for nine years. It has been pressed in anger twice. We do not talk about the second time.',
      'The agent says the tests pass. The agent always says the tests pass.',
      'Read the diff. Then, and only then, the button.',
    ],
    done: 'Merged, and nothing is on fire. The door is open. Go home.',
    fail: 'Step away from the button.',
    idle: [
      'The second time involved a Friday and a migration. That is all I will say.',
      'Green is not the same as right. Write that on your hand.',
      'Every morning somebody asks me: is it live yet? I say: define live. Define yet.',
    ],
  },
]
