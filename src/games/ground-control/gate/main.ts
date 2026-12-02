import { basementFinished } from './basement-finished'

// Ground Control's gate, inlined into its page's head by the build so it runs before anything renders: until Basement
// Bootcamp is finished, send the player back to the lobby with the locked notice. It reads the store directly, not
// through the engine, so the inlined script stays a few hundred bytes.
if (!basementFinished({ read: key => localStorage.getItem(key), write: () => undefined }))
  location.replace('index.html?locked=1')
