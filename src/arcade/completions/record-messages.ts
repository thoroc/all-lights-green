// The certificate's note on the completion record, by state, as the originals' RECMSG, reworded where the record now
// stays in this browser (decision q15).
export const RECORD_MESSAGES: Record<string, string> = {
  saving: 'Recording your completion...',
  saved:
    'Your completion is recorded in this browser: the date, score, rank and side quests, under a random id. It is not sent anywhere.',
  failed: 'Your completion could not be recorded: this browser would not save it.',
  off: 'Completion tracking is not available in this view, so nothing was recorded.',
}
