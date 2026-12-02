// An original page with the port's deliberate rewording of some of its texts: each [from, to] replaced wherever it
// appears. The texts are whole sentences, so a replacement inside a longer word does not happen in practice.
export const applyTextChanges = (page: string, changes: [string, string][]): string =>
  changes.reduce((text, [from, to]) => text.split(from).join(to), page)
