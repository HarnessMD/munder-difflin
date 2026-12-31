---
title: "Claude Code Automation: Let Agents Build While You Sleep"
description: "Claude Code automation that runs overnight: a Stop hook loop, the right permission mode, and guardrails so you wake up to progress, not chaos."
date: 2026-06-04
updated: 2026-12-29
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude code automation"
secondaryKeywords: ["overnight ai coding", "autonomous agents", "run claude code while you sleep"]
tags: ["Guides", "Automation", "Autonomous", "Claude Code"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "How do I make Claude Code keep working without me approving every step?"
    a: "Start it in auto mode, where a classifier model reviews actions and blocks the ones it judges risky, and pair that with a loop so the agent picks up the next task on its own. Bypass mode turns off most prompts and safety checks. Anthropic's docs, read 27 Dec 2026, say to use it only in an isolated container or virtual machine without internet access."
  - q: "Is it safe to run AI coding agents unattended overnight?"
    a: "Only as safe as the place they run in and the limits you set. Use an isolated container or virtual machine without your secrets, or Claude Code's auto mode, which Anthropic says does not guarantee safety. Keep the task small, send deletes, spending and scope changes to a person, and read the log in the morning."
  - q: "What does an agent do when it runs out of work overnight?"
    a: "In a well-built loop it simply stops. The autonomous loop only continues an agent while it has unread tasks in its inbox; when the queue is empty, the Stop hook lets it finish instead of spinning."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>Claude Code automation</strong> that
runs overnight needs three things: an <strong>autonomous loop</strong> so agents pick up the next task
themselves (built on the <code>Stop</code> hook), a <strong>permission mode that skips routine
approvals</strong> so they don't stall waiting for you, and <strong>guardrails</strong> — a clear
escalation policy plus an audit log — so you wake up to progress, not chaos. Autonomy and guardrails
are the same project, not opposites.</p></div>

The dream is simple: describe what you want, close the laptop, and find it built in the morning. The
reality is achievable — but only if you build the *guardrails* with the same care as the *autonomy*. An
agent that never stops to ask is powerful; an agent that never stops to ask *and* has no boundaries is
a liability. This guide shows how to set up overnight Claude Code automation that's actually safe to
leave running.

## The two ingredients of autonomy

For an agent to work unattended, it has to clear two hurdles that normally require you:

1. **It can't stop to ask permission for every action.** In Claude Code's Manual mode an agent pauses for approval before
   many operations. Multiply that by a night of work and it'll be stalled on the first prompt while you
   sleep.
2. **It can't stop when a task ends.** Finishing one task and going idle is the opposite of overnight
   progress. The agent needs to reach for the next piece of work on its own.

Solve both and you have automation. Solve them *carelessly* and you have a runaway. The art is solving
them with the brakes already installed.

## Ingredient 1 — Skip routine approvals (deliberately)

Two of Claude Code's permission modes run almost everything without asking, and they are not equal. From Anthropic's
[permission modes page](https://code.claude.com/docs/en/permission-modes), read 27 Dec 2026:

* **Auto mode** (`--permission-mode auto`). A classifier model reviews actions before they run and
  blocks the ones it judges risky. It needs no container, though one adds protection. After 3 blocks
  in a row, or 20 in total, it can stop and wait for you. Anthropic says it "does not guarantee
  safety".
* **Bypass mode** (`--permission-mode bypassPermissions`). Almost everything runs with no such check.
  Anthropic says to use it only in an isolated container or virtual machine without internet access.

Munder Difflin has its own **Auto Mode** toggle, on by default, and it uses the second one: Claude
Code agents start with `--permission-mode bypassPermissions`. For an overnight run, put the app and
the work in a virtual machine without your secrets and with a limited network, or
[give each agent you add Claude Code's auto mode](/blog/rethinking-claude-code-best-practices/). See
[is the skip permissions flag safe?](/blog/is-claude-dangerously-skip-permissions-safe/)

The important word is **deliberately.** Bypassing approvals is a real grant of authority, so you pair
it with the boundaries below. Use bypass mode only when you've scoped the work and a mistake can't
reach anything you need. To approve most edits and commands yourself, start the agent with
`--permission-mode default`. With our toggle off, Claude Code can still start in its own auto mode.

{% img "note-1" %}

## Ingredient 2 — The autonomous loop

The second ingredient is the loop that keeps an agent moving from one task to the next without you
handing it each one. The elegant way to build it is on Claude Code's **Stop hook** — the hook that
fires when an agent is about to finish a turn.

The mechanism, in plain terms: when an agent tries to stop, a hook checks whether it has any unread
work waiting in its inbox. If it does, the hook returns *"don't stop — here's what's next,"* and the
agent keeps going. If the inbox is empty, the hook lets it finish. Two safeguards keep this from
becoming an infinite loop: a flag that prevents blocking a stop twice in a row, and a per-agent cursor
so each task is surfaced exactly once. The full mechanics are in
[Claude Code hooks, explained](/blog/claude-code-hooks-explained/).

The crucial property for overnight work: the loop is **driven by a queue, not a timer.** An agent
continues only while it has tasks; when the work runs out, it stops cleanly instead of spinning or
inventing busywork. You're not setting a duration — you're filling a queue and letting the team drain
it.

v0.1.6 adds **scheduled missions** — the harness itself dispatches recurring directives to any agent on
a timer you set. A 30-minute floor-check mission pointing at Michael (body: 'Are all agents making
progress? Re-engage anyone idle.') turns the orchestrator into a self-healing system: even if the floor
goes quiet, Michael wakes up, reads the hive state, and re-engages stuck agents without you touching
anything. For cloud schedules, see [Claude routines](/blog/claude-code-routines/).

## Ingredient 3 — Guardrails (the part that makes it safe)

This is where most "let it run overnight" experiments go wrong. Autonomy is easy; *bounded* autonomy is
the work. Four guardrails turn an unattended run from reckless to routine.

### An explicit escalation policy

Decide, in writing, what the agents are **not** allowed to do on their own — and have those things
escalate to a human queue instead of executing. A good default critical list:

- **destructive operations** (anything hard to undo),
- **spending real money**,
- **scope changes** (work drifting from what you asked), and
- **conflicts** the team can't resolve.

In a hive, the [orchestrator](/blog/how-the-god-orchestrator-works/) enforces this: routine decisions
it makes itself, critical ones it routes to an approvals queue — the
[human-in-the-loop approvals](/blog/human-in-the-loop-ai-agents/) that keep an overnight run safe. You
come back in the morning to a short list of "I needed your call on these," not a pile of irreversible
actions.

### Bounded scope

Don't point an unattended team at "improve the codebase." Give it a concrete, finishable goal: "add
validation to these three forms, with tests." Bounded scope means the queue drains to empty — which,
remember, is what makes the agents stop. Unbounded scope is how you get motion without progress.

### A full audit log

Every action and message should be recorded so you can reconstruct the night. A single-committer git
repo doubles as that log: each coordination step is a commit you can read back in order. When you wake
up, "what happened while I was out?" has a precise answer, not a guess.

### Start small, then extend the leash

Run a 30-minute unattended session before you run an 8-hour one. Watch what the agents do with the
autonomy you've granted, tighten the escalation policy where they overstepped, and only then extend the
duration. Trust is earned by observation, not assumed.

{% img "note-2" %}

## A realistic overnight setup

Putting it together, a sane overnight automation looks like this:

1. **Scope a finishable goal** and break it into tasks.
2. **Pick the permission mode:** Claude Code's auto mode, or bypass mode inside an isolated virtual machine.
3. **Let the orchestrator route** the tasks into agents' inboxes; the autonomous loop keeps them
   working through the queue.
4. **Keep the escalation policy tight** so anything risky lands in the approvals queue instead of
   happening.
5. **Close the laptop.** Agents drain the queue, escalate the few things that need you, and stop when
   the work is done.
6. **Review the audit log** in the morning — and the short approvals list.

That's automation you can actually sleep through, because the system is built to *stop and ask* exactly
when it should. It's the practical version of running a coordinated team while you're away, the same
muscle as [running multiple Claude Code agents](/blog/how-to-run-multiple-claude-code-agents/) — just
with you out of the room.

## What's still not realistic

Honesty matters here. Unattended agents are great at well-specified, bounded work and at grinding
through a queue. They're *not* a substitute for your judgment on ambiguous design calls, and they
shouldn't be handed open-ended mandates with money or production access. The right mental model is a
diligent overnight shift with a clear ticket list and a manager who escalates — not a genie. Keep the
goals concrete and the guardrails tight, and the overnight shift earns its keep.

---

Munder Difflin gives you [everything an overnight hive needs](https://munderdiffl.in/#why): an autonomous Stop-hook loop, an Auto Mode toggle that skips most
approvals, an orchestrator that escalates only the critical few, and a git audit log of the night.
[Download Munder Difflin](https://munderdiffl.in/#install) to let a hive of Claude Code agents build
while you sleep; it's free and open source.
