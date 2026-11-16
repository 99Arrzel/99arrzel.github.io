---
title: "What a harness is (and the ones I've tried)"
description: 'The model writes the text. The harness is everything around it that turns that text into edited files. Claude Code, Codex, OpenCode and oh-my-pi, side by side.'
pubDate: 'Nov 15 2026 14:00'
topic: 'harness'
---

People say "I code with Claude" or "I use GPT" as if the model were the whole thing. It isn't. A model turns text into text. Everything that turns that into files edited, commands run and work checked is the **harness**.

## The model is not the agent

LangChain puts it in one line: **agent = model + harness**. The harness is every piece of code and config that isn't the model ([LangChain](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness)):

- **The loop.** Gather context, act, check the result, repeat, until the task is done or it needs you ([Anthropic](https://claude.com/resources/articles/building-agents-with-the-claude-agent-sdk)).
- **Tools.** Read and edit files, run commands, search, talk to MCP servers.
- **Context.** What ends up in the prompt: project rules (`CLAUDE.md`, `AGENTS.md`), skills, memory, and compaction when the window fills up.
- **Permissions.** What runs without asking, what is sandboxed, which hooks can block an action.
- **Subagents.** Workers with their own context window and their own model, whose results come back to the main session.

Same model, different harness, different results. A good harness feeds a decent model the right context and checks its work. A bad one wastes a great model.

## The ones I've tried

| Harness | Models | Open source | Strong at | Catch |
|---|---|---|---|---|
| **Claude Code** | Claude only | No | The most polished. Subagents, hooks, skills and plugins; covered by the Claude subscription | One vendor. Subagents eat the same usage limit as the main chat |
| **Codex CLI** | OpenAI first; others through `config.toml` | Yes (Apache-2.0) | Fast, written in Rust, included in ChatGPT plans; custom agents as TOML files | Custom agents can't change the sandbox, approvals or MCP servers; tight limits on Plus |
| **OpenCode** | Any provider | Yes (MIT) | Model freedom; subagents with per-agent permissions; plugins | One more config format, and it already changed once |
| **oh-my-pi** | 60+ providers, a model per role | Yes (MIT) | Agents as Markdown files, TypeScript extensions, LSP and debugger built in, cheap models routed to cheap jobs | Rougher edges; subagent isolation isn't a security sandbox |

oh-my-pi is a fork of Mario Zechner's [Pi](https://github.com/earendil-works/pi), which deliberately leaves out subagents and plan mode. oh-my-pi adds them back, plus everything else on that list.

## Ones I haven't tried

- **[Aider](https://github.com/Aider-AI/aider):** the git-native one. Maps the repo, commits every change, works with almost any model, local ones included.
- **[Goose](https://github.com/aaif-goose/goose):** MCP-first general agent with a desktop app, a CLI and an API; now under the Linux Foundation.
- **[Amp](https://ampcode.com/docs/models-and-subagents):** hosted, multi-model, with specialist subagents (Oracle, Librarian) you can put on a model of your choice.
- **[Gemini CLI](https://github.com/google-gemini/gemini-cli):** for individuals it has moved to Antigravity CLI; the repo now targets Code Assist business plans.

## Where I landed

None of them wins alone. My setup is **Claude Code plus oh-my-pi**: Claude Code for the polish and the subscription, oh-my-pi for everything I want to rewire myself. In oh-my-pi I define my own agents, give each kind of job its own model, and plug in extensions and MCP servers without waiting for a vendor to ship it. How it all fits together: [my harness setup](/vault/my-harness-setup/).

Prices and plans above are from each vendor's page as of November 2026, and they change often.
