import { isComplete, type Progress } from '../progress'
import { HERO_COPY } from './hero-copy'

export type HeroState = { label: string; href: string; note: string }

export const heroState = (basement: Progress, ground: Progress): HeroState => {
  if (!basement.started) return HERO_COPY.start
  if (!isComplete(basement)) {
    const left = basement.of - basement.done.length
    return {
      ...HERO_COPY.continue,
      note: `${left} basement ${left === 1 ? 'light' : 'lights'} to go before the lift opens.`,
    }
  }
  return isComplete(ground) ? HERO_COPY.again : HERO_COPY.lift
}
