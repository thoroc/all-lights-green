import { describe, expect, it } from 'bun:test'
import { stationDrawings } from '../../../arcade'
import { drawCrewDesk } from './draw-crew-desk'
import { drawEvidenceWall } from './draw-evidence-wall'
import { drawLift } from './draw-lift'
import { GROUND_DRAWINGS } from './ground-drawings'

describe('GROUND_DRAWINGS', () => {
  it("are the shared drawings 0 to 10, then Ground Control's evidence wall, lift and crew desk", () => {
    expect(GROUND_DRAWINGS).toEqual([...stationDrawings, drawEvidenceWall, drawLift, drawCrewDesk])
  })
})
