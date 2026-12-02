// Auditor event 4: a label put on the bucket, or taken off again.
export const toggleBucketLabel = (reg: Record<string, number>): string => {
  reg.label = 1 - (reg.label ?? 0)
  return reg.label
    ? 'Unlabelled bucket? I have labelled the bucket.'
    : 'Sorry, the bucket label was in the wrong font. I have removed it.'
}
