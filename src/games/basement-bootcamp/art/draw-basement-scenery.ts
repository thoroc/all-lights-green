import { plantX } from '../../../arcade'
import type { Game } from '../../../arcade'
import { BASEMENT_WALLS } from './walls'
import { drawBucket } from './draw-bucket'
import { drawCableBox } from './draw-cable-box'
import { drawCeiling } from './draw-ceiling'
import { drawDuck } from './draw-duck'
import { drawExtinguisher } from './draw-extinguisher'
import { drawPanelling } from './draw-panelling'
import { drawPlant } from './draw-plant'
import { drawShelfAndBoard } from './draw-shelf-and-board'
import { drawSigns } from './draw-signs'
import { drawVendingMachine } from './draw-vending-machine'
import { drawVentAndClock } from './draw-vent-and-clock'
import { drawWall } from './draw-wall'
import { drawWindows } from './draw-windows'

// Everything in the basement behind the stations and people, in the original's order: the backdrop in the auditor's
// current wall colours, then the things that talk back.
export const drawBasementScenery = ({ room, save, config }: Game, ts: number): void => {
  const { view } = room
  const { reg } = save
  const wall = BASEMENT_WALLS[(reg.wall ?? 0) % BASEMENT_WALLS.length] ?? []
  drawWall(view, wall)
  drawPanelling(view, wall)
  drawCeiling(view)
  drawWindows(view, ts)
  drawVentAndClock(view, reg.clock ?? 0)
  drawSigns(view, Boolean(reg.star))
  drawShelfAndBoard(view)
  drawDuck(view)
  drawCableBox(view)
  drawPlant(view, plantX(reg.plant ?? 0, config.plants))
  drawBucket(view, ts, Boolean(reg.label))
  drawVendingMachine(view)
  drawExtinguisher(view)
}
