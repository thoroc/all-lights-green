import { Given } from '@cucumber/cucumber'
import { seedFloor } from '../../fixtures'
import { BASEMENT_SAVE_KEY } from '../../src/save'
import { BASEMENT_STATIONS } from '../../src/stations'

Given('every basement station is green, one of them scored {int}', (score: number) => {
  const [first, ...rest] = BASEMENT_STATIONS.map(station => station.id)
  seedFloor(localStorage, BASEMENT_SAVE_KEY, rest, 90)
  const save = JSON.parse(localStorage.getItem(BASEMENT_SAVE_KEY) ?? '{}')
  localStorage.setItem(BASEMENT_SAVE_KEY, JSON.stringify({ ...save, done: { ...save.done, [first ?? '']: score } }))
})
