---
title: "Running AI Agents Safely: Permission Modes and Sandboxing"
description: "How to run autonomous AI agents safely: permission modes and the bypassPermissions foot-gun, workspace isolation, and what to gate vs. allow."
date: 2026-06-04
updated: 2026-12-25
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "ai agent security"
secondaryKeywords: ["ai agent sandboxing", "claude code permission modes", "bypasspermissions safety", "autonomous agent guardrails"]
tags: ["Security", "Guardrails", "Autonomous", "Internals"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is the safest way to run autonomous AI coding agents?"
    a: "Defense in depth, not a single switch. The per-action permission prompt is one gate; once you turn it off for unattended speed (bypassPermissions), safety has to come from structure: run each agent in a container or VM, scope its filesystem and credentials, keep destructive operations out of reach, observe every action, and audit. Gate the few genuinely dangerous things; let the rest flow."
  - q: "Is it safe to run Claude Code with --permission-mode bypassPermissions?"
    a: "Not on your own computer without isolation. Anthropic's docs, read 25 Dec 2026, say to use it only in isolated environments such as containers or VMs without internet access. A git worktree gives the agent its own branch and folder, but it doesn't limit what the agent can read, change, delete or send elsewhere on your computer. For fewer prompts with a safety check, use Claude Code's auto mode."
  - q: "How do you sandbox an AI agent?"
    a: "Run the whole agent in a container or VM with limited network access and no production secrets. A git worktree only gives the agent its own branch and folder; it is not a sandbox. Add deny rules and a PreToolUse hook as policy gates, and validate untrusted input before the agent acts on it."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Security for autonomous agents isn't one
switch — it's <strong>defense in depth</strong>. The per-action <strong>permission prompt</strong> is one
gate, but the moment you turn it off for unattended speed (<code>bypassPermissions</code>), you've removed most of the interactive checks — so safety has to become <strong>structural</strong>:
run it in a container or VM, scope the filesystem and credentials, keep destructive ops out of reach, observe
every action, and audit. <strong>Gate the few genuinely dangerous things; let the rest flow.</strong></p></div>

The whole
point of an agent is that it acts without asking you about every step — which is also exactly what makes
security a real design question, not an afterthought. This post is a practical map of the layers that
keep autonomous agents safe, grounded in how a [multi-agent harness](/#what) actually wires them.

## The core tension: autonomy vs. a gate

Coding agents ship with a built-in gate: the **permission prompt**. In Manual mode Claude Code
asks before most edits, shell commands and network requests. That's great when a human is watching — and useless when the entire premise
is "run a hive of agents unattended overnight." You can't approve a prompt you're asleep for. If the prompts are wearing you down in the daytime too, see [why Claude Code keeps asking for permission](/blog/why-does-claude-code-keep-asking-for-permission/).

So autonomous setups reach for the other end of the dial. In Munder Difflin that's its own **Auto Mode**, which is
on by default and starts each Claude Code agent with `--permission-mode bypassPermissions`. It is not Claude Code's auto mode.

Know what that default means. Anthropic's [permission modes page](https://code.claude.com/docs/en/permission-modes),
read 25 Dec 2026, says to use bypass mode only in isolated environments such as containers or VMs without
internet access, and your own computer is not one. [Is Claude's dangerously skip permissions flag
safe?](/blog/is-claude-dangerously-skip-permissions-safe/) lists what still holds and how to switch the default
off. If you do run it, the safety has to live somewhere else: the rest of this post. In an interactive terminal, a bypass session can also make edits that plan mode would block, as [how to use Claude Code plan mode](/blog/how-to-use-claude-code-plan-mode/) explains. To swap bypass for Claude Code's classifier based auto mode on one agent, see [Rethinking Claude Code best practices, explained](/blog/rethinking-claude-code-best-practices/).

{% img "note-1" %}

## When the prompt is off, structure is your safety

If you can't rely on a human clicking "approve," you make the dangerous things structurally hard to
reach. Five layers do most of the work.

**1. Isolate the workspace.** Run each agent in its own [git worktree](/blog/claude-code-git-worktrees-vs-hive/),
so its changes go to a throwaway branch in a separate directory. If the agent stays in that folder, a bad night is a branch you can delete. But a worktree doesn't lock the agent in. It shares one Git repository with your main checkout, so a bypass agent can still delete or force push your other branches, and it can reach files outside its folder. Unattended bypass sessions also need a container or VM.

**2. Shrink the blast radius.** In the hive's own folder, only the coordinating main process
commits, the [single-committer pattern](/blog/single-committer-git-pattern/). In your project repos an agent
can run git, and in bypass mode a force push can run without asking, so protect your branches on the remote. The same instinct applies to everything sharp: keep
production credentials out of the agent's environment, and scope its filesystem access.

**3. Keep a programmable gate.** Turning off the *prompt* doesn't mean turning off *policy*. Claude
Code's **PreToolUse hook** fires before every tool call — Munder Difflin already wires one on every tool
(it uses it to animate the live office floor), and that exact hook point is where you can inspect a tool
call and allow, ask, or **deny** it. A few lines of policy at PreToolUse — "never let `rm -rf` outside
the worktree," "block writes to `.env`" — is a gate that works even when no human is watching. By default a hook that crashes lets the call through, so set `"onFailure": "block"` (Claude Code v2.1.295 or later). (More on
the lifecycle in [Claude Code hooks, explained](/blog/claude-code-hooks-explained/).)

**4. Don't trust input from outside.** The moment an agent acts on input from beyond its own session —
a webhook, a Slack message, an issue body — that input is untrusted. The harness's Slack integration is
the model to copy: every inbound request is size-capped, HMAC-verified against a signing secret and replay-guarded to a five-minute window *before it is parsed*. An oversized request gets a `413`; a bad signature or an old timestamp gets a `403`.
Validate at the boundary, then let the agent act.

**5. Observe and audit.** You can't secure what you can't see. An [append-only event
log](/blog/append-only-event-log-agents/) records events in order, each with a timestamp. Munder Difflin's log covers coordination, such as messages, task changes and agent starts and exits, not every command an agent runs. For that, read the agent's own session transcript. In bypass mode critical calls don't wait by themselves: write an
ask rule for each one, and matching calls still prompt. See [native
approvals](/blog/human-in-the-loop-approving-ai-agents/).

{% img "note-2" %}

## What to gate vs. what to allow

Security theater is gating everything until the human rubber-stamps a hundred prompts and stops reading.
The goal is a *narrow* gate. A reasonable default policy:

**Gate (require a human, or simply disallow):**

- Destructive or irreversible actions — dropping data, deleting branches, `rm -rf`, force-push.
- Spending real money — provisioning paid infra, large API spend, anything with a bill.
- Touching secrets or production — reading credentials, writing to a prod database, deploying.
- Network calls to systems of record outside the sandbox.

**Allow (let it flow; in bypass mode, only inside a container or VM):**

- Reads — inspecting code, running searches, reading docs.
- Edits **inside the agent's own worktree**, where a mistake is usually a bad branch.
- Running the test suite and build — in fact, [make tests the agent's bar](/blog/claude-code-automation-while-you-sleep/) for "done."

The dividing line is *reversibility*. If a mistake is a `git checkout` away from undone, let the agent
move; if it isn't, gate it.

## A safe-by-default setup checklist

Before you let agents run unattended:

1. Each agent in its **own worktree** (or at least its own branch), never shared main.
2. **No production credentials** in the agent's environment — dev/sandbox only.
3. A **PreToolUse policy** for the handful of actions you never want to happen.
4. An **audit log** you can read in the morning.
5. **Bypass mode only inside a container or VM**, with little or no internet access. Elsewhere, use Claude Code's auto mode or keep prompts on.
6. The genuinely critical routed to a **human gate**. In bypass mode that takes an explicit ask rule for each action.

The pattern is always
the same: autonomy where mistakes are cheap, gates where they're not, and isolation so "cheap" stays
cheap. [Munder Difflin](/#how) gives you lifecycle hooks, an event log and optional git
worktrees. It doesn't give you a container or VM, and it starts Claude Code agents in bypass mode by default, so
sort out both before an unattended run. It is a free and open source desktop app that runs a team of AI agents for all kinds of knowledge work: [download it](/#install).
