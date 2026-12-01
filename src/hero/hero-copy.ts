import type { HeroState } from './hero-state'

// What the hero says at each point in the game. The lights-left note is filled in by heroState.
export const HERO_COPY: Record<'start' | 'continue' | 'lift' | 'again', HeroState> = {
  start: {
    label: 'PRESS START',
    href: 'basement-bootcamp.html',
    note: 'Start in the basement. Every light you turn green teaches one habit.',
  },
  continue: { label: 'CONTINUE', href: 'basement-bootcamp.html', note: '' },
  lift: {
    label: 'TAKE THE LIFT',
    href: 'ground-control.html',
    note: 'The basement is all green. Ground Control is waiting upstairs.',
  },
  again: {
    label: 'PLAY AGAIN',
    href: 'basement-bootcamp.html',
    note: 'All seventeen lights green. Pip is quietly proud of you.',
  },
}
