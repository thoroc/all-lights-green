// The certificate's note on the completion record, by state, as the originals' RECMSG.
export const RECORD_MESSAGES: Record<string, string> = {
  saving: 'Recording your completion...',
  saved: 'Your completion is recorded. The training owners can see your name, completion date, score and rank.',
  failed:
    'Your completion could not be recorded. You may have view-only access: ask the training owner for Contributor access, then open this certificate again.',
  off: 'Completion tracking is not available in this view, so nothing was recorded.',
}
