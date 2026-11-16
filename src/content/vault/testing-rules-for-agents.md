---
title: 'Testing rules for agents: who writes them, and which kind'
description: 'One agent writes the tests, a hook enforces it, and every test has to name the bug it stops. Unit, integration or end-to-end is decided by what can break, not by habit.'
pubDate: 'Nov 15 2026 11:00'
topic: 'harness'
---

Left alone, an agent writes tests the way it writes everything else: lots of them, all green, half of them checking that a mock returns what the mock was told to return. These are the rules my [harness](/vault/my-harness-setup/) runs on instead.

## One agent writes the tests

The agent that wrote the code doesn't write its tests. That's grading your own homework. Only **test-engineer** may create or edit a test file, and a hook blocks everyone else, including sneaky routes like `sed -i` or `cat > x.test.ts`.

## Every test names its bug

The admission question: **if this test didn't exist, what bug would ship?** No answer, no test. There's no coverage quota.

Each new test also needs:

- **An independent oracle.** The expected value comes from the spec or by hand, never by copying what the code returned.
- **Red, then green.** It fails without the fix and passes with it. A test that has never failed proves nothing.

## Which kind

Decided by where the bug would live:

| What can break | Test | Runs against |
|---|---|---|
| Pure logic: math, parsing, rules | Unit | Nothing |
| Queries, permissions, scoping, soft-delete | Integration | A real database |
| A component or hook | Component | Vitest + Testing Library |
| Route errors and input validation | Route | The route handler |
| A journey across pages and systems | End-to-end | Playwright, a real browser |

**Mocks only at the edges:** third-party APIs, email, payments. Never the layer under test; mock the database in a query test and you're testing the mock.

End-to-end is the most expensive and the flakiest, so it's for journeys only, never for something an integration test can catch.

## Gates before a PR

1. **`check`**: types and lint.
2. **Unit tests:** fast, no database.
3. **Integration tests** on a real database: required for any backend or data change.
4. **Affected end-to-end specs**, run locally. CI doesn't run Playwright on PRs, so this one is on the agent.

Then a validation skill checks the change against the plan, and the results go in the PR's test plan ([the template](/vault/pr-template-and-zreview/)).
