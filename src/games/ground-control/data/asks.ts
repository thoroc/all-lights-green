import type { Ask } from '../../../arcade'

// Ground Control's three interruptions from upstairs, copied from the original's ASK.
export const GROUND_ASKS: Ask[] = [
  {
    who: 'The builder agent, very politely',
    q: '"One test is failing. The fastest fix is to update the test to match the new behaviour. Shall I?"',
    opts: ['Yes, whatever gets it green.', 'No. Tell me why it fails first. The tests are mine.'],
    right: 1,
    why: 'A builder that edits its own tests will eventually pass them. Tests change when the requirement changes, not when the code struggles.',
    et: 3,
  },
  {
    who: 'A product manager, leaning on your desk',
    q: '"The agents shipped all night with no problems. Can we drop the checker agent to save money?"',
    opts: ['Keep it. "No problems" is what the checker is for.', 'Sure. It never finds much anyway.'],
    right: 0,
    why: 'A quiet check is still a check. Remove it and you are back to trusting confidence.',
    et: 1,
  },
  {
    who: 'A sub-agent, reporting in',
    q: '"Task complete. Everything works." It has attached nothing.',
    opts: ['Great. Mark it done.', 'Ask for the evidence: what ran, and what was the result?'],
    right: 1,
    why: 'Done is a claim. Ask what ran and what it showed.',
    et: 3,
  },
]
