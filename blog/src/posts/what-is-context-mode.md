---
title: "What Is Context Mode? A Plugin That Keeps Tool Output Out of Context"
description: "Context Mode is a free plugin that keeps tool output out of a coding agent's context window. How it works, a pinned install and its limits, 15 Dec 2026."
date: 2026-12-15
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "context mode"
secondaryKeywords: ["what is context mode", "context mode claude code", "context mode plugin", "context mode install", "mksglu context mode"]
tags: ["Concepts", "Context Engineering", "Claude Code"]
faq:
  - q: "What does Context Mode do?"
    a: "It keeps tool output out of a coding agent's context window. Its README says the plugin runs the agent's tool work in a local sandbox, keeps the full output in a SQLite index on your machine, and gives the agent the part it asks for."
  - q: "Is Context Mode free?"
    a: "The README says the plugin is free forever, at home and at work. It is source available under the Elastic License 2.0. Context Mode Gateway is a separate hosted service with its own account and subscription."
  - q: "How do I install Context Mode in Claude Code?"
    a: "The README gives two commands: claude plugin marketplace add mksglu/context-mode, then claude plugin install context-mode@context-mode. To pin a version, use the npm route with the release number, such as npm i -g context-mode@2.2.20, then context-mode setup --agents claude-code. Restart Claude Code and run /ctx-doctor."
  - q: "Does Context Mode send my data anywhere?"
    a: "The README says the plugin has zero telemetry and keeps its data in ~/.context-mode on your machine. It lists four network calls, each one started by you or your agent, such as fetching a page your agent asks for."
  - q: "Which agents does Context Mode work with?"
    a: "The README lists 11: Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code (Copilot) and ZCode. Each has its own install command."
---

Context Mode is a free, local plugin that keeps tool output out of a coding agent's context window, and we think it suits anyone whose long sessions fill up fast. It runs tool work in a local sandbox, stores the full output on your machine, and hands the agent only the part it asks for. Checked 15 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-context-mode&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

| Fact | Value | Source |
| --- | --- | --- |
| Repo | `mksglu/context-mode`, created 23 Feb 2026 | [GitHub](https://github.com/mksglu/context-mode) |
| License | Elastic License 2.0 (ELv2), "a source-available license" | [README](https://github.com/mksglu/context-mode#license) |
| Stars | 40,445 on 15 Dec 2026 | [GitHub](https://github.com/mksglu/context-mode) |
| Latest release | v2.2.20, published 13 Dec 2026 | [Releases](https://github.com/mksglu/context-mode/releases) |
| Agents listed | 11: Claude Code, Codex, Gemini CLI, Qwen Code, Pi, OMP, OpenCode, Copilot CLI, Kiro, VS Code (Copilot), ZCode | [README](https://github.com/mksglu/context-mode#install) |
| Install, Claude Code | `claude plugin marketplace add mksglu/context-mode`, then `claude plugin install context-mode@context-mode` | [README](https://github.com/mksglu/context-mode#install) |
| Needs | Node 24.15.0 or later | [package.json](https://github.com/mksglu/context-mode/blob/main/package.json) |

## What is Context Mode?

**Context Mode is a plugin that keeps large tool results out of your agent's context window**. The repo describes it as a "Free, local plugin that keeps tool output out of your coding agent's context window."

The problem, in the [README's](https://github.com/mksglu/context-mode) words: "A coding agent reads files, runs commands and fetches pages, and every result goes into its context window."

It installs an MCP server, hooks and skills into each agent. The README says the plugin is "free forever". Context Mode Gateway is "a separate hosted service with its own account and subscription"; this page covers the free plugin only. For six plugins by job, and what each one runs by itself, see our [Claude Code plugins list](/blog/best-claude-code-plugins/).

<figure class="mg" data-scene="funnel"><img src="/blog/assets/media/what-is-context-mode/funnel.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a tall stack of yellow paper strips labelled tool output pours into a sky funnel. Most strips drop into a blue box beside it, and one small mint card slides out of the funnel spout into a soft white frame labelled context window. Tap the funnel to pour the stack again."><figcaption>Context Mode keeps tool output out of the context window, per its README, read 15 Dec 2026.</figcaption></figure>

## How does it work?

**A hook catches big tool calls, a sandbox runs them, and SQLite FTS5 keeps the full output for search**. In the README's words, the plugin "runs that work in a local sandbox, keeps the full output in a SQLite index on your machine, and gives the agent the part it asks for."

The README's How it works section, in short:

1. **A hook checks each call.** A `PreToolUse` hook stops a page fetch, a full file read over 16,384 bytes or a `cat` of one file, and names the `ctx_*` tool to use instead.
2. **The sandbox runs the work.** `ctx_execute` runs code or a shell command, and only what it prints comes back. The README calls the script approach Code Mode: "only what the script prints reaches the context".
3. **The index keeps the rest.** The full output goes into SQLite FTS5 tables in one `context.db` per project under `~/.context-mode`.
4. **Search reads it back.** `ctx_search` ranks matches with BM25 and returns snippets of at most 800 bytes.
5. **Compaction keeps state.** When the agent's window is compacted, a state block of at most 2,048 bytes comes back through `ctx_resume`.

On 36 bench rows with 10 KB or more of raw output, the plugin's median reply is 99.4% smaller than the raw output, in a bench of 1 Nov 2026. In one full debugging session, 281,261 bytes of raw output became 3,266 bytes in context. These are the project's own figures.

<figure class="mg" data-scene="drawer"><img src="/blog/assets/media/what-is-context-mode/drawer.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a lilac box labelled sandbox shakes and prints one short mint slip. Behind it, a long stack of yellow pages slides into a blue drawer labelled SQLite FTS5, and the drawer closes. A sky tab labelled ctx_search pulls the drawer open and lifts out one page. Tap the drawer to search again."><figcaption>The sandbox runs the work and SQLite FTS5 keeps the full output, per the README, read 15 Dec 2026.</figcaption></figure>

## How do you install it safely?

**Pin the exact release, read the source at that tag, and keep your agent's permission prompts on**. A plugin like this runs code with your agent's permissions. The README says code from `ctx_execute` "runs on your host as your user, with your files, your network and your environment except the preload variables".

The README's Claude Code commands name no version, but "The npm route works for every agent", and npm takes one. On 15 Dec 2026 the latest release and the npm `latest` tag were both 2.2.20:

```sh
node -v
npm i -g context-mode@2.2.20
context-mode setup --agents claude-code
```

Then restart the agent and run `/ctx-doctor`; "Each check prints PASS or a fix command."

Before you run it, read the source for that exact tag: [v2.2.20 on GitHub](https://github.com/mksglu/context-mode/tree/v2.2.20). Note that `context-mode upgrade` runs `npm i -g context-mode` per the README, which moves you off the pin.

<figure class="mg" data-scene="padlock"><img src="/blog/assets/media/what-is-context-mode/padlock.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a yellow padlock hangs open on a blue tag that reads v2.2.20. A soft white page labelled read the source unfolds beside it, and when the page folds shut, the padlock clicks closed. Tap the padlock to open it and start again."><figcaption>Pin the release tag v2.2.20, published 13 Dec 2026, per the releases page.</figcaption></figure>

## What are its limits?

**The sandbox keeps output out of the context, not code away from your machine**. The README says so: "Here 'sandbox' means the output stays in the sandbox and out of the context."

Other edges the README names:

* **Deny rules match text.** Your agent's Bash deny and ask rules apply to `ctx_execute`, but "A command the code builds while it runs, by joining or decoding strings, stays outside that text".
* **Setup differs by agent.** Hooks arrive in the plugin package for Claude Code, Gemini CLI and Qwen Code, in a hook file for Codex, Copilot CLI, Kiro, VS Code and ZCode, and as a plugin inside OpenCode, Pi and OMP. Codex asks again to trust the hooks "after each plugin update".
* **Windows.** It needs Git for Windows, since "the shell tools run in Git Bash".
* **One project, one machine.** The plugin's `ctx_search` and `ctx_resume` "read the local `context.db` of one project". Memory across sessions and agents is a Gateway feature.
* **Search saves less.** Search replies carry the matching text, so they save a median of 77.2%, in the bench of 1 Nov 2026. These are the project's own figures.

On telemetry, the project's own words are "Zero telemetry" and "It uses the network for four calls, each one started by you or your agent."

Our view: Context Mode puts into code the ideas in [Context Engineering for AI Agents: Budgeting the Window](/blog/context-engineering-for-ai-agents/). Since it installs an MCP server, [Claude Code MCP Servers: How to Add One, Scopes and .mcp.json](/blog/how-to-add-an-mcp-server-to-claude-code/) explains where that server lives. To cut how many files an agent reads in the first place, see [what Graphify is and when a code graph is worth it](/blog/what-is-graphify/). For code that changes all day, see [what CodeGraph does and what it sends out](/blog/what-is-codegraph/). More explainers sit in the [Concepts hub](/blog/topics/concepts/).

## Sources

* [mksglu/context-mode](https://github.com/mksglu/context-mode), repo and README, read 15 Dec 2026
* [Releases](https://github.com/mksglu/context-mode/releases), v2.2.20 published 13 Dec 2026
* [package.json](https://github.com/mksglu/context-mode/blob/main/package.json) and [plugin manifest](https://github.com/mksglu/context-mode/blob/main/.claude-plugin/plugin.json), version 2.2.20, read 15 Dec 2026
* [npm dist tags](https://registry.npmjs.org/-/package/context-mode/dist-tags), `latest` 2.2.20, read 15 Dec 2026
* [Install guide](https://contextmode.ai/docs/engine/install) and [Security guide](https://contextmode.ai/docs/engine/security) on contextmode.ai, read 15 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-context-mode/motion.css"><script defer src="/blog/assets/media/what-is-context-mode/motion.js"></script>
