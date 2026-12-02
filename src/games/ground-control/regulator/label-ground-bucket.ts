// Auditor event 5: a PROVISIONAL label put on the bucket, or taken off.
export const labelGroundBucket = (reg: Record<string, number>): string => {
  reg.label = 1 - (reg.label ?? 0)
  return reg.label
    ? 'That bucket has no leak to catch. I have labelled it PROVISIONAL.'
    : 'The bucket passed its review. Label removed. It is a permanent bucket now.'
}
