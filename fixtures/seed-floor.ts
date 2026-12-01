// Saves a floor's progress the way the games do: a done map of station id to score, with the other fields they expect.
export const seedFloor = (storage: Storage, key: string, stationIds: string[], score: number): void => {
  const done = Object.fromEntries(stationIds.map(id => [id, score]))
  storage.setItem(key, JSON.stringify({ screen: 'room', done, q: {}, met: {} }))
}
