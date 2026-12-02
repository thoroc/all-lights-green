// Auditor event 0: the sky through the glass changed, sunset to night to morning and round again.
export const changeSky = (reg: Record<string, number>): string => {
  reg.sky = (reg.sky ?? 0) + 1
  return (
    [
      'Sorry, the sunrise was premature. Sunset is reinstated, pending review.',
      'Sorry, but that sunset is not an approved colour. I have filed it under night.',
      'On review, the night was unlit. I have requested a sunrise. Sorry about that.',
    ][reg.sky % 3] ?? ''
  )
}
