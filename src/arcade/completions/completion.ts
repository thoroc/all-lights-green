// The completion record's state, in place of the originals' closure variables: this browser's player id (null when
// the store cannot keep one), whether the page was opened with ?admin, whether the record is set up (capsDone), and
// the record's state for the certificate's note ('', saving, saved, sent, unsent, failed or off), and the address
// records are also sent to (empty: none).
export type Completion = { player: string | null; admin: boolean; ready: boolean; state: string; address: string }
