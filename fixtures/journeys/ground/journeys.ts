import type { Journey } from '../../replay'
import { groundFinish } from './finish'
import { groundPeople } from './people'
import { groundRegulator } from './regulator'
import { groundRoom } from './room'
import { groundSaved } from './saved'
import { groundStations } from './stations'

// Every Ground Control journey, in the order the goldens are recorded.
export const groundJourneys: Journey[] = [
  ...groundRoom,
  ...groundRegulator,
  ...groundPeople,
  ...groundStations,
  ...groundFinish,
  ...groundSaved,
]
