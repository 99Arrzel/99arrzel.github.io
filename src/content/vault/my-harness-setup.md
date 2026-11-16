---
title: 'My harness setup: agents, skills, hooks and worktrees'
description: 'Claude Code plus oh-my-pi, a team of specialist agents, a skill for every step of the job, hooks that enforce the rules, and a git worktree per task. I think I am inventing middle management.'
pubDate: 'Nov 15 2026 13:00'
topic: 'harness'
---

A model with a bare harness does what you ask, the way it guesses you meant it. Everything below exists to stop the guessing. Looking at it from far away, I'm basically writing middle management for agents: job descriptions, procedures, rules that can't be skipped, and a desk for each person.

## Two harnesses

**Claude Code** and **[oh-my-pi](https://github.com/can1357/oh-my-pi)** (why both: [what a harness is](/vault/what-is-a-harness/)). The setup below is mostly plain files, so both read it:

| Piece | Claude Code | oh-my-pi |
|---|---|---|
| Agents | `.claude/agents/*.md` | `.omp/agents/*.md` |
| Skills | `.claude/skills/<name>/SKILL.md` | `.omp/skills/<name>/SKILL.md` |
| Hooks / extensions | `settings.json` hooks | TypeScript extensions |
| A model per job | per agent | per role: `smol`, `slow`, `plan`, `commit`… |

## Agents: job descriptions

Each agent is a Markdown file: who it is, which tools it gets, what it must hand back. The main session doesn't write the code. It plans, dispatches and checks.

| Agent | Does | Can't |
|---|---|---|
| backend / frontend / db engineer | Implements its own layer | Write tests |
| test-engineer | The only one that writes tests | Touch product code |
| debugger | Root cause, plus the regression test to write | Edit anything |
| search-agent | Digs through the codebase, returns a digest | Edit anything |
| devops-engineer | CI and infra | Deploy or push images |
| product-designer | Wireframes and specs | Touch code |

At most two agents run at once per session, children included. More than that and I stop being able to follow what's happening.

## Skills: one procedure per step

A skill is a `SKILL.md` the agent reads when the task matches. I have one for basically every part of the job:

- **Plan:** claim the issue, brainstorm a spec, write the plan, wireframe it.
- **Build:** worktree setup, execute the plan, backend patterns, permissions, migrations, slow queries, UI components.
- **Test:** which test goes where, coverage policy, a validation gate after every change ([testing rules](/vault/testing-rules-for-agents/)).
- **Ship:** the PR body, stacked PRs, release notes ([the PR template](/vault/pr-template-and-zreview/)).
- **Ops:** daily standup, weekly report, Slack triage into issues, and a skill for writing skills.

The flow I use most: **brainstorm → write-plan → execute-plan**. Execute-plan hands each task to the right agent, in its own worktree.

## Hooks: rules the model can't forget

A rule in `CLAUDE.md` is a suggestion: the model can forget it, or decide it doesn't apply. A hook runs before the tool call and can refuse it. So the rules that matter are hooks:

- **No tests unless you're test-engineer.** Catches `sed -i`, `tee`, redirects and `mv` into test files too.
- **No deploys.** Deploy scripts and CI workflow triggers are blocked; agents open PRs, humans ship.
- **No secrets in files.** Keys, tokens and high-entropy `*_SECRET` literals are refused.
- **No dangerous migrations.** Foreign keys, data changes and destructive DDL need an explicit `-- destructive-ddl-ok: <reason>`.

`CLAUDE.md` itself stays short: numbered one-line rules, with the long version in files that only load when the agent touches a matching path. And a `mistakes.md` ledger: when an agent burns a day on something, it gets written down, and the useful ones get promoted to a rule.

## What the hell is a gwt?

`git worktree` gives one repo several working folders at once, each on its own branch, all sharing the same `.git`:

```bash
git worktree add gwt/fix-login -b fix-login
```

`gwt/` is just a gitignored folder in the repo where those live, one per task. Two agents can work on two branches at the same time without touching each other's files, and my main checkout never moves.

A worktree alone only gives you the files, though. It needs its own dependencies, ports and database, or two of them fight over port 3000 and the same dev DB. So I wrote a script, `cw`, that does the whole thing:

```bash
cw setup fix-login --task "login loops on expired session"
cw status --watch     # every tree: branch, slot, PR, what it's waiting on
cw cleanup fix-login  # stop its servers, drop its DB, remove the tree
```

`setup` takes a free slot N, creates the worktree from a fresh `origin/main`, gives it ports `3000 + 10N` and its own database, copies the env, installs, generates, migrates and seeds. A few minutes later an agent gets a tree that runs. Yours would do different chores, but that's the idea: script everything an agent would otherwise fumble, and let it run while you do something else.
