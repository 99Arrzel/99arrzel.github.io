---
title: 'The PR my agents hand me, and how I review it'
description: 'Every agent PR follows one template, in one order, so I always know where the risk is. Then I review it in my editor from a real checkout with zreview.'
pubDate: 'Nov 15 2026 10:00'
topic: 'harness'
---

An agent can open ten PRs a day. I can't read ten PRs a day the way I'd read a colleague's. So every PR follows the same template, with the same sections in the same order, and the parts I need to judge are always in the same place.

## The template

1. **Summary.** What, why, where and how, one line each.
2. **Risks of this pull request.** Always present. A table of what could go wrong, or `None` with a reason. Never just left out.
3. **Visual proof.** Before and after screenshots at 1920×1080 for anything a user sees.
4. **Database changes.** Every schema change spelled out, plus any data it rewrites.
5. **Performance.** Only if measured. No "should be faster".
6. **Test coverage.** Each new test and the bug it stops ([testing rules](/vault/testing-rules-for-agents/)), or `None added.`
7. **Follow-ups.** Anything left out, each linked to an issue.
8. **Test plan.** Last. The commands that ran and their result.

Small rules on top: no "Co-authored-by" AI line, the agent assigns and labels the PR and then reads it back to confirm, and a PR that depends on another gets stacked properly (merged bottom-up), not just pointed at the other branch.

## Reviewing it: zreview

`git difftool -d` copies only the changed files into temp folders. The editor opens them without `node_modules`, config or generated code, so imports don't resolve and every type is `any`. Fine for a typo, useless for a real review.

[**zreview**](https://github.com/99Arrzel/zreview) is a small zsh tool I wrote for that. It checks the PR out into a git worktree, runs the repo's setup there, and opens the diff in my editor against those real files. Go-to-definition and types work.

```zsh
zreview 123           # PR 123: code only, tests hidden
zreview --tests 123   # PR 123: just the tests
zreview               # my branch + uncommitted changes vs the base
zreview --register --base dev --setup 'bun install'   # once per repo
```

Code and tests open as two separate reviews. First I read what changed, then whether the tests actually pin it down.
