---
title: "Claude Code Plan Mode: Shortcut, Exit and Sidebar (Dec 2026)"
seoTitle: "Claude Code Plan Mode: Shift+Tab, Exit and Default Setting (Dec 2026)"
description: "Press Shift+Tab until the status bar says plan mode on. How to enter, exit and default to Claude Code plan mode, and why /plan can open a sidebar."
date: 2026-09-11
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude code planning mode"
secondaryKeywords: ["claude plan mode", "claude code plan mode shortcut", "how to exit plan mode in claude code", "claude code plan mode vs auto mode", "claude code plan mode vs accept edits", "opusplan"]
tags: ["Guides", "Claude Code", "Getting Started", "Human-in-the-Loop"]
faq:
  - q: "What is Claude Code plan mode?"
    a: "It is one of Claude Code's permission modes. Claude reads files, runs shell commands to explore and writes a plan. Its edit tools usually wait until you approve the edit or the plan, but a shell command that runs during planning can change files."
  - q: "What is the shortcut for plan mode in Claude Code?"
    a: "Shift+Tab cycles permission modes. A new terminal session with no mode set starts in auto mode, and from there plan mode is usually three presses away. Where Shift+Tab does nothing on Windows, try Alt+M. Sessions that open plans in a sidebar skip plan mode, so start those with claude --permission-mode plan."
  - q: "How do you exit plan mode in Claude Code?"
    a: "Approve the plan, or press Shift+Tab while no approval prompt is open. At the approval prompt, press Esc first, because Shift+Tab there approves the plan. Approving switches the session to the mode named in the option you picked, and Claude starts editing."
  - q: "Why does /plan open a sidebar in Claude Code?"
    a: "In Claude Code 2.1.346 or later, /plan can open the plan in a sidebar when the session starts in fullscreen mode in a terminal at least 110 columns wide. Claude then stays in your current permission mode and can edit files while it plans, if that mode allows it. For plan mode, start with claude --permission-mode plan."
  - q: "Can Claude run shell commands in plan mode?"
    a: "Yes, and they can change files. When auto mode is available, its classifier reviews most of them instead of asking you. Otherwise, commands outside the built in read only set ask you first. In a terminal session with bypass permissions available, commands can run with neither check."
  - q: "Which model does Claude Code use in plan mode?"
    a: "The session's model, unless your model setting is opusplan or haiku. The opusplan setting uses Opus in plan mode and Sonnet to carry the plan out. The haiku setting uses Sonnet in plan mode."
---

Claude Code plan mode, or planning mode, is the permission mode where Claude explores your code and writes a plan first. Its edit tools usually wait for your approval. Press Shift+Tab until the status bar shows `⏸ plan mode on`, or start with `claude --permission-mode plan`. Typing `/plan` can open a sidebar instead, where Claude may edit while it plans.

[Munder Difflin](https://harnessmd.com/download?src=how-to-use-claude-code-plan-mode&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its Claude Code agents can plan first too (last section). Checked against Anthropic's [permission modes docs](https://code.claude.com/docs/en/permission-modes) and changelog on 28 Dec 2026.

## What is the Claude Code plan mode shortcut?

Shift+Tab is the shortcut, and plan mode is usually three presses from auto mode, where new terminal sessions start unless you've set another mode. The first press goes to Manual (your start if auto isn't available), the second to accept edits and the third to plan. If Shift+Tab does nothing on Windows, try Alt+M. If the cycle skips plan, you probably have the sidebar described below.

| Way in (checked 28 Dec 2026) | What it does |
| :-- | :-- |
| `claude --permission-mode plan` | Starts that session in plan mode, even where `/plan` opens a sidebar |
| `Shift+Tab` | Cycles Manual, accept edits, plan, then bypass permissions and auto where available |
| `/plan fix the auth bug` | Plans that task, in plan mode or in the sidebar |
| `"defaultMode": "plan"` under `permissions` in `.claude/settings.json` | Terminal sessions in that project start in plan mode |
| `claudeCode.initialPermissionMode: "plan"` in VS Code user or remote settings | Same for the VS Code extension, which ignores project settings here |

## Why does /plan open a sidebar?

Since version 2.1.346, `/plan` can show the plan in a sidebar instead of switching to plan mode. You see it only if the session starts in fullscreen mode in a terminal at least 110 columns wide. Claude then stays in your current mode and, Anthropic says, "can take any action your current mode allows, including edits, while it plans". In auto mode, it may be editing before you've read line one.

In the sidebar, Enter on an empty prompt carries out the plan, and `→` lets you comment on a line first. To get plan mode instead:

* **For one session**: start with `claude --permission-mode plan`.
* **For every session**: in a session that has the sidebar, run `/plugin`, search the **Built-in** tab for `cc-plugin-plan` and disable it. `/plan` and Shift+Tab then enter plan mode again.

Either way, look for `⏸ plan mode on` before you rely on it.

## How do you make plan mode the default?

Put this in the project's `.claude/settings.json`, and terminal sessions there start in plan mode:

```json
{
  "permissions": {
    "defaultMode": "plan"
  }
}
```

In `~/.claude/settings.json` it covers terminal sessions in every project that doesn't set its own mode.

## What can Claude do in plan mode?

Claude can read, search and run shell commands, while its edit tools usually wait until you approve the edit or the plan. It isn't a lock: the docs warn that "a shell command that runs during planning can change your files". What happens to a command depends on the session, and the first case that matches applies:

* **Interactive terminal session with bypass permissions available**: edits and commands can run without a prompt. Anthropic says not to rely on plan mode's blocks here.
* **Auto mode available and `useAutoModeDuringPlan` on** (the default): a classifier reviews shell commands, except some critical path removals, instead of asking you. Set it to `false` in `~/.claude/settings.json` to be asked yourself.
* **Auto mode unavailable, or that setting off**: commands outside the built in read only set ask you first.

From 16 February 2027, in 2.1.348 or later, permission prompts can replace that classifier in some sessions, such as those on Amazon Bedrock or in VS Code with telemetry off.

Plans are saved under `~/.claude/plans/` by default. Set `plansDirectory` to a project path such as `./plans` if a teammate should read them first, as in [approving AI agents without a queue](/blog/human-in-the-loop-approving-ai-agents/).

{% img "note-1" %}

## How do you exit plan mode in Claude Code?

To leave without approving, press Shift+Tab while no approval prompt is open. At the prompt, press Esc first, because Shift+Tab there approves the plan. You land in the next mode of the cycle, often auto, so read the status bar. When the plan is ready, you can choose:

* **Yes, and use auto mode**: approve and continue in auto mode. It reads **Yes, auto-accept edits** when auto mode isn't available. If you started with bypass permissions enabled, it switches to those instead, with no further prompts.
* **Yes, manually approve edits**: approve, then review each edit.
* **No, keep planning**: stay in plan mode and say what to change.

Press Ctrl+G to change the plan in your own text editor first. With `showClearContextOnPlanAccept` set to `true`, the list gains a first option that approves the plan and clears the planning context.

{% img "note-2" %}

## Which model does Claude Code use for planning?

Your session's model, unless your model setting is `opusplan` or `haiku`. With `/model opusplan`, Opus plans and Sonnet carries the plan out. With `haiku`, Sonnet plans ([model configuration](https://code.claude.com/docs/en/model-config), read 28 Dec 2026). Both switches belong to plan mode, so use the flag if you have the sidebar. The [Max plan tips](/blog/claude-code-max-plan-tips/) say what `opusplan` does to your cache.

## Plan mode vs auto mode vs accept edits: which should you use?

Use plan mode to decide what to change, accept edits to let file edits and `rm` through, and auto mode to have a classifier review actions instead of you. Not sure what you want yet? Anthropic's [best practices page](https://code.claude.com/docs/en/best-practices) suggests having Claude interview you until it could write the spec.

* **Pick plan mode if** the change touches several files or the code is new to you.
* **Pick accept edits if** you already know the change and will read `git diff` afterwards.
* **Pick auto mode if** it's a long task you've already planned and nothing in it is sensitive.

If one risky command is the real worry, a [PreToolUse hook](/blog/claude-code-hooks-explained/) can block just that call. See also [why Claude Code keeps asking for permission](/blog/why-does-claude-code-keep-asking-for-permission/) and [how to use Claude Code](/blog/how-to-use-claude-code/).

## What changed in plan mode recently?

The sidebar, above all. Its version is from the docs, the rest from the [changelog](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md), read 28 Dec 2026:

| Version | Change |
| :-- | :-- |
| 2.1.200 | `default` mode renamed Manual |
| 2.1.284 | Auto is the starting mode on every plan and provider (docs: 2.1.283) |
| 2.1.345 | Claude suggests plan mode only when the right approach is unclear |
| 2.1.346 | `/plan` can open a sidebar |
| 2.1.347 | Asks you more often before planning, where your request is unclear |

## Does plan mode work with Munder Difflin?

Yes, if you give that agent the plan flag. In the app source on main, read 28 Dec 2026, Auto Mode is on by default (`autoMode: true` in `src/main/config.ts`), and Claude Code agents then launch with `--permission-mode bypassPermissions` (`src/shared/agentProvider.ts`). That's the case where Anthropic says not to rely on plan mode's blocks ([what that flag turns off](/blog/is-claude-dangerously-skip-permissions-safe/)).

So when you add an agent, pick the model first (that resets the command), then replace that flag in the Command field with `--permission-mode plan`. You approve the plan in that agent's terminal. For several at once, see [managing multiple Claude Code sessions](/blog/manage-multiple-claude-code-sessions/).
