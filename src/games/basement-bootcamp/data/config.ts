import { stationDrawings } from '../../../arcade'
import type { GameConfig } from '../../../arcade'
import { drawBasementScenery } from '../art'
import { nearTheCloud, useTheCloud } from '../cloud'
import { BASEMENT_PIP_AFTER_AUDITOR, BASEMENT_REGULATOR_EVENTS } from '../regulator'
import { startBasementMusic } from '../sound'
import { basementColleagues } from './colleagues'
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
        text: 'Opened as a plain web page, nothing is recorded: progress stays in this browser. Only where the page is hosted with completion tracking are your name, completion date, score and rank saved for the training owners, and only when you reach the certificate.',
        cls: 'note',
      },
    ],
  },
}
