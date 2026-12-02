import type { GameConfig } from '../../../arcade'
import { drawGroundCrew, drawGroundLight, drawGroundScenery, GROUND_DRAWINGS } from '../art'
import { GROUND_AUDITOR_TAPPED, GROUND_PIP_LINES, GROUND_PROPS } from '../props'
import { GROUND_PIP_AFTER_AUDITOR, GROUND_REGULATOR_EVENTS } from '../regulator'
import { openLift, renderLift, renderStairs } from '../screens'
import { startGroundMusic } from '../sound'
import { nearTheStairs, tapsTheStairs, useTheStairs } from '../stairs'
import { GROUND_ASKS } from './asks'
import { groundColleagues } from './colleagues'
import { GROUND_FINE_PRINT } from './fine-print'
import { groundStations } from './stations'

// Ground Control, as the engine needs it, all copied from the original: its save and start, the screens a reload
// leaves, seven jobs, its stations and drawings, four colleagues, where Kevin stands, Pip's hello, its words, its
// scenery behind glass, the stairs as its special place, its auditor, music and props, the lift as its door and
// screens of its own, and Pip's crew. The title's note is reworded as in Basement Bootcamp (decision q15).
export const groundConfig: GameConfig = {
  key: 'ground-control-v1',
  startX: 30,
  regExtra: ['sky', 'zero', 'vis'],
  resetScreens: ['game', 'talk', 'intro', 'ask', 'admin', 'stairs', 'lift'],
  jobs: 7,
  stations: groundStations,
  drawings: GROUND_DRAWINGS,
  colleagues: groundColleagues,
  plants: [240, 478, 716, 846],
  hello: 'Welcome upstairs. I have a crew now. The code is behind glass, so you judge us by the evidence.',
  drawScenery: drawGroundScenery,
  hints: {
    special: 'THE STAIRS. Press USE to go down to the basement.',
    allGreen: 'All seven lights are green. The lift is open.',
    start: 'Tap the room or use the arrows. Start with Odile.',
    doorOpen: 'THE LIFT. Press USE: your certificate, or down to the basement.',
    doorLocked: 'THE LIFT. Press USE to go down to the basement. The certificate needs all seven lights green.',
  },
  nearSpecial: nearTheStairs,
  useSpecial: useTheStairs,
  tapsSpecial: tapsTheStairs,
  specialSpot: 14,
  regulatorEvents: GROUND_REGULATOR_EVENTS,
  pipAfterAuditor: GROUND_PIP_AFTER_AUDITOR,
  startMusic: startGroundMusic,
  props: GROUND_PROPS,
  pipLines: GROUND_PIP_LINES,
  auditorTapped: GROUND_AUDITOR_TAPPED,
  askAt: [2, 4, 6],
  roomTexts: {
    allGreen: 'Every light is green. The lift at the far end is open.',
    goToDoor: 'GO TO THE LIFT',
    intro:
      'Four colleagues, four levels. Talk to each one to unlock their jobs. Tap a name or a job here, or walk the room. The stairs at the left end go back down to the basement.',
  },
  escapeScreens: ['game', 'talk', 'cert', 'admin', 'stairs', 'lift'],
  introText: 'Meet the ground floor. Tap the screen or press any key to skip.',
  asks: GROUND_ASKS,
  reactions: [],
  page: 'ground-control',
  ranks: [
    [630, 'Ground Controller'],
    [490, 'Senior Hands-Off Engineer'],
    [0, 'Hands-Off Engineer'],
  ],
  cert: {
    title: 'GROUND CONTROL',
    heading: 'CERTIFICATE OF GROUND CONTROL',
    cleared: 'cleared all seven stations and may now ship software without reading every line.',
    back: 'Back to the floor',
    fine: GROUND_FINE_PRINT,
  },
  openDoor: openLift,
  drawLight: drawGroundLight,
  stationLamp: { cable: true, lit: 'rgba(255,90,90,0.3)', green: 'rgba(92,240,138,0.25)' },
  screens: { lift: renderLift, stairs: renderStairs },
  drawCrew: drawGroundCrew,
  roundTexts: {
    outHeading: 'TRUST LOST',
    outText: 'Three mistakes, and nobody trusts this build any more. Reset and try this one again.',
    retry: 'RESET AND RETRY',
    outBack: 'Back to the floor',
    resultBack: 'BACK TO THE FLOOR',
    lastJob: 'That was the last job. The lift is open.',
  },
  title: {
    heading: 'GROUND CONTROL',
    tagline: 'Ship software you have not read. Keep your nerve.',
    readme: [
      {
        text: 'You have been promoted out of the basement. Up here the code is behind glass: you never read it. Four colleagues, four levels, seven stations. Talk to each colleague to unlock their jobs, turn every light green, and the lift is yours.',
      },
      {
        text: 'The question for this floor: if you stop reading the code, where does your trust come from? Each station is one answer. Mistakes cost trust, and you get three per station.',
      },
      {
        text: 'New here? Start one floor down, in ',
        cls: 'note',
        link: { text: 'Basement Bootcamp', href: 'basement-bootcamp.html', after: '.' },
      },
      {
        text: 'Pip has a crew of sub-agents now. People will interrupt you, and the auditor still drops in. Tap things in the room: most of them talk back.',
      },
      {
        text: 'Your progress and your completion record stay in this browser and are not sent anywhere. The record (a random id, the completion date, score, rank and side quests, but not your name) is written when you reach the certificate.',
        cls: 'note',
      },
    ],
  },
}
