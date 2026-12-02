import { plantPropX } from '../../../arcade'
import type { Prop } from '../../../arcade'

// Ground Control's props and their lines, as the original's PROPS; Kevin the plant stands where the auditor last moved
// him. The test beside it holds them equal.
export const GROUND_PROPS: Prop[] = [
  {
    x: 165,
    y: 104,
    w: 9,
    h: 8,
    n: 'THE DUCK',
    l: [
      'Quack. The duck was promoted too. It reviews architecture now.',
      'The duck has a sub-duck. It delegates.',
      'It still approves everything. That is still the problem.',
    ],
  },
  {
    x: 193,
    y: 24,
    w: 14,
    h: 14,
    n: 'THE CLOCK',
    l: [
      'They fixed the clock when it came upstairs. Nobody trusts it now.',
      'It is correct. Everyone checks their phone anyway. That is the whole floor, really.',
      'Evidence: it ticks. Second opinion: your watch.',
    ],
  },
  {
    x: plantPropX,
    y: 108,
    w: 12,
    h: 24,
    n: 'KEVIN THE PLANT',
    l: [
      'Kevin got a window seat. He has never been so anxious.',
      'Real sunlight at last. Kevin misses the monitor glow.',
      'Kevin has not read any code either. Kevin is thriving.',
    ],
  },
  {
    x: 447,
    y: 96,
    w: 17,
    h: 36,
    n: 'THE COFFEE MACHINE',
    l: [
      'A real coffee machine. It has a touchscreen and seven opinions.',
      'It is "updating". It has been updating since Tuesday.',
      'You ask for a flat white. It asks for acceptance criteria.',
    ],
  },
  {
    x: 684,
    y: 120,
    w: 12,
    h: 12,
    n: 'THE BUCKET',
    l: [
      'They brought the bucket upstairs. There is no leak. The bucket has tenure.',
      'It is now listed as a "resilience measure".',
      'It is empty. It has never been more confident.',
    ],
  },
  {
    x: 813,
    y: 113,
    w: 9,
    h: 19,
    n: 'THE FIRE EXTINGUISHER',
    l: [
      'In case of merge. Upstairs it is behind glass, like the code.',
      'Break glass in case of emergency. Then write a test for the glass.',
    ],
  },
  {
    x: 20,
    y: 18,
    w: 140,
    h: 26,
    n: 'THE SIGN',
    l: [
      'Somebody wrote "and the vibes" underneath. Somebody else crossed it out.',
      'The system has tests. The vibes have a playlist.',
    ],
  },
  {
    x: 296,
    y: 16,
    w: 116,
    h: 35,
    n: 'THE SIGN',
    l: [
      'It keeps going up. That is either the goal or the problem.',
      'Tobias resets it every time he "just has a quick look".',
    ],
  },
  {
    x: 520,
    y: 18,
    w: 124,
    h: 26,
    n: 'THE SIGN',
    l: [
      'Screenshots count. Feelings do not.',
      'There is a QR code in the corner. It links to the test report for the sign.',
    ],
  },
  {
    x: 846,
    y: 18,
    w: 108,
    h: 26,
    n: 'THE SIGN',
    l: [
      'The lift only goes to the certificate. It is a very motivational lift.',
      'Somebody asked what is upstairs. Fenella said: evidence, hopefully.',
    ],
  },
  {
    x: 218,
    y: 56,
    w: 42,
    h: 34,
    n: 'THE WINDOW',
    l: [
      'Windows. Actual windows. You can see the weather you are missing.',
      'The sunset has looked like that all day. Nobody has raised a ticket.',
      'Somewhere down there is the basement. You do not miss the pipe.',
    ],
  },
  {
    x: 670,
    y: 56,
    w: 44,
    h: 34,
    n: 'THE WINDOW',
    l: [
      'A pigeon lands on the sill. It looks at the evidence wall. It nods.',
      'You can see the car park. Somebody has parked across two spaces. No gate stopped them.',
    ],
  },
]
