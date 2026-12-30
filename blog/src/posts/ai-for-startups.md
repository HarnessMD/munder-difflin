---
title: "AI for Startups: Turn Your Deal Sheet Into a Monday Memo"
description: "AI for startups, taught on one real task: two agents turn a deal sheet into a Monday pipeline memo every week. Sample input, setup and output."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai for startups"
secondaryKeywords: ["ai tools for startups", "ai for founders", "pipeline review memo", "ai for startup founders"]
tags: ["Use Cases", "founders"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is AI for startups good at?"
    a: "Repeat jobs a founder does alone, like turning a deal sheet into a weekly pipeline memo. The agent totals, compares dates and drafts; a person checks the result before anyone else reads it."
  - q: "Can AI write my weekly pipeline review?"
    a: "It can draft it from your deal sheet: totals by stage, what moved, deals at risk and next actions with owners. It only knows what is in the sheet, so keep the sheet current."
  - q: "Do I need a CRM for this?"
    a: "No. This page uses a plain CSV file in the agent's folder. A spreadsheet saved as CSV works the same way."
  - q: "Does the agent email customers or investors?"
    a: "No. The brief tells them to contact no one and write files in their folder. A person reads the memo and decides what goes out."
  - q: "Is Munder Difflin free?"
    a: "It is free and open source, and both engines on this page, Claude Code and Codex, run on the free plan."
---

AI for startups pays off fastest on the repeat jobs founders still do alone, such as turning a deal sheet into a clear Monday pipeline memo. This page shows the whole task: a sample deal sheet, two agents set up in a desktop app, the finished memo, and a weekly schedule that runs it again. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-startups&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What can AI do for a founder who still runs sales?

It can turn the Monday chores you rebuild by hand into a draft you correct. The [Munder Difflin README](https://github.com/HarnessMD/munder-difflin) says you "hand them work in plain words: research, writing, analysis, planning, support, operations, and code too. They plan it, do it and report back."

The limits: an agent knows only your sheet, can misread a cell, and cannot know why a buyer went quiet. The agent drafts; a person decides.

## What do you need?

You need Munder Difflin with Claude Code and Codex signed in, the two engines this page uses, and a deal sheet saved as CSV. Note each stage change in the notes column; that is how the memo knows what moved.

## What does the deal sheet look like?

Ten fictional deals on Monday 14 Dec 2026.

Sample input: `deals.csv`

```csv
company,stage,value,owner,last_contact,next_step,notes
Juniper Lane Studio,Proposal,12000,Mira,2026-12-08,Send revised quote,Moved from Demo 8 Dec
Fernhollow Dental,Demo,4800,Tomas,2026-11-20,Book second demo,Two emails unanswered
Copperkettle Foods,Negotiation,30000,Mira,2026-12-10,Legal review of contract,Asked for 10% off
Pebblebrook Tutors,Lead,2400,Dev,2026-12-08,Intro call,Inbound from webinar
Saltmarsh Logistics,Won,18000,Mira,2026-12-10,Kickoff call,Signed 10 Dec; was Negotiation
Larkspur Yoga,Proposal,3600,Tomas,2026-11-25,Chase proposal,Champion on leave until January
Thistle & Oak Law,Demo,9000,Dev,2026-12-09,Send security answers,Moved from Lead 9 Dec
Bluefinch Robotics,Negotiation,42000,Mira,2026-11-27,Get order form signed,Close date was 30 Nov
Marigold Pet Supply,Lead,1800,Dev,2026-12-01,Qualify budget,
Quillfeather Press,Demo,6000,Tomas,2026-12-09,Demo on 17 Dec,
```

## How do you set up the two agents?

You add a writer that drafts the memo and a checker that compares it with the sheet. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**. **Name**: Memo writer. **Role: what this agent owns**: the Monday pipeline memo, written from `deals.csv`. **Goal: what done looks like, in one line**: a one page `monday-memo.md` that matches `deals.csv`. **Folder**: `founder-kit`. **Provider**: Claude Code. Pick a **Model**, then press **Add agent**.
2. Press **Add an agent** again. **Name**: Memo checker. **Role**: checking `monday-memo.md` against `deals.csv`. **Goal**: `memo-check.md` lists every mismatch, or says there are none. **Folder**: `founder-kit`. **Provider**: Codex. Pick a **Model** and press **Add agent**.
3. Both agents share one **Folder**; make `founder-kit` a new empty folder, as the install guide advises. Save this week's `deals.csv` in it.
4. On **Home**, set **To** to Memo writer and send this brief:

```text
Read deals.csv in your folder. Write monday-memo.md, one page, dated today:
1. Pipeline by stage: deal count and value per stage, open pipeline total, deals won this week.
2. What moved since last Monday, from the notes column.
3. Three deals at risk: no contact in over 14 days, or a close date that has passed. Say why.
4. Next actions: one row per open deal and per new win, with owner and a date this week. At risk deals first.
Use only the sheet. List anything unclear under Questions. Contact no one.
```

5. When it reports done, set **To** to Memo checker and send: "Check every total, move, risk reason and owner in `monday-memo.md` against `deals.csv`. Write `memo-check.md`."

Questions either agent asks wait in **Inbox**, under **Ask me**.

## What does the finished memo look like?

A one page file for your team. Your own output will differ from this sample.

Sample output: `monday-memo.md`

```markdown
# Monday memo, 14 Dec 2026

## Pipeline by stage
| Stage | Deals | Value |
|---|---|---|
| Lead | 2 | $4,200 |
| Demo | 3 | $19,800 |
| Proposal | 2 | $15,600 |
| Negotiation | 2 | $72,000 |
| Open pipeline | 9 | $111,600 |
| Won this week | 1 | $18,000 |

## What moved since last Monday
* Juniper Lane Studio: Demo to Proposal, 8 Dec ($12,000)
* Thistle & Oak Law: Lead to Demo, 9 Dec ($9,000)
* Saltmarsh Logistics: Negotiation to Won, 10 Dec ($18,000)

## Deals at risk
1. Bluefinch Robotics, $42,000: no contact since 27 Nov; close date 30 Nov has passed.
2. Fernhollow Dental, $4,800: no contact since 20 Nov; two emails unanswered.
3. Larkspur Yoga, $3,600: no contact since 25 Nov; champion on leave until January.

## Next actions
| Deal | Action | Owner | By |
|---|---|---|---|
| Bluefinch Robotics | Call to agree a new close date | Mira | Mon 14 Dec |
| Fernhollow Dental | Phone to book the second demo | Tomas | Mon 14 Dec |
| Larkspur Yoga | Find a second contact for the proposal | Tomas | Tue 15 Dec |
| Copperkettle Foods | Answer the discount ask; start legal review | Mira | Tue 15 Dec |
| Juniper Lane Studio | Send revised quote | Mira | Tue 15 Dec |
| Thistle & Oak Law | Send security answers | Dev | Wed 16 Dec |
| Pebblebrook Tutors | Intro call | Dev | Wed 16 Dec |
| Marigold Pet Supply | Qualify budget | Dev | Thu 17 Dec |
| Quillfeather Press | Run the demo | Tomas | Thu 17 Dec |
| Saltmarsh Logistics | Kickoff call | Mira | Fri 18 Dec |

## Questions
None.
```

## What must a person check before it goes out?

Read `memo-check.md`, then check the memo yourself: totals against your sheet, each risk reason (you may know a quiet buyer is fine), and owners and dates your team agreed to. If these numbers feed an investor update or your accounts, a person checks them against your books, and your accountant has the final word.

## How do you run it again every week?

Put it on a schedule in **Automations**, so the draft is waiting when your week starts.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Monday memo.
3. **When**: **Weekly**, Monday only, 08:00.
4. **Sends to**: your orchestrator.
5. **Message**: "Ask Memo writer to write this week's `monday-memo.md` from `deals.csv`, then ask Memo checker to check it."
6. Turn the switch on and press **Save**.

Update `deals.csv` before Monday. Each run lands in **Inbox**. Schedules on your computer run while the app is open; [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers missed runs. In a Cloud Office, [harnessmd.com](https://harnessmd.com/) says "Schedules and webhooks still fire at 3 am." [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/) shows how to word that message.

## What else can the same team do?

The same pattern fits other founder jobs.

* [Turn a list of target accounts into account notes and first emails](/blog/ai-sdr/) that a person reviews and sends.
* [Turn a month of bank export into a categorized list](/blog/ai-bookkeeper/), a month summary and questions for your accountant.
* [Answer one market question with a sourced brief](/blog/ai-market-research/), every claim linked and checked.
* [Turn a month of notes and metrics into an investor update draft](/blog/ai-chief-of-staff/) and a decisions log.
* [Prepare a YC Spring 2027 application](/blog/yc-application-spring-2027/) by the 15 Feb deadline, with every answer in your own words.

## Where do you start?

Run the brief once on your real sheet before you schedule it. Still choosing an app? See [T3 Code alternatives for founders](/blog/t3-code-alternatives-for-founders/).

[Download Munder Difflin](https://harnessmd.com/download?src=ai-for-startups&cta=end)

## Sources

* [harnessmd.com](https://harnessmd.com/), home page, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026.
