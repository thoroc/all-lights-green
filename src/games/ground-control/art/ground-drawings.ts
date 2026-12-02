import { stationDrawings } from '../../../arcade'
import type { StationDrawing } from '../../../arcade'
import { drawCrewDesk } from './draw-crew-desk'
import { drawEvidenceWall } from './draw-evidence-wall'
import { drawLift } from './draw-lift'

// Ground Control's D list: the eleven drawings both games share, then its own evidence wall (11), lift (12) and crew
// desk (13).
export const GROUND_DRAWINGS: StationDrawing[] = [...stationDrawings, drawEvidenceWall, drawLift, drawCrewDesk]
