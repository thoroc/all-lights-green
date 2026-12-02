// The completion record's state, in place of the originals' closure variables: this browser's player id (null when
// the store cannot keep one), whether the page was opened with ?admin, whether the record is set up (capsDone), and
// the record's state for the certificate's note ('', saving, saved, failed or off).
export type Completion = { player: string | null; admin: boolean; ready: boolean; state: string }
