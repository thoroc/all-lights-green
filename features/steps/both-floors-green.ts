import { Given } from '@cucumber/cucumber'
import { seedFloor } from '../../fixtures'
import { BASEMENT_SAVE_KEY, GROUND_SAVE_KEY } from '../../src/save'
import { BASEMENT_STATIONS, GROUND_STATIONS } from '../../src/stations'

Given('every station on both floors is green', () => {
  seedFloor(
    localStorage,
    BASEMENT_SAVE_KEY,
    BASEMENT_STATIONS.map(station => station.id),
    90,
  )
  seedFloor(
    localStorage,
    GROUND_SAVE_KEY,
    GROUND_STATIONS.map(station => station.id),
    80,
  )
})
