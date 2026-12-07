---
title: 'Software factory as a service'
description: 'I had an idea for a bot that takes a ticket from Slack or Jira and turns it into a pull request. It already exists. The part that does not exist yet is where I think developers still matter.'
pubDate: 'Dec 07 2026'
topic: 'building'
---

I had an idea and I wanted to write it down before it disappears. Call it **software factory as a service**.

A bot you talk to in Slack, Jira, Teams, wherever. It's wired into your CI on GitHub or GitLab. You hand it a ticket, it pulls context from the ticket and the codebase, an LLM does the work, and a pull request comes out the other end. Maybe with a human in the loop as part of the service.

The pitch in my head: a lot of people are building things right now, and a lot of it is slop. No linter, no type checks, nothing in CI to catch it. And when there is, you're paying a developer to babysit it. A factory would follow the best practices for you and save some money along the way.

## Somebody already built it

Then I looked around. You can already assign a ticket to an agent and get a PR back from:

- [Factory](https://docs.factory.com/delegations/linear), which literally calls itself the software factory
- [Devin](https://docs.devin.ai/integrations/linear)
- [Cursor Cloud Agents](https://cursor.com/docs/cloud-agent), from [Jira](https://cursor.com/docs/integrations/jira), Linear or Slack
- GitHub Copilot coding agent, Codex, Claude Code on the web, Jules

This is from [Factory's Linear docs](https://docs.factory.com/delegations/linear). The agent shows up in the assignee picker like any other teammate:

![Linear's assignee picker on an issue. Typing "Factory" shows Factory, tagged as an Agent, as someone you can assign the ticket to](../../assets/vault/software-factory/factory-linear-assign.png)

There are already [comparison pages](https://agentatlas.dev/cloud-agents) ranking them. Honestly, that's the cool part. It means the idea wasn't dumb. It also means a bot that turns tickets into PRs is not something I'm going to win at against companies with that much money.

## What all of them assume

Every one of those products assumes the repo is already in good shape:

- the app runs in an environment you can reproduce
- there's a build, and tests that actually run
- CI has gates: types, lint, tests
- the tickets have enough context to work from

I've worked at several places that had none of that. No CI/CD, and no way to run the product locally. You can't build a solution there, because you can't test it. Point Devin at one of those repos and you get slop exactly as fast as you'd get it from a junior, because nothing pushes back.

That's the problem I keep coming back to. The agent is a commodity. The thing that's missing is a place where the agent can check its own work.

![The factory pipeline in eight boxes: Ticket from Slack, Jira or Linear, then Ready check (too vague goes back to the thread), Context pack, Sandbox, Agent, Gates for types, lint and tests (failures go back to the agent), Human review, and finally a PR. Sandbox and Gates are highlighted as the parts usually missing from the repo](../../assets/vault/software-factory/pipeline.svg)

## Own your whole stack

The bottleneck is not having a reproducible environment to solve the tickets in. It's the worst thing you can have.

If you own everything in your stack, you can reproduce everything. Database, S3, queues, email: all of it should boot on a machine you control, with one command, without being tied to AWS through some legacy service you can't run yourself. Postgres, MinIO, Redis, Mailpit, all in a `docker compose up`.

![On the left, a docker compose box on a machine you own: the app connected to Postgres, MinIO, Redis and Mailpit. On the right, a crossed-out AWS-only legacy cloud you can't run locally, so you can't test it](../../assets/vault/software-factory/sandbox.svg)

I want to be careful with one thing, though. The Docker promise is "if it works on my machine, it works in production." That's not quite true. Docker gives you the same runtime, not the same data, traffic or IAM rules, and MinIO isn't S3 in every edge case. The bar I actually need is lower and easier to reach:

> The agent can verify its own change before a human ever sees it.

The app boots, there's seed data, the tests run, the gates go green or red. That's enough.

## The pattern I'm stuck on turns out to be useful

I'm very stuck on services and repositories. I've wondered if doing everything that way is a bad idea. For this problem it turns out to be exactly the right habit.

If a codebase calls `new S3Client()` in forty places, you can't sandbox it. If it goes through a seam, you swap one file:

```ts
// The service only knows about the port.
export interface FileStore {
	put(key: string, body: Uint8Array): Promise<void>;
	get(key: string): Promise<Uint8Array | null>;
}

// Production uses S3. The sandbox points the same adapter at MinIO.
export const fileStore: FileStore =
	process.env.STORAGE === 'local' ? minioStore(process.env.MINIO_URL!) : s3Store();
```

![A Service talks only to the FileStore port, which is the seam. Under it, an S3 adapter for production by default, and a MinIO adapter for the sandbox when STORAGE=local](../../assets/vault/software-factory/seam.svg)

The goal isn't the best codebase in the world. I don't think I'm that good, and that's fine. The goal is enough seams that every piece of infrastructure can be replaced by something running in the sandbox.

## A ladder, not a product

If I ever offered this, it would be consulting first, a productized service: fixed scope, fixed price, the same deliverables every time, and tooling I reuse from client to client. I'm already a contractor, so it's a small step. The scoring could look like this:

![A staircase of readiness levels from 0 to 5: prod only, boots locally, seams, CI gates, agent context, and the factory at the top](../../assets/vault/software-factory/ladder.svg)

| Level | What it means | The work |
|---|---|---|
| 0 | Only runs in production, or on one dev's laptop | — |
| 1 | One command boots the app with Postgres, MinIO, Redis and Mailpit | Compose file, env template, seed script |
| 2 | Infrastructure sits behind seams, no AWS-only paths in the hot code | Ports and adapters for storage, queues and mail |
| 3 | CI gates: `tsc --noEmit`, ESLint, unit and smoke tests | CI workflow, tests around the critical flows |
| 4 | The agent has context: `AGENTS.md`, conventions, tickets with acceptance criteria | Docs the agent actually reads |
| 5 | Tickets go in, gated PRs come out, a human reviews | The factory |

The audit is the sales pitch, each level is the work, and level 5 is the recurring part. I'd stick to the web stack I actually know: JavaScript, TypeScript, React, Next.js and Node. I'm not that good at Angular, but I can spot bugs and code smells in JS and TS pretty fast, and that's the part that matters here.

## What's left for me

This is the part I actually wanted to write down.

At some point all of this gets solved automatically. Some later generation of AI will take a repo with no CI, figure out how to run it, write the tests and ship the ticket. Not yet, though. Right now someone has to decide where the seams go, what "done" means for a ticket, which pieces of the stack you need to own, and what the agent is allowed to break. That's design, and it's still on our side.

I'm not the guy writing every line anymore. I'm closer to an architect. I design it, I shape it, and the agents do the typing. Somehow I don't feel like that's a loss. We're thinking machines, and the idea still needs a human to make it possible. That's where I want to put my pride as a developer: building the place where the agents can do good work.
