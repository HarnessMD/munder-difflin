---
title: "How to Automate Newsletter Drafts With Two AI Agents"
description: "Automate newsletter drafts: save links in a folder all week, one AI agent drafts the issue on Thursday, a second checks it, and you edit and send it."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "automate newsletter"
secondaryKeywords: ["newsletter automation", "ai newsletter", "automate email newsletter", "ai newsletter generator"]
tags: ["Use Cases", "Non-Technical"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can AI automate a newsletter completely?"
    a: "It can draft and check each issue, but in this guide a person edits and sends every one. The agents write files in a folder. They do not send email."
  - q: "How do I automate an email newsletter for free?"
    a: "Munder Difflin is free and open source, and its free plan covers schedules while the month's allowance of work tokens lasts. You also need an AI engine such as Claude Code or Codex, signed in."
  - q: "Will an AI newsletter generator make things up?"
    a: "It can add words your notes never said. That is why a second agent compares the draft with your saved links and writes check.md, and why you read both before you send."
  - q: "How do I run newsletter automation every week?"
    a: "In Automations, add a Weekly schedule for Thursday that sends the drafting brief to the drafting agent, and a second one a little later for the checking agent. Turn each switch on and press Save."
  - q: "Does a newsletter need an unsubscribe notice?"
    a: "If it counts as a commercial email in the US, the CAN-SPAM Act requires clear and conspicuous notice of how to opt out and a valid physical postal address of the sender. Ask someone who knows the law where you live to check yours."
---

To automate a newsletter, save links with short notes in one folder all week, let an AI agent draft the issue, let a second agent check it, then edit and send it yourself. This page shows the input (a `links.md` file), the setup in a desktop app and the output (`issue.md` and `check.md`). Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=automate-newsletter&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If you have not set it up yet, its [install guide](/blog/how-to-install-and-use-munder-difflin/) walks you through it.

## What does an automated newsletter week look like?

You collect, the agents draft and check on Thursday, and you send.

* All week, you paste each useful link into `links.md` with a one line note.
* On Thursday, an agent called Drafter writes `issue.md` from it.
* A second agent, Checker, writes `check.md`: every link and fact in the draft, marked OK or FIX.
* You fix, edit and send the issue from your usual email tool. The agents only write files.

## What goes into the folder?

One plain text file of saved links with notes, for a made up club.

Sample input:

```
# links.md (Elm Row Garden Club, week of 7 Dec)
1. https://example.com/elm-row/seed-swap
   Seed swap, Sat 19 Dec, 10:00, St Brigid's hall. Bring seeds in labelled envelopes.
2. https://example.com/garden-notes/frost-cloth
   How to drape frost cloth over winter greens. Clear photos.
3. https://example.com/garden-notes/late-garlic
   Garlic can still go in this month if the ground is not frozen.
4. https://example.com/elm-row/plot-waitlist
   Allotment waitlist reopens 4 Jan. 12 plots.
5. https://example.com/elm-row/shed-code
   New shed lock code from Monday. Members only, do not print.
6. https://example.com/garden-notes/holly-birds
   Leave holly berries on the bush for winter birds.
```

Our view: write the note when you save the link, not on Thursday from memory.

## How do you set up the two agents?

You add each one with **Add an agent** and give both the same folder.

1. Make a new empty folder called `compost-heap` and save `links.md` in it. The install guide advises a new empty folder: an agent is not locked in there and can reach anything your account can.
2. Open **Agents** and press **Add an agent**.
3. **Name**: `Drafter`. **Role: what this agent owns**: `The weekly Compost Heap newsletter draft.` **Goal: what done looks like, in one line**: `issue.md is ready for me to edit every Thursday.` **Folder**: `compost-heap`. Pick a **Provider** and **Model** you have signed in, then press **Add agent**.
4. Press **Add an agent** again. **Name**: `Checker`. **Role: what this agent owns**: `Checking each newsletter draft against the saved links.` **Goal: what done looks like, in one line**: `check.md marks every link and fact in issue.md OK or FIX.` **Folder**: `compost-heap`. Pick a **Provider** and **Model**, then press **Add agent**.
5. On **Home**, pick Drafter under **To** and send this brief:

```
Read links.md in this folder. Write issue.md for the Elm Row Garden Club
newsletter, The Compost Heap: one subject line, 3 other subject options,
a two line intro, the 4 most useful links as short items (bold title,
one or two sentences, the link) and one call to action. Use only facts
in links.md. Never print anything marked members only or do not print.
Do not send anything.
```

6. When `issue.md` is in the folder, pick Checker under **To** and send:

```
Read links.md and issue.md in this folder. Write check.md: for every link
and every fact in issue.md, write OK if it matches links.md, or FIX with
the words from links.md. List the links not used. Do not edit issue.md.
```

The free plan lets you use Pro features up to a monthly allowance of work tokens.

An agent's question waits in **Inbox**, under **Ask me**. Or leave **To** on your orchestrator, which hands the work to the right agent; see [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/).

## What comes back?

Two files in `compost-heap`. These samples are written for this page to match the input; your own output will differ.

Sample output:

```
# issue.md
Subject: Seed swap on the 19th, plus two winter jobs
Other subject options:
1. Bring your spare seeds: swap on Sat 19 Dec
2. Garlic, frost cloth and 12 new plots
3. The Compost Heap: week of 7 Dec

Hello growers,
A short one this week: a swap, two winter jobs and news on plots.

**Seed swap, Sat 19 Dec.** 10:00 at St Brigid's hall. Bring seeds in
labelled envelopes. https://example.com/elm-row/seed-swap

**Frost cloth for winter greens.** A guide with clear photos.
https://example.com/garden-notes/frost-cloth

**Garlic is not too late.** You can still plant garlic this month.
https://example.com/garden-notes/late-garlic

**Plot waitlist.** The allotment waitlist reopens 4 Jan, with 12 plots.
https://example.com/elm-row/plot-waitlist

Coming on the 19th? Reply to this email and tell us.
```

```
# check.md (issue.md against links.md)
Links used: 1, 2, 3, 4. Each matches links.md exactly.
Not used: 5 (shed code, members only), 6 (holly).
Subject, options 1 and 3, intro, call to action: OK
Seed swap: date, time, place, envelopes. OK
Frost cloth: OK
Garlic: FIX. links.md says "if the ground is not frozen". The draft drops it.
Plot waitlist: 4 Jan, 12 plots. OK
Subject option 2: FIX. links.md says "12 plots", not new plots.
```

## What must a person check before sending?

Everything Checker marked FIX, then what no agent can vouch for.

* Click every link yourself before you send.
* Check dates, times and places against the club's own calendar, not only against `links.md`.
* Read for anything private: codes, phone numbers, a member's name.
* If your newsletter counts as commercial email in the US, the [CAN-SPAM Act](https://www.law.cornell.edu/uscode/text/15/7704) requires "clear and conspicuous notice of the opportunity" to decline further messages and "a valid physical postal address of the sender". Ask someone who knows the law where you live to check yours.

## How do you run it again every week?

With two **Weekly** schedules in **Automations**.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: `Newsletter draft`. **When**: **Weekly**. It starts on weekdays at 09:00, so tap the other days off to leave only Thursday, and set 08:00. **Sends to**: Drafter. **Message**: the Drafter brief above.
3. Turn the switch on and press **Save**.
4. Repeat with **Label** `Newsletter check`, Thursday at 10:00, **Sends to** Checker, and the Checker brief.

Each run lands in **Inbox**. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) explains that schedules saved on your computer run while the app is open, and that schedules saved in a Cloud Office run with your computer off. For the rest of the app, read [Your First Hour With Munder Difflin 0.6.0](/blog/your-first-hour-with-munder-difflin/).

Another weekly job: [Weekly Report Template: Copy It, Then Let Two AI Agents Fill It](/blog/weekly-report-template/).

## Where do you get the app?

Its [README](https://github.com/HarnessMD/munder-difflin) says agents, memory and tasks "are plain files in a folder you choose". [Download Munder Difflin](https://harnessmd.com/download?src=automate-newsletter&cta=end), make the `compost-heap` folder, and start saving links.

## Sources

Read on 11 Dec 2026:

* [15 U.S. Code § 7704](https://www.law.cornell.edu/uscode/text/15/7704), Cornell Law School's Legal Information Institute
* [harnessmd.com](https://harnessmd.com/)
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), on GitHub
