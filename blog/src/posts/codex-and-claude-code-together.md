---
title: "How Do You Use Codex and Claude Code Together Without Losing Control?"
seoTitle: "How to Use Codex and Claude Code Together, Step by Step"
description: "Codex and Claude Code together: one builds, the other reviews. Three ways that work today, one shared rules file, and a hand off note you can copy."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "codex and claude code together"
secondaryKeywords: ["use codex in claude code", "claude code and codex", "codex plugin for claude code", "codex mcp server"]
tags: ["Guides", "Codex", "Claude Code", "Multi-Agent"]
faq:
  - q: "Can I use Codex inside Claude Code?"
    a: "Yes, with OpenAI's Codex plugin for Claude Code. It adds commands such as /codex:review for a read only review and /codex:rescue to hand Codex a task. You need Node.js 18.18 or later and either ChatGPT access to the Codex command line or an OpenAI API key. Read on the plugin's GitHub page on 30 Dec 2026."
  - q: "Does codex mcp-server still work?"
    a: "Not in current Codex releases. OpenAI's docs, read 30 Dec 2026, say the codex mcp-server command and the separate codex-mcp-server program have been removed, and that setups which start either one must migrate before they upgrade Codex. Codex can still connect to other MCP servers."
  - q: "Do Codex and Claude Code read the same rules file?"
    a: "They can. Codex reads AGENTS.md. Claude Code supports it from 2.1.277, with some exceptions before 2.1.281. By default, it loads when no CLAUDE.md, .claude/CLAUDE.md or CLAUDE.local.md is in or above your working folder. Your personal ~/.claude/CLAUDE.md does not count. To share the file, put @AGENTS.md in a CLAUDE.md beside it."
  - q: "Does the Codex plugin use my Claude plan or my ChatGPT plan?"
    a: "Each tool uses its own account. With subscriptions, the plugin's Codex work counts toward your Codex limits and Claude Code uses your Claude plan. After the included limit, eligible Codex requests on Plus and Pro can automatically use existing credits. If either uses an API key, that work is billed separately."
  - q: "Which one should build and which one should review?"
    a: "Either can do either job. What matters is that the reviewer didn't write the code. Pick the builder you know best, give the other one read only work, and swap the roles on another task if you want to compare."
---

Use Codex and Claude Code together by giving them different jobs: one builds, the other checks, and you decide what gets merged. Run them in two terminals, or call Codex from Claude Code with OpenAI's plugin. Keep one shared rules file and pass the work on with a short written note. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=codex-and-claude-code-together&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Why use coding agents from two makers?

For a second opinion from a different model. Anthropic's [best practices](https://code.claude.com/docs/en/best-practices) say a Claude Code subagent by default runs the same model or a smaller one, so you get "a fresh pair of eyes" but "not a smarter answer". A model from another maker is a different reader, not a smarter one by default. It may question a choice the first one took for granted. It can also be wrong, so its findings are questions for you, not orders.

If one tool with a fresh session already finds what you need, stay with one. Our post on [mixed teams and identical agents](/blog/the-clone-army-trap-mixed-swarm-vs-identical-agents/) has more on when variety helps.

## Which three ways work today?

Two terminals, OpenAI's plugin inside Claude Code, or an app that runs both.

**1. Two terminals.** Claude Code builds in the first. When it stops, open Codex in the same folder and type:

```
/review
```

Choose uncommitted changes or compare branches. [Codex](https://learn.chatgpt.com/docs/code-review) reports findings without editing files. When Codex builds, stage approved new files before Claude Code's [`/code-review`](https://code.claude.com/docs/en/code-review-local). Some defaults skip pushed commits. Specify branches for committed changes, as in `/code-review main...my-feature`. Omit `--fix` to request a report only. Block edits in permissions before reviewing.

<figure class="mg" data-scene="wobble"><img src="/blog/assets/media/codex-and-claude-code-together/wobble.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A round agent, labelled builds, finishes a chair and quietly puts its foot under the short leg. A square agent, labelled checks, lifts the foot away and the chair tips over. The square agent only points, the round one repairs the leg, and a person sits down. Tapping the scene plays it again."><figcaption>The checker points at the short leg. The builder fixes it.</figcaption></figure>

**2. The plugin.** OpenAI's [Codex plugin](https://github.com/openai/codex-plugin-cc) needs `Node.js` 18.18 or later and either ChatGPT access to the Codex command line or an OpenAI API key. [Review it first](https://code.claude.com/docs/en/plugins/security). It can run code with your permissions. Run each line in Claude Code. If Codex is installed but signed out, run `!codex login` afterward.

```
/plugin marketplace add openai/codex-plugin-cc
/plugin install codex@openai-codex
/reload-plugins
/codex:setup
```

`/codex:review` is read only and takes no extra instructions. `/codex:adversarial-review` is read only too, questions the design, and does take your own text. `/codex:rescue` hands Codex a task, so there it can change code.

OpenAI warns the optional review gate can loop and drain usage limits quickly. It uses Claude's response, so leave it off for an independent review. Monitor it whenever enabled. The plugin last changed on 8 July 2026. It uses the [experimental Codex app server](https://learn.chatgpt.com/docs/mcp-server), unsupported for production workloads.

Older guides connect Codex as an MCP server (a standard way to plug tools into an agent) with `codex mcp-server`. OpenAI has removed that command.

**3. An app that runs both.** Each tool gets its own session, and the app can keep the messages and the task list. This helps once you run more than two sessions.

## What does the checker get to see?

The task, the rules, the diff and the raw test output. The checker is never the builder, and it shouldn't get the builder's chat or its summary of how well things went. That story is what you want checked.

Let the checker read, and run tests in isolation once you approve, but not edit. The builder makes the fixes. After two rounds without agreement, you decide. [How AI agents verify their own work](/blog/how-ai-agents-verify-their-own-work/) has more on proof.

Have the builder fill in this note. Remove secrets before sharing. In the Codex terminal, choose **Custom review instructions** under `/review`.

```
HAND OFF NOTE
Task: [what was asked, word for word]
Done means: [what must be true at the end]
Branch and base: [branch] against [base]
Files changed: [list]
Test command and its full output: [paste]
Not tested: [list, or "I don't know"]
Open questions: [list]

FOR THE CHECKER
You didn't write this code. Compare the diff with the task and
the rules file. Run tests in isolation only with my approval. List any skipped.
Report each problem with file, line and how to reproduce it.
Mark guesses as guesses.
Skip style. Never edit, delete, install, send, commit, push, merge or deploy.
If you find nothing, say what you checked.
```

A useful finding, as an invented example: "`src/refund.ts`, line 48, rounds each item before adding. Three items at 0.335 give 1.02. Rounding the total to cents with ties up gives the required 1.01." You can check that in a minute. "Refund logic could be cleaner" you can't.

<figure class="mg" data-scene="fishbowl"><img src="/blog/assets/media/codex-and-claude-code-together/fishbowl.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A round agent in a big glass bowl of water tells a long story, but only bubbles come out. Three dry sheets slide through a slot to a square agent outside, labelled task, diff and test output. It ticks two and holds the third against the glass. Tapping the scene plays it again."><figcaption>The checker gets the papers, not the speech.</figcaption></figure>

## How do both tools read the same rules?

Put the shared rules in `AGENTS.md` at the top of your repository. Codex [reads it](https://learn.chatgpt.com/docs/agent-configuration/agents-md) before it starts, along with any in the folders down to where you work. An `AGENTS.override.md` in a folder wins over the `AGENTS.md` there. By default Codex stops adding files at 32 KiB in total.

Claude Code [supports `AGENTS.md`](https://code.claude.com/docs/en/memory) from 2.1.277. Use 2.1.281 or later to avoid early exceptions. By default, Claude loads it if no `CLAUDE.md`, `.claude/CLAUDE.md` or `CLAUDE.local.md` is in or above your working folder. `~/.claude/CLAUDE.md` does not count. To import `AGENTS.md`, put this in a `CLAUDE.md` beside it.

```
@AGENTS.md

## Claude Code
[rules for Claude Code only]
```

Start fresh sessions. Check `/context all` in Claude Code 2.1.281 or later. Ask Codex which instructions loaded. Rules guide both tools. Permissions restrict actions.

<figure class="mg" data-scene="scarf"><img src="/blog/assets/media/codex-and-claude-code-together/scarf.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two agents on a sofa knit one scarf from both ends, one with stripes and one with dots, and end in a knot. A person hangs up one card with the name of the shared rules file and a striped pattern. They knit again, the whole scarf has stripes, and a cat wears it. Tapping the scene plays it again."><figcaption>Two knitters, one pattern.</figcaption></figure>

## How do you keep track of who did what?

Keep one board, even if it's a text file, and let nothing pass without your yes. An invented example:

| Task | Builder | Checker | State | Your yes |
| --- | --- | --- | --- | --- |
| Refund rounding | Claude Code | Codex | In review | |
| CSV export | Codex | Claude Code | Merged | 3 Jan |

Only one tool writes in a folder at a time. If both build, give each its own git worktree. Pushes, merges, deployments, deletions and new packages wait for your yes. If you need several Claude Code sessions rather than two makers, see [agent teams](/blog/claude-code-agent-teams/).

## Do they share a plan or a limit?

No. The plugin uses your local Codex account. Each tool has its own limits. With an API key, [OpenAI bills Codex usage at API rates](https://learn.chatgpt.com/docs/auth). After the included limit, eligible Codex requests on Plus and Pro can [use existing credits automatically](https://learn.chatgpt.com/docs/pricing). [Check both tools' limits](/blog/codex-vs-claude-code-usage-limits/).

If you live in the [European Economic Area or Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf) or the [United Kingdom](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf), use Claude Team or Enterprise for work. Anthropic's consumer terms there rule out business use.

[Munder Difflin](https://harnessmd.com/download?src=codex-and-claude-code-together&cta=end) runs Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More: [Guides hub](/blog/topics/guides/).

More on this: see our [AI agent guides for engineers](/blog/for/engineers/).

## Sources

Read 30 Dec 2026:

* OpenAI: [Codex plugin for Claude Code](https://github.com/openai/codex-plugin-cc), [Codex MCP server removal](https://learn.chatgpt.com/docs/mcp-server), [Code review](https://learn.chatgpt.com/docs/code-review), [Custom instructions](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
* Anthropic: [Memory and instruction files](https://code.claude.com/docs/en/memory), [/code-review](https://code.claude.com/docs/en/code-review-local), [Best practices](https://code.claude.com/docs/en/best-practices), [Plugin security](https://code.claude.com/docs/en/plugins/security)

<link rel="stylesheet" href="/blog/assets/media/codex-and-claude-code-together/motion.css"><script defer src="/blog/assets/media/codex-and-claude-code-together/motion.js"></script>
