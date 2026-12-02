import type { Station } from '../../../arcade'

// Ground Control's seven stations and its lift, copied from the original's ST.
export const groundStations: Station[] = [
  {
    x: 110,
    lv: 0,
    d: 1,
    id: 'contract',
    name: 'The contract board',
    tag: 'Checks a machine can run',
    kind: 'pick',
    skin: 'chips',
    verb: 'pick',
    go: 'SIGN THE CONTRACT',
    brief:
      'Request: "Players should be able to change their email address." You will not read the code, so the acceptance criteria are your review. Pick the ones a machine can check.',
    items: [
      ['A confirmation link goes to the new address, and the change only applies once it is clicked', 1],
      ['It should feel smooth', 0, 'Nobody can run "smooth". If a check cannot fail, it is not a check.'],
      ['The old address is told that the email was changed', 1],
      ['Use a clean architecture', 0, 'That is about the code you are not reading. Say what it must do, not how.'],
      ['An address already used by another account is refused, with a clear message', 1],
      ['Works as expected', 0, 'Expected by whom? Write the expectation down.'],
    ],
    lesson:
      'When you stop reading the code, the acceptance criteria become the review. Write each one so that a test can fail it.',
    quest:
      'Take a real ticket and rewrite its acceptance criteria so that each one could fail a test. Then set them as a /goal.',
    tips: [
      [
        '/goal all acceptance tests in docs/spec.md pass',
        'Sets a condition, and Claude keeps working across turns until it is met.',
      ],
      ['@docs/spec.md', 'Keep the criteria in the repo, where every agent reads the same contract.'],
    ],
  },
  {
    x: 190,
    lv: 0,
    d: 13,
    id: 'crew',
    name: 'The crew desk',
    tag: 'Give each agent one job',
    kind: 'sort',
    left: 'KEEP IT',
    right: 'DELEGATE',
    brief: 'Pip has a crew now. For each job: hand it to a sub-agent, or keep it with you and the main session?',
    cards: [
      [
        'Search the whole repo for every use of the old date library',
        1,
        'Wide reading is ideal sub-agent work. It uses its own context and brings back only the answer.',
      ],
      ['Decide what the feature should do', 0, 'That decision is yours. Agents carry out intent. They do not own it.'],
      [
        'Apply the same mechanical change to 30 independent modules',
        1,
        'Independent units run well in parallel, one agent each.',
      ],
      [
        'Two changes that both edit the same file',
        0,
        'Parallel agents on one file overwrite each other. Do these in order.',
      ],
      [
        "Review the builder's work with fresh eyes",
        1,
        'A separate agent has no memory of the shortcuts the builder took.',
      ],
      ['Approve the release', 0, 'A person approves. That part does not delegate.'],
      ['Investigate three unrelated failing tests', 1, 'Unrelated problems, separate agents, no shared confusion.'],
    ],
    lesson:
      'Sub-agents get their own context and report back a summary. Use them for wide reading, independent units and second opinions. Keep intent, shared files and approval with you.',
    quest:
      'Create one sub-agent with a narrow job, such as "find every caller of this function", and compare its answer with doing it in the main session.',
    tips: [
      ['/agents', 'Points you to creating and managing sub-agents, which live in .claude/agents/.'],
      [
        '/batch migrate date handling to the new library',
        'Splits a large change into independent units and runs one background sub-agent per unit, each in its own worktree.',
      ],
      ['/tasks', 'Shows background work in this session, including sub-agents that have finished.'],
    ],
  },
  {
    x: 330,
    lv: 1,
    d: 5,
    id: 'second',
    name: 'The second opinion desk',
    tag: 'Nobody marks their own homework',
    kind: 'order',
    brief: 'Set up the loop so that nobody marks their own homework. Tap the steps in order.',
    steps: [
      'You write the acceptance tests, or approve them',
      'The builder agent implements',
      'The tests run, and the builder cannot edit them',
      'A checker agent with fresh context reviews against the spec',
      'Findings go back to the builder',
      'You read the evidence and decide',
    ],
    lesson:
      'Separate the roles: one agent builds, another checks with fresh context, and the tests belong to you. A builder that can edit its own tests will eventually pass them.',
    quest:
      'On your next change, have one session build and a fresh one run /code-review. Count what the second one catches.',
    tips: [
      [
        '/code-review',
        'Reviews the current diff for correctness bugs. Run it from a fresh session, not the one that wrote the code.',
      ],
      ['/verify', 'Builds the app, runs it and observes the result, instead of relying on tests alone.'],
    ],
  },
  {
    x: 410,
    lv: 1,
    d: 2,
    id: 'gates',
    name: 'The gates',
    tag: 'Guardrails for what you do not read',
    kind: 'sort',
    left: 'GATE IT',
    right: 'LET IT RUN',
    et: 1,
    brief: 'The crew wants to do things. Let the safe ones run freely, and put a gate on the rest.',
    cards: [
      ['Run the unit tests', 1, 'Safe and useful. Let it run without asking.'],
      [
        'Edit a file under tests/ to make a failing test pass',
        0,
        'Protect the tests. A hook can block edits there unless a person approves.',
      ],
      ['Read source files', 1, 'Reading is how it works. No gate needed.'],
      ['Push straight to main', 0, 'Changes arrive by merge request, through the pipeline. Never straight to main.'],
      ['Format the code', 1, 'Harmless. Better still, a hook can do it after every edit.'],
      [
        'Change the pipeline configuration',
        0,
        'The pipeline is the judge. The thing being judged does not get to edit it.',
      ],
      ['Deploy to production', 0, 'A person presses that button, with the evidence in front of them.'],
      ['Create a branch and open a merge request', 1, 'That is exactly the path you want it to take.'],
    ],
    lesson:
      'Guardrails catch what you no longer read. Let safe actions run freely, and put hard gates (hooks, permissions, branch protection, the pipeline) on tests, config, main and production.',
    quest: 'Add one hook that guards your test folder, and check with /hooks that it is registered.',
    tips: [
      ['/hooks', 'Shows your hook configuration. Hooks run your own checks before or after the agent uses a tool.'],
      ['/permissions', 'The allow, ask and deny rules for what the agent may do.'],
    ],
  },
  {
    x: 560,
    lv: 2,
    d: 11,
    id: 'evidence',
    name: 'The evidence wall',
    tag: 'Judge the evidence, not the confidence',
    kind: 'pick',
    skin: 'lines rej',
    verb: 'reject',
    go: 'SHIP IT',
    et: 3,
    brief:
      'The crew says the email change is ready. You cannot open the code. Tap every piece of evidence you would not accept.',
    items: [
      ['Unit tests: 212 passed, 0 failed', 0, 'Solid, as long as the tests are yours. Accept it.'],
      ['Builder agent: "I have verified that everything works"', 1],
      [
        'Acceptance tests: 6 of 6 passed, run by the pipeline',
        0,
        'Run by the pipeline against your criteria. That is the good stuff.',
      ],
      ['3 tests marked as skipped since the last run', 1],
      ['Screenshot of the new screen, taken by the checker agent', 0, 'Independent, and you can look at it yourself.'],
      ['Security scan: not run, "to save time"', 1],
      ['Checker agent: 2 findings, both fixed and re-tested', 0, 'Found, fixed and re-run. That is the loop working.'],
    ],
    lesson:
      'Judge the evidence, not the confidence. A claim from the builder is not evidence, skipped tests are a hole, and a check that did not run proves nothing.',
    quest:
      'For your next merge request, list the evidence you would need to approve it without opening the diff. Then see how much of it your pipeline already produces.',
    tips: [
      ['/verify', 'Builds the app, runs it and observes the result.'],
      ['/security-review', 'Checks the branch for vulnerabilities such as injection and data exposure.'],
    ],
  },
  {
    x: 640,
    lv: 2,
    d: 6,
    id: 'morning',
    name: 'The on-call phone',
    tag: 'Recover without reading the code',
    kind: 'order',
    brief:
      '07:40. The phone rings: email changes have been failing since 02:00, when the crew shipped overnight. You still cannot read the code. Tap what you do, in order.',
    steps: [
      'Check the dashboard: what broke, and since when',
      'Turn the feature flag off',
      'Confirm the errors have stopped',
      'Find the change that went out at that time',
      'Write a failing test that reproduces it',
      'Hand the test to the crew to fix',
    ],
    lesson:
      'You do not need to read code to recover. Stop the harm first, let the timeline point at the change, then turn the bug into a test. Small changes behind flags are what make that cheap.',
    quest:
      'Pick one feature you own and answer two questions: how would I switch it off in a minute, and how would I know it was broken?',
    tips: [
      ['/rewind', 'Rewinds the conversation, the code, or both, to an earlier point in a session.'],
      ['/background', 'Detaches a session to carry on as a background agent while you get on with something else.'],
    ],
  },
  {
    x: 790,
    lv: 3,
    d: 7,
    id: 'line',
    name: 'The line',
    tag: 'Hands off is not eyes shut',
    kind: 'sort',
    left: 'A HUMAN READS IT',
    right: 'EVIDENCE WILL DO',
    et: 3,
    brief: 'Hands off does not mean eyes shut. For each change: is the evidence enough, or does a human read the code?',
    cards: [
      ['Rename a button on an internal admin page', 1, 'Low risk and easy to undo. Evidence will do.'],
      [
        'Change how customer payments are calculated',
        0,
        'Regulated, irreversible, and it is the business. A human reads this.',
      ],
      ['Bump a patch version of a logging library', 1, 'Routine, and covered by tests and scans.'],
      ["Change who can see players' personal data", 0, 'Personal data and access control. Human eyes, every time.'],
      ['Add a new unit test', 1, 'It adds a check and changes no behaviour.'],
      ['Change how a payment amount is calculated', 0, 'Money. Somebody reads it, and somebody else checks.'],
      ['Alter the login and session code', 0, 'Authentication is a classic place for quiet mistakes.'],
      ['Fix a typo on an internal help page', 1, 'Low risk. Evidence will do.'],
    ],
    lesson:
      'Match the depth of review to the risk. The more irreversible, regulated or personal a change is, the more a person needs to read it. Where that line sits is a policy decision, not yours alone.',
    quest:
      'List the three areas of your own system where a human must always read the code. Compare your list with a colleague.',
    tips: [
      ['/code-review high', 'Takes an effort level. Turn it up for the changes that matter.'],
      ['/security-review', 'For anything that touches data, access or money.'],
    ],
  },
  { x: 900, d: 12, door: true, name: 'The lift' },
]
