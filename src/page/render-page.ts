import { renderBasement, renderGround, renderLift } from '../building'
import { CREW, renderCrew } from '../crew'
import { heroState, renderHero } from '../hero'
import { renderLessons } from '../lessons'
import { heroLights, startDemo, type Scheduler } from '../lights'
import { floorProgress } from '../progress'
import { BASEMENT_SAVE_KEY, GROUND_SAVE_KEY, readSave } from '../save'
import { BASEMENT_STATIONS, GROUND_STATIONS } from '../stations'
import { showLockedNotice } from './show-locked-notice'

export type PageContext = {
  root: Document
  storage: Storage
  search: string
  schedule: Scheduler
  reducedMotion: boolean
}

// Draws the whole landing page from the games' saves. Returns a function that stops the light demo, if it runs.
export const renderPage = ({ root, storage, search, schedule, reducedMotion }: PageContext): (() => void) => {
  const basement = floorProgress(readSave(storage, BASEMENT_SAVE_KEY), BASEMENT_STATIONS)
  const ground = floorProgress(readSave(storage, GROUND_SAVE_KEY), GROUND_STATIONS)
  renderHero(root, heroState(basement, ground))
  renderBasement(root, basement)
  renderGround(root, basement, ground)
  renderLift(root, basement)
  const lessons = [root.getElementById('learn-basement'), root.getElementById('learn-ground')]
  if (lessons[0]) renderLessons(lessons[0], BASEMENT_STATIONS, basement)
  if (lessons[1]) renderLessons(lessons[1], GROUND_STATIONS, ground)
  const crew = root.getElementById('crew-list')
  if (crew) renderCrew(crew, CREW)
  showLockedNotice(root, search)
  const box = root.getElementById('hero-lights')
  const cells = box ? heroLights(box, basement, ground) : []
  const newVisitor = !basement.started && !ground.started
  return newVisitor && !reducedMotion ? startDemo(cells, schedule) : () => {}
}
