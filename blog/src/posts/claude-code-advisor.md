---
title: "Claude Code Advisor Turns Off on 5 January: How to Keep a Second Opinion"
seoTitle: "Claude Code Advisor Turns Off: Keep a Second Opinion"
description: "The Claude Code advisor turns off from 5 January 2027. The date for your account, how to keep it a little longer, and a reviewer subagent file to copy."
date: 2026-12-27
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude code advisor"
secondaryKeywords: ["claude advisor", "claude code second opinion", "claude code advisor deprecated", "claude code reviewer subagent"]
tags: ["Guides", "Claude Code", "AI Agents", "Workflow"]
faq:
  - q: "When does the Claude Code advisor turn off?"
    a: "On 5 January 2027 UTC for Claude subscriptions and Anthropic Console accounts. On 20 January 2027 UTC for Enterprise organizations billed through AWS Marketplace, and for Claude Platform on AWS and Claude Models on Google Cloud (Anthropic managed) with Claude Code v2.1.353 or later. From Anthropic's advisor docs, read 27 Dec 2026."
  - q: "How do I turn the Claude Code advisor back on?"
    a: "Set CLAUDE_CODE_ENABLE_DEPRECATED_ADVISOR to 1 in your shell, your user settings or managed settings, then restart Claude Code. It needs v2.1.353 or later. Anthropic's docs, read 27 Dec 2026, say it is ignored in project and local settings."
  - q: "Is the advisor tool in the Claude API ending too?"
    a: "Anthropic's changelog entry of 21 Dec 2026 is about Claude Code: the CLI, Claude Desktop and VS Code. The Claude API page for the advisor tool, read 27 Dec 2026, lists it as in beta."
  - q: "Does the advisor work on Amazon Bedrock?"
    a: "No. Anthropic's advisor docs, read 27 Dec 2026, say it isn't available on Amazon Bedrock, Google Cloud's Agent Platform or Microsoft Foundry."
  - q: "Does a reviewer subagent use up my plan?"
    a: "Yes. Anthropic's cost docs, read 27 Dec 2026, say a subagent's own requests still draw on your usage. Depending on your plan and seat, Fable can bill to usage credits instead of your included limits."
---

The Claude Code advisor turns off on 5 January 2027 for Claude subscriptions and Console accounts, and on 20 January for some AWS and Google Cloud customers. For a second opinion after that, Anthropic points to a subagent on a stronger model. This page is for engineers who want one set up today. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-code-advisor&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is the Claude Code advisor?

It is a second, typically stronger model that Claude can consult in the middle of a task. Anthropic's [advisor docs](https://code.claude.com/docs/en/advisor), read 27 Dec 2026, give three such moments: before committing to an approach, when an error keeps coming back, and before calling a task done. The advisor reads the full conversation, and Claude decides when to ask.

Why stop it? Anthropic's [changelog entry](https://claude.com/changelog/claude-code-advisor-turns-off-by-default) of 21 Dec 2026 says models have become much more capable, so most tasks no longer need a second model.

## When does the advisor turn off for my account?

On 5 or 20 January 2027, depending on how you reach Claude. Dates are UTC, from the advisor docs:

| How you use Claude Code | Advisor turns off |
| --- | --- |
| Claude subscription or Anthropic Console account | 5 January 2027 |
| Enterprise organization billed through AWS Marketplace | 20 January 2027 |
| Claude Platform on AWS, or Claude Models on Google Cloud (Anthropic managed) | 20 January 2027, with Claude Code v2.1.353 or later |

On the last row with an older version, turn it off yourself with `/advisor off`.

<figure class="mg" data-scene="hotline"><img src="/blog/assets/media/claude-code-advisor/hotline.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two desk telephones labelled advisor glow on two desks, one marked subscriptions and Console, one marked Claude Platform on AWS. A calendar tears to 5 January and the left phone goes dark as its cable drops out. It tears to 20 January and the right phone goes dark. A person flips a switch labelled set to 1 and the left phone lights up again. Tapping the scene plays it again."><figcaption>First subscriptions and Console. One variable, set to 1, brings it back for now.</figcaption></figure>

## Can you keep the advisor a little longer?

Yes, for now, with one environment variable on Claude Code v2.1.353 or later. Add it to your user settings, `~/.claude/settings.json`, then restart Claude Code:

```json
{
  "env": {
    "CLAUDE_CODE_ENABLE_DEPRECATED_ADVISOR": "1"
  }
}
```

Anthropic's [environment variable docs](https://code.claude.com/docs/en/env-vars) say it also works from your shell or managed settings, and is ignored in project and local settings. So committing it to the repo does nothing. The changelog says "for now", so use the time to move.

## What does Anthropic suggest instead?

One strong model, chosen with `/model`. The advisor docs say Claude Code has been optimized to run without it, and compare the other routes:

| Option | When the stronger model runs |
| --- | --- |
| `/model opus` | From your next request onward |
| `/model opusplan` | Opus in plan mode, then Sonnet carries out the plan |
| A subagent with `model` set | For the whole task you hand it |

Only the last one gives you a separate reviewer. For the middle one, see [how to use plan mode](/blog/how-to-use-claude-code-plan-mode/).

## How do you set up a second opinion today?

Save this file as `~/.claude/agents/second-opinion.md` to have it in every project, or under `.claude/agents/` in a repo to share it with your team:

```markdown
---
name: second-opinion
description: Read only second opinion on a plan, a recurring bug or finished work. Use before committing to an approach and before calling a task done.
tools: Read, Grep, Glob
model: opus
effort: high
---

You are a second reviewer. You did not write this work.

1. Read the goal, the plan and the diff in your task message. If one is
   missing, say so first.
2. Open every changed file, and search for the code that calls it.
3. Look for wrong assumptions, missed callers, edge cases, unsafe input
   and steps with no test.

Report the problems by severity. For each one give the file, the line,
why it matters and the smallest fix. Mark guesses as guesses. List what
you could not check. If you found nothing serious, say so.
```

Then call it with one line:

```text
@agent-second-opinion Review the auth change before I commit. Give it the goal, the plan, the changed files and the full diff.
```

Three fields do the work, per Anthropic's [subagent docs](https://code.claude.com/docs/en/sub-agents), read 27 Dec 2026:

* **`tools`** makes it read only: no edits. A subagent with Bash can still change files, so Bash is left out. That also rules out `git diff`, which is why your line asks for the diff.
* **`model`** should be stronger than your main one. `opus` suits a Sonnet session. But Opus is the [default](https://code.claude.com/docs/en/model-config) on Pro, Max, Ultra, Team and the Anthropic API, and there `opus` gives you the same version again. On Enterprise the default is Opus 5.5, and in that session `opus` stays on 5.5 too. Write `fable` instead, if your account has it. On some plans Fable bills to usage credits.
* **`effort`** is set here because your session's level doesn't carry over to a different model.

While it runs, `/tasks` shows which model it is on. If Claude can't find the new file, restart Claude Code.

## How is a subagent different from the advisor?

The advisor reads the full conversation, while a subagent starts fresh, with one task message that Claude writes. It also gets your `CLAUDE.md` files and a git status snapshot, but not the chat. In our view that is half the value: it can't be talked round by an argument it never saw.

<figure class="mg" data-scene="note"><img src="/blog/assets/media/claude-code-advisor/note.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left an old agent with round glasses reads a paper roll that runs across the floor, labelled advisor: the full conversation. On the right the author slides a single note, labelled one task message, through a hatch into a separate room. The reviewer opens filing drawers labelled Read, Grep, Glob, while a pencil sits locked under a glass dome labelled no edits, and slides a short list back. Tapping the scene plays it again."><figcaption>Same job, different view of your work.</figcaption></figure>

Custom subagents also start in the background by default, and the report comes back in a later turn. Don't commit before it does.

## What does a second opinion not catch?

Anything that only shows when the code runs, for a start. We would plan for four gaps:

* **Runtime failures.** This reviewer reads code. It can't do a test run.
* **Missing context.** It can't know what your message leaves out.
* **A shared blind spot.** The author and the reviewer can both miss the same bug.
* **The wrong goal.** Good code for the wrong request passes review.

So keep the tests, and keep a person on [the decisions that should reach a human](/blog/human-in-the-loop-ai-agents/). Our look at [whether agent swarms work](/blog/do-agent-swarms-work/) also puts a test suite first.

<figure class="mg" data-scene="bug"><img src="/blog/assets/media/claude-code-advisor/bug.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two agents labelled author and reviewer, wearing the same tinted glasses, lean over a long sheet of paper while a small beetle strolls across it unseen, and both nod. The sheet rides a conveyor belt into a machine labelled test run, a bell rings and the beetle pops out under a glass jar. Tapping the scene plays it again."><figcaption>Two readers missed it. The test run did not.</figcaption></figure>

## Can the reviewer come from another maker?

Yes, with more than one engine. [Munder Difflin](https://harnessmd.com/download?src=claude-code-advisor&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for, so one can write and another can review. More how to pages: our [Guides hub](/blog/topics/guides/).

## Sources

All from Anthropic, read 27 Dec 2026:

* [The experimental advisor in Claude Code turns off in January](https://claude.com/changelog/claude-code-advisor-turns-off-by-default)
* [Advisor tool in Claude Code](https://code.claude.com/docs/en/advisor)
* [Create custom subagents](https://code.claude.com/docs/en/sub-agents)
* [Environment variables](https://code.claude.com/docs/en/env-vars)
* [Model configuration](https://code.claude.com/docs/en/model-config)

<link rel="stylesheet" href="/blog/assets/media/claude-code-advisor/motion.css"><script defer src="/blog/assets/media/claude-code-advisor/motion.js"></script>
