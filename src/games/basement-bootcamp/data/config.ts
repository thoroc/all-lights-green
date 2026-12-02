import { openWayOut, stationDrawings } from '../../../arcade'
import type { GameConfig } from '../../../arcade'
import { drawBasementLight, drawBasementScenery } from '../art'
import { nearTheCloud, useTheCloud } from '../cloud'
import { BASEMENT_AUDITOR_TAPPED, BASEMENT_PIP_LINES, BASEMENT_PROPS } from '../props'
import { BASEMENT_PIP_AFTER_AUDITOR, BASEMENT_REGULATOR_EVENTS } from '../regulator'
import { startBasementMusic } from '../sound'
import { BASEMENT_REACTIONS } from '../reactions'
import { BASEMENT_ASKS } from './asks'
import { basementColleagues } from './colleagues'
import { BASEMENT_FINE_PRINT } from './fine-print'
import { basementStations } from './stations'

// Basement Bootcamp, as the engine needs it: the save key and start, the screens a reload leaves, the jobs to do, the
// stations and their drawings, the colleagues, where Kevin stands, Pip's hello, the title screen's words, and the
// basement's own scenery, all copied from the original.
export const basementConfig: GameConfig = {
  key: 'basement-bootcamp-v3',
  startX: 62,
  regExtra: [],
  resetScreens: ['game', 'talk', 'intro', 'ask', 'admin'],
  jobs: 10,
  stations: basementStations,
  drawings: stationDrawings,
  colleagues: basementColleagues,
  plants: [293, 552, 742, 18],
  hello: 'I am Pip, your coding agent. Not a ghost. Tap anything in the room: most of it talks back.',
  drawScenery: drawBasementScenery,
  hints: {
    special: 'THE CLOUD. Press USE. Or do not.',
    allGreen: 'All ten lights are green. The door is open.',
    start: 'Tap the room or use the arrows. Start with Agnes.',
    doorOpen: 'THE WAY OUT. Press USE to collect your certificate.',
    doorLocked: 'THE WAY OUT. Locked until all ten lights are green.',
  },
  nearSpecial: nearTheCloud,
  useSpecial: useTheCloud,
  regulatorEvents: BASEMENT_REGULATOR_EVENTS,
  pipAfterAuditor: BASEMENT_PIP_AFTER_AUDITOR,
  startMusic: startBasementMusic,
  props: BASEMENT_PROPS,
  pipLines: BASEMENT_PIP_LINES,
  auditorTapped: BASEMENT_AUDITOR_TAPPED,
  askAt: [2, 5, 8],
  roomTexts: {
    allGreen: 'Every light is green. The door at the far end is open.',
    goToDoor: 'GO TO THE DOOR',
    intro:
      'Five colleagues, five levels. Talk to each one to unlock their jobs. Tap a name or a job here, or walk the room.',
  },
  escapeScreens: ['game', 'talk', 'cert', 'admin'],
  introText: 'Meet the basement. Tap the screen or press any key to skip.',
  asks: BASEMENT_ASKS,
  reactions: BASEMENT_REACTIONS,
  page: 'basement-bootcamp',
  ranks: [
    [900, 'Head of Basement'],
    [700, 'Senior Basement Engineer'],
    [0, 'Basement Engineer'],
  ],
  cert: {
    title: 'BASEMENT BOOTCAMP',
    heading: 'CERTIFICATE OF BASEMENT COMPETENCE',
    cleared: 'cleared all ten stations and may now be left alone with a coding agent.',
    back: 'Back to the basement',
    next: { text: 'NEXT FLOOR: GROUND CONTROL', href: 'ground-control.html' },
    fine: BASEMENT_FINE_PRINT,
  },
  openDoor: openWayOut,
  drawLight: drawBasementLight,
  stationLamp: { cable: false, lit: 'rgba(255,90,90,0.25)', green: 'rgba(92,240,138,0.2)' },
  roundTexts: {
    outHeading: 'OUT OF COFFEE',
    outText: 'Three mistakes. Nobody does good work without coffee. Put the kettle on and try this one again.',
    retry: 'PUT THE KETTLE ON',
    outBack: 'Back to the basement',
    resultBack: 'BACK TO THE BASEMENT',
    lastJob: 'That was the last job. The door is open.',
  },
  title: {
    heading: 'BASEMENT BOOTCAMP',
    tagline: 'Survive your first day with a coding agent.',
    readme: [
      {
        text: 'Welcome to the basement. Five colleagues, five levels, ten stations. Talk to each colleague to unlock their jobs, then beat each mini-game to turn its light green. All ten green opens the door, and the agent signs your certificate.',
      },
      {
        text: 'It is OK to use AI. Along the way you pick up Claude Code habits and four AI etiquette points: be transparent, be safe, be considerate, be accountable.',
      },
      {
        text: 'Mistakes cost a coffee. Three coffees per station. People upstairs will interrupt you, and now and then an auditor in a grey shirt drops in and changes something. Pip, the hovering monitor, is your coding agent. Tap things in the room: most of them talk back.',
      },
      {
        text: 'Your progress and your completion record stay in this browser and are not sent anywhere. The record (a random id, the completion date, score, rank and side quests, but not your name) is written when you reach the certificate.',
        cls: 'note',
      },
    ],
  },
}
