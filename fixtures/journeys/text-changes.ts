// Texts the port words differently from the original on purpose, by page: [the original's text, the port's]. The
// originals describe a shared database that the port does not have: its completion records stay in the player's
// browser (decisions q1 and q2), so these were reworded (decision q15, 02-12-2026). Both originals have the same four
// sentences. The goldens carry the port's
// wording; everything else in them is the original's.
const completionTexts: [string, string][] = [
  [
    'Opened as a plain web page, nothing is recorded: progress stays in this browser. Only where the page is hosted with completion tracking are your name, completion date, score and rank saved for the training owners, and only when you reach the certificate.',
    'Your progress and your completion record stay in this browser and are not sent anywhere. The record (a random id, the completion date, score, rank and side quests, but not your name) is written when you reach the certificate.',
  ],
  [
    'Your completion is recorded. The training owners can see your name, completion date, score and rank.',
    'Your completion is recorded in this browser: the date, score, rank and side quests, under a random id. It is not sent anywhere.',
  ],
  [
    'Your completion could not be recorded. You may have view-only access: ask the training owner for Contributor access, then open this certificate again.',
    'Your completion could not be recorded: this browser would not save it.',
  ],
  [
    'Only you and other editors of this page can see this list. It is a record of who finished the game, for a person to read: any decision based on it is yours to make.',
    'This list shows the completions recorded in this browser only. It is a record of who finished the game, for a person to read: any decision based on it is yours to make.',
  ],
]

export const textChanges: Record<string, [string, string][]> = {
  'basement-bootcamp.html': completionTexts,
  'ground-control.html': completionTexts,
}
