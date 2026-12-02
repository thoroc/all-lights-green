import { plantX } from '../../../arcade'
import type { Game } from '../../../arcade'
import { drawCoffeeMachine } from './draw-coffee-machine'
import { drawGlass } from './draw-glass'
import { drawGroundBucket } from './draw-ground-bucket'
import { drawGroundCeiling } from './draw-ground-ceiling'
import { drawGroundDuck } from './draw-ground-duck'
import { drawGroundExtinguisher } from './draw-ground-extinguisher'
import { drawGroundPlant } from './draw-ground-plant'
import { drawGroundSigns } from './draw-ground-signs'
import { drawLowerWall } from './draw-lower-wall'
import { drawSky } from './draw-sky'
import { drawSkyline } from './draw-skyline'
import { drawStairs } from './draw-stairs'
import { GROUND_WALLS } from './ground-walls'

// Everything on Ground Control's floor behind the stations and people, in the original's order: the sky and the city
// through the glass, the glass, the lower wall and carpet, the ceiling, the signs and clock, then the things that talk
// back and the stairs.
export const drawGroundScenery = ({ room, save, config }: Game, ts: number): void => {
  const { view } = room
  const { reg } = save
  const wall = GROUND_WALLS[(reg.wall ?? 0) % GROUND_WALLS.length] ?? []
  drawSky(view, reg.sky ?? 0)
  drawSkyline(view, ts)
  drawGlass(view, wall)
  drawLowerWall(view, wall)
  drawGroundCeiling(view)
  drawGroundSigns(view, reg)
  drawGroundDuck(view)
  drawGroundPlant(view, plantX(reg.plant ?? 0, config.plants))
  drawCoffeeMachine(view)
  drawGroundBucket(view, Boolean(reg.label))
  drawGroundExtinguisher(view)
  drawStairs(view)
}
