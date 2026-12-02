// The page element with this id. The games' markup always has it, so a missing one is a broken page: it throws.
export const byId = (doc: Document, id: string): HTMLElement => {
  const element = doc.getElementById(id)
  if (!element) throw new Error(`the page has no #${id}`)
  return element
}
