---
title: 'I trace every agent run with Phoenix'
description: 'Agents work in the background and hand you a summary. A trace is the receipt: every prompt, command, output and subagent. Local Arize Phoenix, a few environment variables, both harnesses.'
pubDate: 'Nov 15 2026 12:00'
topic: 'harness'
---

An agent tells you "tests pass, PR ready". Did it run the tests? Which ones? What did the three subagents it spawned actually do? The chat only shows you the summary it chose to write.

So I record everything. Every run, in [Arize Phoenix](https://github.com/Arize-ai/phoenix): an open-source tracing server that reads OpenTelemetry. One trace per session, with every prompt, tool call, command and its output, timing and tokens, and each subagent nested under the call that spawned it.

## Phoenix, on my machine

It runs in Docker, bound to localhost, and only when I start it:

```yaml
services:
  phoenix:
    image: arizephoenix/phoenix:version-21.0.0
    restart: "no"               # off until I want it; ~500 MB
    mem_limit: 1g
    ports:
      - "127.0.0.1:6006:6006"   # loopback only
    environment:
      PHOENIX_ENABLE_AUTH: "false"
      PHOENIX_TELEMETRY_ENABLED: "false"
      PHOENIX_DEFAULT_RETENTION_POLICY_DAYS: "14"
```

**Traces hold your prompts, tool output and any secret a command printed.** That's why it stays on loopback, keeps 14 days instead of forever, and never runs on a shared box.

## Claude Code

Claude Code speaks OpenTelemetry once you turn it on. A small wrapper starts Phoenix, waits for it, and launches `claude` with these set:

```bash
CLAUDE_CODE_ENABLE_TELEMETRY=1
OTEL_TRACES_EXPORTER=otlp
OTEL_EXPORTER_OTLP_PROTOCOL=http/protobuf
OTEL_EXPORTER_OTLP_ENDPOINT=http://127.0.0.1:6006
OTEL_RESOURCE_ATTRIBUTES=openinference.project.name=claude-code
OTEL_LOG_USER_PROMPTS=1
OTEL_LOG_TOOL_DETAILS=1
OTEL_LOG_TOOL_CONTENT=1    # so a trace shows what each command printed
```

Plain `claude` stays untraced; `trace.ts run` is the traced one.

## oh-my-pi

Three lines in `~/.omp/agent/.env`:

```bash
OTEL_EXPORTER_OTLP_TRACES_ENDPOINT=http://127.0.0.1:6006/v1/traces
OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT=true
OTEL_SERVICE_NAME=omp
```

## What I use it for

- **Checking the claim.** "Tests pass" becomes the actual command and its actual output.
- **Debugging the agent, not the code.** When a run goes sideways, the trace shows where: the file it never read, the subagent that got a vague brief, the retry loop. I have a read-only investigator agent that pulls a session from Phoenix's API and explains what went wrong.
- **Tuning the harness.** One audit session came out at 52 million prompt tokens, 97% of them cache reads. That trace is why my search and scout subagents now run on a cheaper model.

Without traces, an agent that works in the background is a black box with a confident summary on top.
