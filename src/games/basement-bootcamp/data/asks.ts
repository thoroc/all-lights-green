import type { Ask } from '../../../arcade'

// Basement Bootcamp's three interruptions from upstairs, as the original's ASK; the test beside it holds them equal.
export const BASEMENT_ASKS: Ask[] = [
  {
    who: 'Derek from Sales, shouting down the stairs',
    q: '"Can your AI thing join our supplier call and take notes? No need to mention it to them."',
    opts: ['Sure. I will add the notetaker quietly.', 'Only if everyone on the call is asked first.'],
    right: 1,
    why: 'Consent always comes before AI. Ask before a bot joins the call.',
    et: 1,
  },
  {
    who: 'Someone from Finance, on the phone',
    q: '"The AI gave me these figures for the board pack. They look about right. I will just send them, yes?"',
    opts: ['Check them against the source first. Your name is on the pack.', 'If the AI said so, go ahead.'],
    right: 0,
    why: 'Check facts and numbers before you share them. "AI got it wrong" is no excuse.',
    et: 3,
  },
  {
    who: 'The intern, very excited',
    q: '"I found a free AI browser plugin that reads every page I open and summarises it. Can I install it on my work laptop?"',
    opts: ['Go for it. Free is free.', 'Not until it is on the approved list. Ask first.'],
    right: 1,
    why: 'Only use approved AI tools. A plugin that reads every page sees everything you see.',
    et: 1,
  },
]
