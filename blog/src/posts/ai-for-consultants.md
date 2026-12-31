---
title: "AI for Consultants: Turn Discovery Notes Into a Proposal"
description: "AI for consultants, shown on one real task: turn messy discovery call notes into a proposal draft with scope, phases, fee placeholders and open questions."
date: 2026-12-11
category: use-cases
categoryLabel: "Use Cases"
type: Non-technical
primaryKeyword: "ai for consultants"
secondaryKeywords: ["ai tools for consultants", "ai for consulting proposals", "ai proposal writer", "ai for independent consultants"]
tags: ["Use Cases", "solopreneurs"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "How can AI help an independent consultant?"
    a: "It is best at first drafts from material you already have. In this guide it turns discovery call notes into a proposal with scope, phases and open questions, and you check it, price it and decide what goes to the client."
  - q: "Can AI write a consulting proposal for me?"
    a: "It can write a draft from your notes. It knows only what the notes say, so a second agent checks the draft against the notes and a person reviews every line before it is sent."
  - q: "Should AI set my consulting fee?"
    a: "No. In this guide the fee stays as placeholders such as [your fee] and [your terms], and you fill them in yourself."
  - q: "Do I need two agents to draft a proposal?"
    a: "No, one agent can write the draft. A second agent that compares the draft with the notes lists the claims the notes do not support, which is why this guide uses a writer and a checker."
  - q: "Is it safe to give client notes to an AI agent?"
    a: "Read your client agreement before you put client notes into any AI tool. In Munder Difflin each agent runs an engine signed in with your own plan, so check that provider's terms too."
---

AI for consultants is most useful on the first draft: it turns your discovery call notes into a proposal you then check and price. This page shows one task end to end: messy call notes as the input, two agents set up in Munder Difflin, and the finished `proposal.md` and `questions.md`. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-consultants&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers download and setup.

## What can AI do for an independent consultant?

It turns raw material you already have into a first draft, so your hours go on judgement. The [Munder Difflin README](https://github.com/HarnessMD/munder-difflin) lists work you hand agents "in plain words: research, writing, analysis, planning, support, operations, and code too".

An agent knows only what you give it, and can write things the notes do not support. So a second agent checks the first, and a person signs off. Our view: never let it set your fee.

## What do you need?

You need Munder Difflin with one AI engine signed in, a new empty folder and your call notes.

* **Munder Difflin**, set up as in the install guide.
* **A new empty folder**, here called `proposals`. An agent is not locked in its folder, so never give it your home folder.
* **Your notes**, saved as `notes.md` in a client subfolder, here `proposals/pebblebrook`.

## What does the sample input look like?

The input is the notes you typed during the call, unedited. Pebblebrook Haulage is a made up 20 person logistics company.

Sample input, `notes.md`:

```
Discovery call, Pebblebrook Haulage, Tue 8 Dec
Rowan Ellery (finance lead), Sam Tiller (ops manager)
20 staff, 3 depots, about 40 trucks

month end close takes 9 working days, want 4
Rowan: "we spend the first week of every month chasing numbers"
fuel cards, depot timesheets, invoices: all separate spreadsheets
each depot sends its own sheet, different columns
accounting package: not sure which, check
board wants a monthly pack by day 5
no IT person, Sam does "the computer stuff"
budget not discussed, decision by end of Jan
Sam asked: can depots keep their own sheets?
```

## How do you set up the agents in Munder Difflin?

You add a writer and a checker with **Add an agent**, then send one brief from **Home**. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**.
2. **Name**: `Proposal writer`. **Role: what this agent owns**: `Turns discovery call notes into proposal drafts`. **Goal: what done looks like, in one line**: `A proposal.md built only from the call notes`. **Folder**: `proposals`. Pick a **Provider** and **Model** you have signed in, then press **Add agent**.
3. Press **Add an agent** again. **Name**: `Proposal checker`. **Role**: `Checks proposal drafts against the call notes`. **Goal**: `A questions.md listing everything to confirm before sending`. **Folder**: `proposals`. Same **Provider** and **Model**, then **Add agent**.
4. Put `notes.md` in `proposals/pebblebrook`.
5. On **Home**, leave **To** on your orchestrator and send this brief:

```
In the folder proposals/pebblebrook, read notes.md.
Ask Proposal writer to write proposal.md: the problem in the
client's own words, scope, 3 phases with deliverables, out of
scope, fee as placeholders like [your fee], open questions.
Use only what is in the notes. Do not change notes.md.
Then ask Proposal checker to compare proposal.md with notes.md
and write questions.md: everything to confirm before sending.
```

Your orchestrator turns the brief into cards on **Tasks**; questions for you wait in **Inbox**, under **Ask me**. [Munder Difflin Orchestrator: Route Work to the Right Agent](/blog/munder-difflin-orchestrator/) explains the routing, and [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/) covers writing briefs.

## What does the sample output look like?

Two Markdown files in the client folder, written for this page to match the notes. Your own output will differ.

Sample output, `proposal.md`:

```
# Proposal draft: faster month end reporting
For Pebblebrook Haulage. Draft, not sent.

## The problem, in your words
"We spend the first week of every month chasing numbers."
Close takes 9 working days. You want 4.

## Scope
Month end reporting from fuel cards, depot timesheets and
invoices, across 3 depots.

## Phases
1. Map (weeks 1 to 2). Deliverable: a one page map of how
   each sheet reaches finance, and where it stalls.
2. Standardise (weeks 3 to 5). Deliverable: one depot sheet
   template and a close checklist, agreed with Rowan and Sam.
3. Run and hand over (weeks 6 to 8). Deliverable: one month
   end run with your team, a board pack by day 5, a handover.

## Out of scope
Changing accounting software. Bookkeeping. IT support.

## Fee
[your fee] for all three phases. Terms: [your terms].

## Open questions
Which accounting package do you use?
Can depots keep their own sheets if the columns match?
Who approves this proposal, and by when?
```

Sample output, `questions.md`:

```
# Confirm before sending
1. Week counts per phase are not in the notes. Set them.
2. Accounting package unknown. Ask before phase 2.
3. Sam asked if depots can keep their own sheets. Phase 2
   assumes one layout. Agree this first.
4. Budget not discussed, decision by end of Jan. Set fee.
5. The day 5 pack is the board's ask. Confirm who signs off.
6. Out of scope is not in the notes. Confirm it.
```

## What must a person check before it goes out?

You check every line against the call, because the agents know only the notes.

* **Fee, terms and timings.** Placeholders stay until you fill them in.
* **Quotes.** The client's words must be what they said on the call.
* **Each item in `questions.md`.** Answer it, or cut the claim it points at.
* **Confidentiality.** Read your client agreement and your engine provider's terms before client notes go into any AI tool.

## How do you run it again for the next client?

Add a client subfolder with its `notes.md` and send the brief with its folder name, or let a **Weekly** schedule pick it up.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: `Monday proposals`. **When**: **Weekly**; pick the days and the time, such as Monday at 8:00.
3. **Sends to**: your orchestrator.
4. **Message**: `In proposals, find client folders with notes.md but no proposal.md. For each, Proposal writer drafts proposal.md, then Proposal checker writes questions.md.`
5. Turn the schedule's switch on and press **Save**. Each run lands in **Inbox**.

[Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) has more. More tasks for one person shops: the solopreneurs kit, [AI for small business](/blog/ai-for-small-business/). Other jobs: [first tasks for ten kinds of knowledge work](/blog/t3-code-alternative-for-knowledge-work/).

## Where do you get Munder Difflin?

From its download page, for Mac, Windows and Linux. [Download Munder Difflin](https://harnessmd.com/download?src=ai-for-consultants&cta=end), then add your two agents and send the brief.

## Sources

* [harnessmd.com](https://harnessmd.com/), the Munder Difflin home page, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), on GitHub, read 11 Dec 2026.
