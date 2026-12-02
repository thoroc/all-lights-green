// The tag to release, or null: git-cliff's next version with a v in front, unless it is empty or the latest tag
// already (the commits since call for no new version).
export const nextTag = (bumped: string, latest: string | null): string | null => {
  const version = bumped.trim().replace(/^v/, '')
  if (!version) return null
  const tag = `v${version}`
  return tag === latest ? null : tag
}
