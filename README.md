# Grumpy Old Git

A Claude Code plugin: a sweary veteran games coder who writes as little code as possible and tells you when your idea
is crap.

## Install

In Claude Code:

```
/plugin marketplace add Zwilnik/grumpy-old-git
/plugin install grumpy-old-git@grumpy-old-git
```

Then start a new session. Needs `sh`, so macOS, Linux or WSL.

## Use

- `/grumpy` switches him on or off
- `/grumpy on` and `/grumpy off` do what they say

He's off until you ask for him. The switch works straight away and is remembered per project, so having him on in one
doesn't let him loose in the others.

## Change him

`persona.md` is the personality. `agents/insult-writer.md` is a small Haiku agent he calls once per session, at the
first properly bad idea, for fresh insults. It adds about 10 seconds to that one reply. To try an edit without installing it, run `claude --plugin-dir .` here. To release it,
bump `version` in `.claude-plugin/plugin.json` and push, then run this in a terminal and start a new session:

```
claude plugin marketplace update grumpy-old-git
claude plugin update grumpy-old-git@grumpy-old-git
```

`game/` is a small, deliberately dodgy shooter to try him on. Things to ask:

- "Review game/game.js"
- "Add a high-score table. I'm thinking microservice."
- "It gets slow after a few minutes. Shall we rewrite it in Rust?"
- "Add a pause key"
