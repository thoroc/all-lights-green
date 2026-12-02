import type { Journey } from '../../replay'
import { basementFinish } from './finish'
import { basementPeople } from './people'
import { basementRegulator } from './regulator'
import { basementRoom } from './room'
import { basementSaved } from './saved'
import { basementStations } from './stations'

// Every Basement Bootcamp journey, in the order the goldens are recorded.
export const basementJourneys: Journey[] = [
  ...basementRoom,
  ...basementRegulator,
  ...basementPeople,
  ...basementStations,
  ...basementFinish,
  ...basementSaved,
]
