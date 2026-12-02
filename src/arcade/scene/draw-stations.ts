import { outlined, shadow } from '../canvas'
import type { View } from '../canvas'
import type { StationDrawing } from '../art'
import type { Station } from '../stations'
import { drawStationLight } from './draw-station-light'

// Every station, as the originals' draw: on its shadow, outlined, drawn done or not (the way out is open once every
// job is done, `all`), with its light over it.
export const drawStations = (
  view: View,
  stations: Station[],
  drawings: StationDrawing[],
  done: Record<string, number>,
  met: Record<string, number>,
  all: boolean,
): void => {
  for (const station of stations) {
    const finished = station.door ? all : done[String(station.id)] != null
    if (!station.door) shadow(view, station.x, 40)
    outlined(view, station.x - 28, 58, 68, 74, () => drawings[station.d]?.(view, station.x, finished))
    if (!station.door) drawStationLight(view, station.x, finished, Boolean(met[String(station.lv)]))
  }
}
