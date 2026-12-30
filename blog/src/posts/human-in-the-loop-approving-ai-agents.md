---
title: "AI Agent Approval: How Do You Make Agents Ask Before They Act?"
seoTitle: "AI Agent Approval: Make Agents Ask Before They Act"
description: "Set up AI agent approval in Munder Difflin: ask-first, the Ask me list and a yes for each hand off, with what each one covers and what it misses."
date: 2026-06-04
updated: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "ai agent approval"
secondaryKeywords: ["approving ai agents", "approve ai agent actions", "make ai agents ask before acting", "ai agent circuit breaker"]
tags: ["Guides", "Human-in-the-Loop", "Security"]
faq:
  - q: "Do agents in Munder Difflin ask by default?"
    a: "Usually no. A new office starts on autonomous. Some tools still prompt. To change the default, open Settings, then Autonomy & Budgets, switch Autonomy to ask-first and press Save. Agents you added before keep their old start command until you change it and restart them."
  - q: "Does ask-first make an AI agent safe?"
    a: "No. It lowers a risk. Each engine decides what it asks about, an agent can miss an instruction, and a yes can be a mistake. Keep backups, and keep logins and keys an agent shouldn't use out of its reach."
  - q: "How do you approve AI agents without clicking yes all day?"
    a: "Ask before spending, deleting, sending, publishing or changing access. Let agents read ordinary notes. For drafts and edits, approve the plan and then the changes. If you've stopped reading the prompts, you get too many."
  - q: "Can I approve from my phone?"
    a: "Not a hand off: that yes is given in our app on your computer, and there's no phone app of ours. Claude Code's own permission prompts are separate. Anthropic's Remote Control can bring those to your phone on a paid Claude plan. Team and Enterprise need an Owner to enable it first."
  - q: "What is the difference between Ask me and ask-first?"
    a: "On ask-first, the engine decides which tool calls need a prompt. It can also allow or block a call outright. Ask me is a list in the Inbox with questions that agents chose to put to you."
---

For AI agent approval in Munder Difflin, set **Autonomy** to **ask-first**. Check older agents' commands, remove any flag that skips prompts and restart those agents. Write what needs your yes into each role. For work from other AI apps, turn on **Ask me before each hand off**. These steps lower risk. None makes an agent safe. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=human-in-the-loop-approving-ai-agents&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Where do you say yes to an agent?

In three places. A new office starts with agents on **autonomous**, which means agents can act without asking.

| Where you say yes | What waits for you | What it doesn't cover |
|---|---|---|
| The agent's own screen, on **ask-first** | A tool call its engine wants to ask about | What that engine allows by itself |
| **Inbox**, **Ask me** | A question an agent puts to you | Whatever the agent doesn't ask about |
| **Inbox**, with **Ask me before each hand off** on | Hand offs, messages and temps from connected AI tools | Searches, answers to task questions and later actions |

For the idea behind this, read [human in the loop AI agents](/blog/human-in-the-loop-ai-agents/).

## How do you set agents to ask first?

Change one setting, then update the agents you already have.

1. Open **Settings**, then **Autonomy & Budgets**.
2. Under **Autonomy**, switch **autonomous** to **ask-first** and press **Save**. It counts for agents you add to this office from now on. A Cloud Office keeps its own setting.
3. Open an agent you added earlier and press **Show details**. Its **Command** can still hold a flag that tells the engine not to ask, such as `--permission-mode bypassPermissions` for Claude Code or `-a never` for Codex.
4. If you customized the line, remove only the flag. Otherwise, press **Use the resolved command** if shown.
5. Press **Restart now**. Repeat for each agent.

<figure class="mg" data-scene="handbell"><img src="/blog/assets/media/human-in-the-loop-approving-ai-agents/handbell.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person turns a wall switch from autonomous to ask-first. A new agent takes a small brass bell and rings before it opens a drawer. An agent from before opens drawers without ringing, until the person gives it a bell and presses Restart now. Tapping the scene plays it again."><figcaption>From autonomous to ask-first: remove the old flag, then press Restart now.</figcaption></figure>

On ask-first, our app doesn't add that flag. The prompt appears on that agent's screen, so read what it wants to run before you answer. The engine's own rules decide what it asks about:

* **Claude Code** can start in its own auto mode, where [a second model reviews actions instead of you](https://code.claude.com/docs/en/permission-modes). To answer most prompts for edits and commands yourself, add `--permission-mode default` in **Command** and press **Restart now**.
* **Codex** can edit files and run commands [without asking](https://learn.chatgpt.com/docs/agent-approvals-security). Our app can allow writes in extra folders. It can also enable network access in Git worktrees and Cloud Offices.
* **OpenCode**, on our Pro, Max and Teams plans, starts with a rule that [allows nearly everything](https://opencode.ai/docs/permissions/). Write your own rules there first.

## What should an agent ask you about?

Above all, about steps you can't undo. Our view, by kind of work:

| Kind of work | Autonomy | Needs your yes |
|---|---|---|
| Reading and summarizing notes | Either one | Nothing, if the folder holds no secrets |
| Drafts and edits | **ask-first** | The plan first, then the changes |
| Sending, spending, deleting, publishing | **ask-first** | Every single step |
| Work from other AI apps | **ask-first** | Each hand off, message and temp, too |

Paste this into **Role** under **Show details**, or into **Role: what this agent owns** when you add an agent:

```text
For drafts and edits, get my approval for the plan and then for the proposed changes. Ask me before you spend money, delete or overwrite anything, send or publish anything, change who has access, or go beyond the task. Put the question on the task, say what you would do, and wait for my answer. If you lack a login or key, stop and tell me.
```

<figure class="mg" data-scene="paperplane"><img src="/blog/assets/media/human-in-the-loop-approving-ai-agents/paperplane.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Five paper planes with small agents circle a sunny office and land on a long desk. One, labelled Ask me, hovers beside a person and shows a question mark. The person sticks a note labelled Answer on its wing, and it lands too. Tapping the scene plays it again."><figcaption>One task waits under Ask me for your Answer. The others go on.</figcaption></figure>

In the office where the task lives, open **Inbox**, then **Ask me**. Type a short reply and press **Answer**. Read the [plan](/blog/how-to-use-claude-code-plan-mode/) or the changes before you say yes.

The orchestrator's own brief already tells it to ask you about destructive steps, real money and scope changes. Both are instructions, not locks. An agent can miss one, so keep logins and keys it shouldn't use out of its reach.

## How do you hold work from other AI apps?

Turn on one switch, which starts off. Open **Integrations**, then **AI tools**. Under **What AI tools may do**, choose **Read and hand off work** and turn on **Ask me before each hand off**. "Each hand off, message and temp waits in the Inbox until you approve it."

This [connection](/blog/connect-munder-difflin-to-ai-with-mcp/) needs Pro on trial or paid. Max and a Teams seat include Pro. The tool can answer questions on work it handed off. The agent sees the tool's reply as yours. The switch excludes Slack and webhooks. A [webhook](/blog/munder-difflin-webhooks/) has its own **strict** mode. A temp outside [allowed folders](/blog/ai-agent-folder-permissions/) may need approval or be refused.

## What does the circuit breaker do?

It steps in when an agent runs away, not when an agent picks the wrong action. You find **Circuit breaker** in **Settings**, under **Autonomy & Budgets**. It's on from the start and reacts to 8 identical tool calls in a row, for example. First it tells the agent to steer back, then to constrain itself to reading and planning. It can only stop the agent if you turn on **Hard stop**, which starts off. It doesn't watch the orchestrator.

<figure class="mg" data-scene="polisher"><img src="/blog/assets/media/human-in-the-loop-approving-ai-agents/polisher.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent on a floor polisher bumps into the same plant every round. A calm caretaker taps its shoulder, labelled steer, then holds up a sign labelled constrain. Only when a person flips the Hard stop switch does the caretaker pull the plug, labelled stop. Tapping the scene plays it again."><figcaption>Steer, constrain, and stop only with Hard stop on.</figcaption></figure>

## How do you test it?

Give the agent a harmless job. This one tests your instruction, not the engine's own prompts:

```text
Suggest a plan for creating a new file. Ask me to approve the plan and wait. Change nothing.
```

And at the end of a day:

```text
List every choice you made today that I didn't ask for, and every login or paid service you used. Change nothing.
```

## What if an agent still doesn't ask?

Its start command or its engine's rules are the first things to check.

| What you see | Possible cause | What to do |
|---|---|---|
| An older agent never asks | Its **Command** still holds the flag | Repeat steps 3 to 5 |
| A new agent rarely asks | Its engine allows the step | Set that engine's own rules |
| A task stands still | A question waits | **Inbox**, **Ask me** |
| "Waiting for your approval" | A hand off is held | Approve or decline it in the **Inbox** |

## What stays private?

Task questions and answers sit on your office's board, local or cloud. With a hosted model, approval doesn't stop data from reaching its provider. Searches from other AI apps pass through [our relay in plain text](https://munderdiffl.in/connect) and aren't stored there.

More: [several engines in one office](/blog/run-a-mixed-engine-office/) and [all guides](/blog/topics/guides/). [Munder Difflin](https://harnessmd.com/download?src=human-in-the-loop-approving-ai-agents&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* Anthropic: [permission modes](https://code.claude.com/docs/en/permission-modes), [Remote Control](https://code.claude.com/docs/en/remote-control)
* OpenAI: [approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security). OpenCode: [permissions](https://opencode.ai/docs/permissions/)
* Our app and its [public source](https://github.com/HarnessMD/munder-difflin), read 30 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/human-in-the-loop-approving-ai-agents/motion.css"><script defer src="/blog/assets/media/human-in-the-loop-approving-ai-agents/motion.js"></script>
