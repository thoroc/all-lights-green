import type { HeroState } from './hero-state'

export const renderHero = (root: Document, state: HeroState): void => {
  root.getElementById('hero-label')?.replaceChildren(state.label)
  root.getElementById('hero-go')?.setAttribute('href', state.href)
  root.getElementById('hero-note')?.replaceChildren(state.note)
}
