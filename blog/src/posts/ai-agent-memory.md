---
title: "AI Agent Memory: Teach an Agent a Client's Style Once"
seoTitle: "AI Agent Memory on Your Computer: Keep Client Rules"
description: "AI agent memory on your own computer: the kinds of memory an agent needs, and two Munder Difflin agents that keep a client's style rules week to week."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai agent memory"
secondaryKeywords: ["local ai memory", "long term memory for ai agents", "ai memory on your computer", "agent memory local"]
tags: ["Use Cases", "creators"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is AI agent memory?"
    a: "It is what an agent keeps between sessions, so a rule or fact you gave it last week still holds this week. In Munder Difflin, durable rules and notes go in each agent's memory.md, and the Memory screen shows them."
  - q: "Can AI agents have long term memory on my own computer?"
    a: "Yes. The Munder Difflin README says agents, memory and tasks are plain files in a folder you choose. With MemPalace installed, agents search those notes by meaning on your computer."
  - q: "What kinds of memory does an agent need?"
    a: "Four: the session it is in, a handoff when that session is cleared, durable notes such as rules and decisions, and the source files those notes came from."
  - q: "How do I fix a wrong memory?"
    a: "Open Memory, find the rule or note with the box Search or ask the whole office, and press Correct. It fixes the rule or note in its file."
  - q: "Do I need Pro for this?"
    a: "The Memory screen is in the Pro view, which the free plan opens up to a monthly allowance of work tokens. The private cloud copy of memory needs a Pro licence."
---

AI agent memory is what an agent keeps between sessions, so a rule you gave it last week still holds this week. This page shows one client's feedback notes going in, two agents set up in Munder Difflin, and a second week draft that follows the saved rules. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-agent-memory&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

Tina Huang's video [Local AI Memory (build with me)](https://www.youtube.com/watch?v=nPeqb7so9L4) (5 Dec 2026) builds a local memory store on a Raspberry Pi. Her point, in our words: memory kept inside one AI service goes when that account goes, so keep your own copy that any AI can read.

## What kinds of memory does an agent need?

An agent needs four kinds: the session it is in, a handoff, durable notes and the source files.

1. **The session.** What the agent holds in context now. **Compact when context fills** summarises a long one.
2. **The handoff.** With **Clear on a switch of work** on, an agent writes `handoff.md` before its context is cleared.
3. **Durable notes.** Rules and decisions the agent writes to its `memory.md`. With MemPalace installed, every agent can search them by meaning.
4. **The source files.** The notes the rules came from, kept in the agent's **Folder**.

Our view: style rules belong in durable notes, and the source file stays as proof.

## Where does the memory live?

It lives in plain files on your computer. The [Munder Difflin README](https://github.com/HarnessMD/munder-difflin) says: "Agents, memory and tasks are plain files in a folder you choose." So the memory is not locked inside one engine: a writer on Claude Code and a checker on Codex search the same notes. Pro adds an optional, text only cloud copy; [Munder Difflin Office Memory: Shared Memory, Searched by Meaning](/blog/munder-difflin-office-memory/) covers it.

## What goes in?

One week of client feedback and the brief for week 2 go in.

Sample input:

```text
week1-feedback.md
Client: Larkspur Tea Co. (fictional). From Ren Okafor, 2 Dec.
1. Write "tea house", never "tea shop".
2. No exclamation marks.
3. Keep every sentence under 20 words.
4. Write prices as "$18", never "18 USD".
5. End every post with "Brewed slowly in Coonoor."

Week 2 brief, 9 Dec, sent from Home to Quill:
Run md-memory search "Larkspur style rules" and follow every
rule it returns. Then write draft.md, a short post on Ember
Chai: Assam black tea, clove, dried ginger and black pepper.
$18 a tin. Out 14 Dec.
```

## How do you set up the agents?

You check the memory layer, then add a writer and a checker.

1. In **Settings**, **Prerequisites**, press **Check now**. Under **Memory layer**, MemPalace should read **Found**; if not, press **copy** beside its install command and run it in a terminal. In **Memory & Knowledge**, leave **Cross-session recall** on.
2. Make a new empty folder called `larkspur` and put `week1-feedback.md` in it.
3. Open **Agents**, press **Add an agent**. **Name**: Quill. **Role: what this agent owns**: Larkspur Tea Co. posts and their style rules. **Goal: what done looks like, in one line**: `draft.md` follows every saved Larkspur rule. **Folder**: `larkspur`. **Provider**: Claude Code. Press **Add agent**.
4. Press **Add an agent** again. **Name**: Proof. **Role: what this agent owns**: checking Quill's drafts against the client's rules. **Goal: what done looks like, in one line**: `check.md` marks each rule met or missed. **Folder**: `larkspur`. **Provider**: Codex. Press **Add agent**.
5. On **Home**, set **To** to Quill and send the week 1 brief below.

```text
Read week1-feedback.md. Save each of the 5 rules to your
memory.md as a durable rule, tagged Larkspur, with the date
and the file it came from. Do not write a draft yet.
```

The free plan lets you use Pro features up to a monthly allowance of work tokens.

Then open **Memory** and type "Larkspur style rules" into **Search or ask the whole office**. All five rules should come back. If one is worded wrong, press **Correct** to fix it in its file.

## What happens in week 2?

Quill searches its memory before it writes, and Proof checks the draft against the source file. From **Home**, send Quill the week 2 brief above. When `draft.md` is in the folder, send this **To** Proof:

```text
Read draft.md and week1-feedback.md. Write check.md: each
rule, met or missed, with the line that shows it.
```

Sample output:

```text
memory.md (Quill)
## Larkspur Tea Co. style rules (week1-feedback.md, 2 Dec)
- Say "tea house", never "tea shop".
- No exclamation marks.
- Every sentence under 20 words.
- Prices as "$18", never "18 USD".
- Last line: "Brewed slowly in Coonoor."

draft.md
# Ember Chai is here
Winter reached our tea house early, and so did Ember Chai.
It is Assam black tea with clove, dried ginger and black pepper.
The spice is warm, not loud. Brew it strong and add milk.
Ember Chai is out on 14 Dec, at $18 a tin.
Taste it at the tea house counter first.
Brewed slowly in Coonoor.

check.md
1. tea house: met, lines 2 and 6. No "tea shop".
2. Exclamation marks: met, none.
3. Under 20 words: met, longest sentence 12 words.
4. Price: met, "$18 a tin".
5. Last line: met.
Facts match the brief. Nothing to fix.
```

Your own output will differ. A person reviews the draft before it goes to the client.

## What must a person check?

Check the saved rules first, then the draft.

* **The rules.** Read them on **Memory** against `week1-feedback.md`. A rule saved in the wrong words gets followed in the wrong words.
* **The draft.** Read it yourself. Proof's `check.md` is a second pair of eyes, not a sign off.
* **The facts.** Price, date and ingredients must match the brief.
* **Changed rules.** When the client changes a rule, press **Correct** on the old one, or the old rule keeps winning.

## How do you run it every week?

A weekly schedule sends Quill the same job each Monday. Put that week's brief in `larkspur` as `brief.md` first.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Larkspur weekly post. **When**: **Weekly**. A new one starts on Monday to Friday at 09:00, so tap T, W, T and F to turn them off and keep M.
3. **Sends to**: Quill. **Message**: Search memory for Larkspur style rules, then write `draft.md` from `brief.md`.
4. Turn the switch on and press **Save**.

Schedules saved on your computer run while the app is open. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) has the rest, and [Semantic Memory for AI Agents: Recall in Milliseconds](/blog/semantic-memory-for-ai-agents/) explains search by meaning.

## Ready to give your agents a memory?

Start with one client, five rules and one folder. [Download Munder Difflin](https://harnessmd.com/download?src=ai-agent-memory&cta=end), add Quill and Proof, and let week 2 prove the rules stuck.

## Sources

* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026
* [harnessmd.com](https://harnessmd.com/), read 11 Dec 2026
* Tina Huang, Local AI Memory (build with me), YouTube, published 5 Dec 2026; transcript read 11 Dec 2026
