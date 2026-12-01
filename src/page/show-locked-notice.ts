// Ground Control sends a player who has not finished the basement to index.html?locked=1.
export const showLockedNotice = (root: Document, search: string): boolean => {
  const locked = new URLSearchParams(search).get('locked') === '1'
  const notice = root.getElementById('flash')
  if (notice) notice.hidden = !locked
  return locked
}
