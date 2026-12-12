---
title: "AI Chief of Staff: Draft Your Monthly Investor Update"
description: "An AI chief of staff for founders: turn a month of notes, metrics and decisions into an investor update draft and a decisions log, with samples."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai chief of staff"
secondaryKeywords: ["ai chief of staff for founders", "investor update template", "ai for founders", "monthly investor update"]
tags: ["Use Cases", "founders"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is an AI chief of staff?"
    a: "An AI agent that takes a founder's recurring admin and drafts it from the founder's own files. In this guide it turns a month of notes and metrics into an investor update and a decisions log. A person checks both before anything goes out."
  - q: "Can an AI chief of staff write my investor update?"
    a: "It can write the first draft from your notes and metrics. Check every number against your books, read the reviewer's list of mismatches, and rewrite the asks in your own words before you send it."
  - q: "What does an AI chief of staff need from me?"
    a: "A folder with the month's weekly notes, a metrics file and the decisions you took, each with a why and an owner. It only knows what is written in those files."
  - q: "Can it run every month on its own?"
    a: "Not as one monthly job. In Munder Difflin, a schedule's When is an Interval or Weekly, so this guide runs a weekly schedule that keeps the decisions log current, and you send the monthly brief from Home at month end."
  - q: "Does it send the update to investors?"
    a: "Not in this setup. The agents write Markdown files in their folder. You read them, fix them and send the update yourself."
---

An AI chief of staff is an AI agent that takes a founder's recurring admin, such as the monthly investor update, and drafts it from your own notes. This page shows the sample input, the two agent setup in Munder Difflin, and the finished output: an investor update and a decisions log. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-chief-of-staff&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What can an AI chief of staff do for a founder?

It turns what you already wrote down into a first draft and a log of what you decided and why. Munder Difflin's [site](https://harnessmd.com/) says: "Describe the job in plain words. Your orchestrator plans it and hands each step to the right agent."

It only knows the files you give it, so a call you never wrote down is missing. It decides nothing, and it can copy a number wrong, so a reviewer agent checks the draft and you read it last.

## What do you need?

You need the app with one engine signed in, and a folder for each month holding four weekly notes and a metrics CSV. Write each decision in a note with a date, a why and an owner. The [README](https://github.com/HarnessMD/munder-difflin) says "Agents, memory and tasks are plain files in a folder you choose", so the drafts land as files you can open.

## What does the sample input look like?

Four short notes and one CSV from Kettle Hill Labs, a fictional startup selling shift scheduling to cafes and bakeries.

Sample input:

```text
investor-update/2026-11/

metrics.csv
month,revenue_usd,active_customers,burn_usd
2026-09,18400,46,61000
2026-10,20100,51,63500
2026-11,23300,58,66000

week-1.md (2 to 6 Nov)
Signed Larkmoor Bakehouse, our first chain customer, 6 sites.
Fennick Street Deli cancelled: too few seats used.
Decided 4 Nov: Team plan goes to $59 for new customers from
1 Jan (now $49). Why: shift swap joins the plan. Owner: Rowan Ellery.

week-2.md (9 to 13 Nov)
Paid ads: $4,200 spent since August, 2 customers.
Decided 12 Nov: stop paid ads, budget to founder outbound.
Why: $4,200 for 2 customers. Owner: Rowan Ellery.

week-3.md (16 to 20 Nov)
Shipped shift swap. 19 customers used it in its first week.

week-4.md (23 to 27 Nov)
Cash in bank 27 Nov: $742,000.
Decided 24 Nov: move the SOC 2 audit from Q1 to Q2. Why: the
two prospects who asked for it sign in Q2. Owner: Ines Varga.
Asks: intros to bakery or cafe chains with 5+ sites.
```

## How do you set up the two agents?

Add a writer and a reviewer on the same folder. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**.
2. **Name**: `Chief of Staff`. **Role: what this agent owns**: `Monthly investor update and decisions log`. **Goal: what done looks like, in one line**: `Both drafts written, every number traced to a file`.
3. **Folder**: `investor-update`. Pick a **Provider** and **Model** you are signed in to, and press **Add agent**.
4. Press **Add an agent** again. **Name**: `Reviewer`. **Role**: `Checks the Chief of Staff's drafts against the input`. **Goal**: `review.md lists every mismatch, or says none`. Same **Folder**, then **Add agent**.
5. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Read metrics.csv and the four notes in investor-update/2026-11.
1. Chief of Staff: write investor-update.md (Highlights, a three
   month Metrics table, Lowlights, Asks) using only these files.
   Show change on last month as a percent. Mark gaps [CHECK].
2. Chief of Staff: write decisions.md (Date, Decision, Why, Owner).
3. Reviewer, after both exist: write review.md listing each
   mismatch with the input, or "No mismatches".
Change no input file. Send nothing.
```

It becomes cards on **Tasks**. [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/) has more on writing briefs like this.

## What does the sample output look like?

The two drafts; `review.md` sits beside them. Your own output will differ, and a person reviews it before it goes to an investor.

Sample output, `investor-update.md`:

```markdown
# Kettle Hill Labs: November 2026 update

## Highlights
* Revenue $23,300, up 15.9% on October.
* Active customers 58, up 13.7% from 51.
* First chain customer: Larkmoor Bakehouse, 6 sites.
* Shipped shift swap; 19 customers used it in its first week.

## Metrics
| Month    | Revenue | Active customers | Burn    |
|----------|---------|------------------|---------|
| Sep 2026 | $18,400 | 46               | $61,000 |
| Oct 2026 | $20,100 | 51               | $63,500 |
| Nov 2026 | $23,300 | 58               | $66,000 |
Cash $742,000 on 27 Nov: about 11 months at November burn.

## Lowlights
* Burn up $2,500 (3.9%) on October.
* Lost Fennick Street Deli: too few seats used.
* Paid ads brought 2 customers for $4,200 since August. Stopped.

## Asks
* Intros to bakery or cafe chains with 5+ sites.
```

Sample output, `decisions.md`:

```markdown
| Date        | Decision                                       | Why                                              | Owner        |
|-------------|------------------------------------------------|--------------------------------------------------|--------------|
| 4 Nov 2026  | Team plan $59 for new customers from 1 Jan     | Shift swap joins the plan                        | Rowan Ellery |
| 12 Nov 2026 | Stop paid ads; budget to founder outbound      | $4,200 for 2 customers                           | Rowan Ellery |
| 24 Nov 2026 | SOC 2 audit moves from Q1 to Q2                | The two prospects who asked sign in Q2           | Ines Varga   |
```

## What must you check before it goes out?

Check every number against your books, since the agent only copies and does sums.

* Revenue, burn and cash match your accounts; whoever keeps your books confirms them.
* Each percent is right: October's $20,100 to November's $23,300 is 15.9 percent.
* A customer agrees before you name them to investors.
* `review.md` says "No mismatches", or you fixed each line.
* Our view: rewrite the asks in your own words.

The [README](https://github.com/HarnessMD/munder-difflin) says the orchestrator puts "anything that needs you (spend, deletions, a change of scope)" in **Ask me**, so answer those in **Inbox** before you trust the draft.

## How do you run it again each month?

Set a weekly schedule for the decisions log, then send the brief from Home at month end. **When** offers an **Interval** of up to 24 hours or **Weekly**, not monthly.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: `Weekly decisions log`. **When**: **Weekly**; pick Friday and a time.
3. **Sends to**: `Chief of Staff`.
4. **Message**:

```text
Read the newest weekly note in this month's folder. Add each new
decision to decisions.md with Date, Decision, Why and Owner. Mark a
missing why or owner as [CHECK]. Change nothing else.
```

5. Turn the switch on and press **Save**. Each run lands in **Inbox**.

[Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers the rest. For the other jobs a founder hands off, see [AI for startups](/blog/ai-for-startups/).

## Where do you start?

Put this month's notes and metrics in one folder and brief your orchestrator. [Download Munder Difflin](https://harnessmd.com/download?src=ai-chief-of-staff&cta=end) to set up your chief of staff.

## Sources

* [harnessmd.com](https://harnessmd.com/), Munder Difflin's site, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin) on GitHub, read 11 Dec 2026.
