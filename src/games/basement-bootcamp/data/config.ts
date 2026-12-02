import type { GameConfig } from '../../../arcade'
import { basementStations } from './stations'

// Basement Bootcamp, as the engine needs it: the save key and start, the screens a reload leaves, the jobs to do, the
// stations, and the title screen's words, copied from the original.
export const basementConfig: GameConfig = {
  key: 'basement-bootcamp-v3',
  startX: 62,
  regExtra: [],
  resetScreens: ['game', 'talk', 'intro', 'ask', 'admin'],
  jobs: 10,
  stations: basementStations,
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
