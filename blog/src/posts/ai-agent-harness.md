---
title: "AI Agent Harness: Build One Reliable Agent With a Checker"
description: "An AI agent harness is everything around the model. The parts it needs, where each lives in Munder Difflin, and one daily job set up with a checker agent."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai agent harness"
secondaryKeywords: ["agent harness", "harness engineering", "what is an agent harness", "reliable ai agents"]
tags: ["Use Cases", "creators"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is an AI agent harness?"
    a: "Everything around the model that makes it a worker you can rely on: a written job, a folder, memory, tools, a record of the work, a checker agent, a person who signs off, limits, and a schedule."
  - q: "Do I need to code to build an agent harness?"
    a: "Not in Munder Difflin. You fill in fields when you add an agent, send a brief from Home and set a schedule in Automations."
  - q: "Why add a checker agent?"
    a: "A second agent reads the doer's file against the same job description and inputs, and writes what is wrong in its own file, without editing the doer's file."
  - q: "Can an agent harness run every morning on its own?"
    a: "Yes. A Weekly schedule in Automations sends the brief on the days and time you pick. Schedules on your computer run while the app is open; a Cloud Office runs them with your computer off."
  - q: "Does a harness make an agent safe to leave alone?"
    a: "No. It makes mistakes easier to catch. An agent can reach anything your account can, so start in a new empty folder and keep a person reading the result."
---

An AI agent harness is everything around the model that lets an agent finish a job you can trust: the job, folder, memory, tools, limits, checks and a person's sign off. This page maps each part to a screen, then builds one daily job: a job description in, two agents set up, `summary.md` and `check.md` out. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-agent-harness&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

Krish Naik's video [What is Harness Engineering? The 8 Components Behind Every Reliable AI Agent](https://www.youtube.com/watch?v=rAKtSB3c1AQ) (4 Dec 2026) explains the idea. Its point, in our words: a smarter model alone does not make an agent dependable; the environment around it, and checks against real evidence, do.

## What is an AI agent harness, in plain words?

It is the job, workspace, rules and checks you wrap around a model so the same task comes out right every day. The concept and its history are in [What Is Harness Engineering?](/blog/what-is-harness-engineering/). This page is the hands on part.

## Which parts does a harness need, and where do they live?

Our list has nine, and each has a place you can open in Munder Difflin.

| Part | What it does | Where it lives |
| --- | --- | --- |
| A written job | Says what the agent owns and what done means | **Role** and **Goal** in **Add an agent** |
| A workspace | Holds the inputs and the outputs as files | **Folder** |
| Recall | Keeps what agents learned | **Memory**, which searches what every agent wrote down |
| Reach | The tools it may use | **Capabilities**: MCP servers, skills and tools |
| A record | Shows the work and who has it | **Tasks**, and the agent's **Terminal** tab |
| A second reader | Checks the work against the input | A checker agent, added the same way |
| A person's gate | Holds an agent's question until you answer | **Inbox**, under **Ask me** |
| Limits | Stops runaway work | **Token limit** under **Budget**, and the circuit breaker |
| A clock | Runs it again | **Automations** |

The circuit breaker, in the words of the [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), "watches every agent for loops, error storms and runaway spend".

## What job will we make reliable?

A morning summary of support emails for a made up candle shop, written by one agent and checked by another.

Sample input:

```text
job.md
Shop: Bramblewick Candles (made up)
Each weekday, read every email in support/ whose file name
starts with today's date (one .txt per email).
Write summary.md: one line per email with file, sender,
what they want, and Urgent yes or no.
Urgent means a refund, a broken item, or a second email
about the same order.
Never reply to anyone. Never move or delete an email.
Done: every email dated today has exactly one line.

support/ on 11 Dec
2026-12-11-mabel-1.txt  Mabel Wickworth: jar arrived cracked, order 5521
2026-12-11-tobias.txt   Tobias Fernhill: when is Fig and Cedar back?
2026-12-11-mabel-2.txt  Mabel Wickworth: no reply yet on order 5521
```

## How do you set up the doer and the checker?

Two agents share one folder, and one brief starts them. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder named `bramblewick-support`, and put `job.md` and a `support` folder in it. The install guide advises a new empty folder: an agent can reach anything your account can.
2. Open **Agents** and press **Add an agent**. **Name**: `Sorter`. **Role: what this agent owns**: `The daily support summary for Bramblewick Candles`. **Goal: what done looks like, in one line**: `summary.md has one correct line per email dated today`. **Folder**: `bramblewick-support`. Pick a **Provider** and **Model**, for example Claude Code, and press **Add agent**.
3. Press **Add an agent** again. **Name**: `Checker`. **Role**: `Checks Sorter's summary against job.md and the emails`. **Goal**: `check.md says PASS or lists every mistake`. **Folder**: `bramblewick-support`, the same one, so it can read Sorter's file. Our view: pick a different **Provider**, such as Codex, for a second opinion.
4. On each agent's screen, open **Show details** and set a **Token limit** under **Budget**.
5. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Daily support summary, folder bramblewick-support.
1. Sorter: follow job.md and write summary.md.
2. Then Checker: read job.md, every email dated today in
   support/, and summary.md. Write check.md: PASS, or each
   wrong, missing or extra line and why. Never edit summary.md.
3. If check.md is not PASS, Sorter fixes summary.md once and
   Checker checks again. Then tell me in Inbox.
```

Your orchestrator turns it into cards on **Tasks**, where each card shows what it **Waits on**. [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/) has more.

## What does the finished output look like?

Two short files, written for this page to match the input. Your own output will differ, and a person reads it before any customer hears back.

Sample output:

```text
summary.md
# Support summary, 11 Dec 2026
2026-12-11-mabel-1.txt | Mabel Wickworth | jar arrived cracked, order 5521 | Urgent: yes
2026-12-11-tobias.txt | Tobias Fernhill | restock date for Fig and Cedar | Urgent: no
2026-12-11-mabel-2.txt | Mabel Wickworth | second email on order 5521, no reply yet | Urgent: yes
3 emails, 2 urgent.

check.md
# Check, 11 Dec 2026
Read: job.md, 3 emails dated 2026-12-11, summary.md
Round 1: FAIL
2026-12-11-mabel-2.txt was marked Urgent: no. job.md says a
second email about the same order is urgent.
Round 2: PASS
3 emails, 3 lines, none missing, none extra.
Urgent matches job.md on every line.
Only summary.md and check.md are new in the folder.
```

In this sample, round 1 shows why the checker exists: it reads the rules in `job.md`, not the doer's view.

## What must a person check?

The urgent lines, every time: they decide who gets a reply first.

* Open both files with the **IDE** button on an agent's screen and read them in preview.
* For the first week, read the emails yourself. Two agents can share a blind spot.
* Send every customer reply yourself.

For a worked example, see [how our blog checks a draft without a test suite](/blog/ai-agent-swarms-without-tests/).

## How do you run it every weekday?

Put the brief on a schedule in **Automations**.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: `Bramblewick support`. **When**: **Weekly**, which starts on weekdays; set the time to 08:00.
3. **Sends to**: your orchestrator.
4. **Message**: the brief above.
5. Turn the switch on and press **Save**.

Each run lands in **Inbox**. Schedules on your computer run while the app is open; a Cloud Office runs them with your computer off. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) has the rest.

## Where do you start?

Write `job.md` first. If you cannot say what done looks like in one line, no harness will fix it. Run the brief once by hand before you schedule it.

[Download Munder Difflin](https://harnessmd.com/download?src=ai-agent-harness&cta=end)

## Sources

* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026
* Krish Naik's video, linked above, its captions read 11 Dec 2026
