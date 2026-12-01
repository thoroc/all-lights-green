import { el } from '../dom'
import type { Member } from './member'

export const renderCrew = (box: HTMLElement, crew: Member[]): void => {
  box.replaceChildren(
    ...crew.map(member => {
      const border = member.agent ? 'border-agent' : 'border-rule'
      const card = el(
        'div',
        `grid grid-cols-[48px_minmax(0,1fr)] items-center gap-3 border-[3px] ${border} bg-panel p-3`,
      )
      const avatar = el(
        'div',
        'grid h-12 w-12 place-items-center font-display text-base text-night-2 shadow-[inset_-4px_-4px_0_rgb(0_0_0/0.25),inset_4px_4px_0_rgb(255_255_255/0.25)]',
        member.name.charAt(0),
      )
      avatar.style.background = member.colour
      avatar.setAttribute('aria-hidden', 'true')
      const text = el('div', '')
      text.append(
        el('b', 'block font-display text-[11px] leading-relaxed font-normal text-ink', member.name),
        el('span', 'block text-[19px] leading-tight text-dim', member.role),
        el('span', 'block text-[17px] text-agent', member.floor),
      )
      card.append(avatar, text)
      return card
    }),
  )
}
