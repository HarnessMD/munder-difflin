---
title: "Codex Hooks: How to Block a Tool Call Before It Runs"
seoTitle: "Codex Hooks: Events, Config and onFailure Block"
description: "Codex hooks run your scripts or MCP tools at 14 events. Since rust-v0.173.0, onFailure block stops a tool when its PreToolUse check fails."
date: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "codex hooks"
secondaryKeywords: ["codex cli hooks", "codex pretooluse hook", "codex hooks config", "codex onfailure block", "codex hooks vs claude code hooks"]
tags: ["Guides", "Hooks", "Codex", "Engines"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What are Codex hooks?"
    a: "Scripts or MCP tools that Codex runs at fixed points in a session, such as before a tool call or when a turn stops. OpenAI's hooks docs, checked 2 Dec 2026, list 14 events, from SessionStart to SessionEnd. Command and mcp_tool handlers run; prompt and agent handlers are parsed but skipped."
  - q: "Where do I put Codex hooks?"
    a: "In a hooks.json file, or inline under [hooks] in config.toml. The user file is $CODEX_HOME/hooks.json, which is ~/.codex/hooks.json on macOS and Linux when CODEX_HOME is unset. A trusted project uses .codex/hooks.json, and the system file on macOS and Linux is /etc/codex/hooks.json. A new or changed hook is skipped until you trust it in /hooks."
  - q: "How do I block a command with a Codex PreToolUse hook?"
    a: "Print JSON with hookSpecificOutput.permissionDecision set to \"deny\" and a permissionDecisionReason, or exit with code 2 and write the reason to stderr. Codex also accepts the older shape with decision set to \"block\" and a reason."
  - q: "What does onFailure block do in Codex?"
    a: "It makes a hook that fails stop the action instead of letting it go ahead. The rust-v0.173.0 release notes, published 2 Dec 2026, say supported synchronous command and MCP tool hooks can set it, and a failed PreToolUse check then prevents the tool from running. The default is continue. The hooks docs page did not mention onFailure when we checked it on 2 Dec 2026."
  - q: "How are Codex hooks different from Claude Code hooks?"
    a: "Both use events such as PreToolUse and Stop, the same three levels of event, matcher group and handler, and exit code 2 to block. Codex reads hooks.json or config.toml and runs command and mcp_tool handlers. Claude Code reads settings.json files and also runs http, prompt and agent handlers. Both now offer onFailure with a block value."
---

Codex hooks are scripts or MCP tools that Codex runs at fixed points in a session, such as `PreToolUse` before a tool call, and a hook there can deny the call. Since [rust-v0.173.0](https://github.com/openai/codex/releases/tag/rust-v0.173.0), released 2 Dec 2026, a hook with `onFailure` set to `block` also stops the tool when the check itself fails. Checked 2 Dec 2026.

## What are Codex hooks?

A Codex hook is a rule that says "when this event fires, run this handler". OpenAI's [hooks docs](https://learn.chatgpt.com/docs/hooks) call hooks "an extensibility framework for Codex" that let you "run scripts or MCP tools during the agentic loop". Only `command` and `mcp_tool` handlers run; `prompt` and `agent` handlers "are parsed but skipped". New to Codex? Start with [what Codex is](/blog/what-is-codex/).

Hooks are on by default, and matching command hooks for one event start at the same time. Hooks that no admin policy manages "must be reviewed and trusted before they run", so a new or changed hook is skipped until you trust it in `/hooks`.

## Which events can a Codex hook use?

The hooks docs list 14 events, checked 2 Dec 2026. For tool events, the matcher filters on the tool name.

| Event | When it runs | What it can do | Source |
| :--- | :--- | :--- | :--- |
| `SessionStart` | A session starts or resumes | Add context | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `SubagentStart` | A subagent starts | Add context; can't stop it | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `UserPromptSubmit` | Before your prompt is sent | Add context or block the prompt | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `PreToolUse` | Before a tool call | Deny it, rewrite its input, add context | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `PermissionRequest` | Codex is about to ask for approval | Allow or deny | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `PostToolUse` | After a tool produces output | Replace the result with feedback; can't undo it | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `PreCompact`, `PostCompact` | Before and after compaction | Stop with `continue: false` | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `PreModelRequest`, `PostModelRequest` | Each model request attempt | Log only | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `SubagentStop` | A subagent finishes | Keep the subagent going | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `Stop` | A turn stops | Keep Codex going with your reason as a new prompt | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `Interrupt` | You interrupt a turn | Record it; can't prevent it | [Docs](https://learn.chatgpt.com/docs/hooks) |
| `SessionEnd` | The main thread ends | Advisory only | [Docs](https://learn.chatgpt.com/docs/hooks) |

<figure class="mg" data-scene="doorbell"><img src="/blog/assets/media/codex-hooks/doorbell.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A row of yellow doorbells sits on a soft white board on a white background, each with a sky label: SessionStart, UserPromptSubmit, PreToolUse, PostToolUse and Stop. The bells ring one after another from left to right, and a small blue light blinks above each bell as it rings. Tapping a bell rings it again."><figcaption>Codex hooks fire at 14 events: OpenAI's hooks docs, checked 2 Dec 2026.</figcaption></figure>

## Where do Codex hooks go?

Codex reads a `hooks.json` file, or the same hooks inline under `[hooks]` in `config.toml`, in each of these places:

- **System:** `/etc/codex/hooks.json` on macOS and Linux, `%ProgramData%\OpenAI\Codex\hooks.json` on Windows
- **User:** `$CODEX_HOME/hooks.json`, which is `~/.codex/hooks.json` on macOS and Linux when `CODEX_HOME` is unset
- **Project:** `.codex/hooks.json`, loaded only from trusted project layers

Enabled plugins can also bring hooks, by default from `hooks/hooks.json` in the plugin root. If one layer has both `hooks.json` and `[hooks]` in `config.toml`, Codex loads both and warns at startup. To turn hooks off, set `hooks = false` under `[features]`.

Our example: this `config.toml` entry follows the inline TOML in the hooks docs, plus `onFailure` from the rust-v0.173.0 notes, spelled as in that tag's source. It runs a guard before every Bash command:

```toml
[[hooks.PreToolUse]]
matcher = "^Bash$"

[[hooks.PreToolUse.hooks]]
type = "command"
command = '/bin/bash "$(git rev-parse --show-toplevel)/.codex/hooks/check_secrets.sh"'
timeout = 30
statusMessage = "Checking Bash command"
onFailure = "block"
```

`timeout` is in seconds, 600 by default for most hooks. The git root path follows the docs' advice.

## How do you block a tool call with a Codex hook?

A `PreToolUse` hook blocks a call in one of three documented ways: print JSON with `hookSpecificOutput.permissionDecision` set to `"deny"` and a `permissionDecisionReason`, print the older `decision: "block"` shape with a `reason`, or exit with code 2 and write the reason to stderr. The hook gets `tool_name` and `tool_input` on stdin; for Bash and `apply_patch`, the command is in `tool_input.command`.

By default a hook that fails does not stop the action. The docs page, checked 2 Dec 2026, says MCP hook errors "don't block the operation" and does not mention `onFailure`. The [rust-v0.173.0 release notes](https://github.com/openai/codex/releases/tag/rust-v0.173.0), published 2 Dec 2026 at 02:16 UTC, say: "Supported synchronous command and MCP tool hooks can set `onFailure` to `block`. A failed `PreToolUse` check then prevents the tool from running."

[Pull request #62831](https://github.com/openai/codex/pull/62831), merged 20 Nov 2026, fills in the rest. The default is `continue`, which keeps the old behaviour, and "a failed `PostToolUse` check withholds the result of a tool that already ran". In the [rust-v0.173.0 source](https://github.com/openai/codex/blob/rust-v0.173.0/codex-rs/hooks/src/events/pre_tool_use.rs), a `PreToolUse` command hook that exits with any code other than 0 or 2 is marked failed. Checks that passed behave as before. Codex does not load a hook with `onFailure = "block"` that is `async` or runs on `SessionEnd`, `PreModelRequest` or `PostModelRequest`, and warns "onFailure:block requires a synchronous hook that supports blocking".

<figure class="mg" data-scene="sieve"><img src="/blog/assets/media/codex-hooks/sieve.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A sky sieve hangs over a soft white bowl on a white background, with a lilac tag on its rim that reads onFailure block. Blue cards that read passed fall through the mesh into the bowl, while a yellow card that reads failed stays caught on top. Tapping the sieve shakes it, the blue cards drop again and the yellow card stays put."><figcaption>With onFailure set to block, a failed PreToolUse check stops the tool: rust-v0.173.0 notes, 2 Dec 2026.</figcaption></figure>

## What does a Codex hook that guards secrets look like?

Our example: this is the `check_secrets.sh` script that the config above points to. It reads the event JSON on stdin and blocks any Bash command that mentions a `.env` file:

```bash
#!/bin/bash
set -e
cmd=$(jq -r '.tool_input.command')
case "$cmd" in
  *.env*)
    echo "Blocked: this command touches a .env file." >&2
    exit 2 ;;
esac
exit 0
```

For `git status` the script exits 0 and the command runs. For `cat .env` it exits 2, so Codex blocks the call with the stderr line as the reason. `set -e` makes the script exit with an error if `jq` is missing, and `onFailure = "block"` turns that failure into a block instead of a pass. To cover file edits too, widen the matcher to `^(Bash|apply_patch)$`, since `apply_patch` also puts its patch in `tool_input.command`.

Our view: matching text in a command is easy to get around. The docs make a similar point: "Treat tool hooks as a useful guardrail, not a complete enforcement boundary".

<figure class="mg" data-scene="turnstile"><img src="/blog/assets/media/codex-hooks/turnstile.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A blue turnstile stands on a white background. A sky card that reads git status slides up, the mint arm turns and the card passes through. A lilac card that reads cat .env slides up next, the arm stays locked and a yellow tag that reads Blocked drops onto the card. Tapping the turnstile replays both cards."><figcaption>Our example: cat .env is blocked by exit code 2, per OpenAI's hooks docs, checked 2 Dec 2026.</figcaption></figure>

## How do Codex hooks compare with Claude Code hooks?

Both use events such as `PreToolUse` and `Stop`, three levels of event, matcher group and handler, and exit code 2 to block. The differences, from the Codex docs and the [Claude Code hooks reference](https://code.claude.com/docs/en/hooks), both checked 2 Dec 2026:

| | Codex | Claude Code |
| :--- | :--- | :--- |
| Config | `hooks.json` or `[hooks]` in `config.toml` ([docs](https://learn.chatgpt.com/docs/hooks)) | `hooks` in `settings.json` files ([reference](https://code.claude.com/docs/en/hooks)) |
| Events listed | 14 ([docs](https://learn.chatgpt.com/docs/hooks)) | 34 ([reference](https://code.claude.com/docs/en/hooks)) |
| Handlers that run | `command`, `mcp_tool` ([docs](https://learn.chatgpt.com/docs/hooks)) | `command`, `http`, `mcp_tool`, `prompt`, `agent` ([reference](https://code.claude.com/docs/en/hooks)) |
| Block when a hook fails | `onFailure`, since rust-v0.173.0 ([notes](https://github.com/openai/codex/releases/tag/rust-v0.173.0)) | `onFailure`, since v2.1.295; v2.1.328 for `mcp_tool` ([reference](https://code.claude.com/docs/en/hooks)) |

Our [Claude Code hooks guide](/blog/claude-code-hooks-explained/) covers the other side, and [how to install Codex CLI](/blog/how-to-install-codex-cli/) gets Codex ready.

## Where does Munder Difflin fit?

We think it fits if you run Codex next to Claude Code or Gemini CLI. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin), read 2 Dec 2026, says of engines: "Each agent picks its own, so one office can mix them." The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

<link rel="stylesheet" href="/blog/assets/media/codex-hooks/motion.css"><script defer src="/blog/assets/media/codex-hooks/motion.js"></script>
