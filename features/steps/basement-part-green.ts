import { Given } from '@cucumber/cucumber'
import { seedFloor } from '../../fixtures'
import { BASEMENT_SAVE_KEY } from '../../src/save'
import { BASEMENT_STATIONS } from '../../src/stations'

Given('the basement has {int} of its stations green', (count: number) =>
  seedFloor(
    localStorage,
    BASEMENT_SAVE_KEY,
    BASEMENT_STATIONS.slice(0, count).map(station => station.id),
    90,
  ),
)
