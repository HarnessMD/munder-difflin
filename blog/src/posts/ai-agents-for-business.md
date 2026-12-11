---
title: "AI Agents for Business: A Weekly Loop for a One Person Studio"
description: "AI agents for business, as one weekly loop: three Munder Difflin agents find leads, draft outreach and write a Friday note that a person approves."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai agents for business"
secondaryKeywords: ["ai agents for small business", "one person business", "one person business with ai", "ai agents for solopreneurs"]
tags: ["Use Cases", "creators"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What are AI agents for business?"
    a: "Programs that take a job you describe, do the work in files and hand back drafts. In this guide, three agents find leads, write outreach and a weekly post, and write a Friday note, and a person approves anything that goes out."
  - q: "Can a one person business use AI agents?"
    a: "Yes. A small, repeatable loop fits best: a research agent, a writing agent and an operations agent sharing one folder, with the owner reading every file before anything is sent."
  - q: "Do the agents send emails for me?"
    a: "Not in this setup. The agents write drafts to files marked not sent, and the owner reads them, edits them and sends them by hand."
  - q: "How do I run the loop every week?"
    a: "Open Automations, press New automation, then Schedule, pick Weekly, turn off every day but Friday and keep 09:00, send it to your orchestrator with the same brief, turn the switch on and press Save. Each run lands in Inbox."
  - q: "Is Munder Difflin free?"
    a: "The app is free and open source, and its free plan covers Pro features up to a monthly allowance of work tokens."
---

AI agents for business are programs that take a job you describe, do the work in files, and hand back drafts a person approves. This page shows one weekly loop: a brief and a lead list go in, three Munder Difflin agents are set up, and three Markdown files come out. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-agents-for-business&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If the app is not on your computer yet, its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

Greg Isenberg's video [Build a 1-Person Business with AI Agents](https://www.youtube.com/watch?v=oYPrhYiPaMY) (December 2026) has a guest founder walk through how three people run a company with departments of AI agents. The founder's team still approves anything that goes public or costs money, and this loop keeps the same gate.

## What does a weekly agent loop look like for one person?

It is three agents sharing one folder, with you approving the end result. Research picks five leads, writing drafts outreach and a weekly post, and operations checks both and writes the Friday numbers note. Our example is Tallow Lane Books, a made up bookkeeping studio.

## What goes in?

A one paragraph brief and a CSV of leads.

Sample input, `brief.md`:

```text
Tallow Lane Books is a one person bookkeeping studio run by Rowan Pike.
Rowan keeps the books for small firms in Ashford County (Ashford and
Kelby) with up to ten staff: monthly reconciliation, a receipts folder
and a one page report. Rowan has room for two new clients this quarter
and never pitches a firm that is already a client.
```

Sample input, `leads.csv`:

```text
name,business,town,staff,note
Ada Venn,Cinder Hill Bakery,Ashford,6,asked about receipts
Tomas Reed,Marlow Street Bikes,Ashford,4,books kept in a shoebox
Lin Okafor,Quietwater Yoga,Kelby,3,new owner since autumn
Sam Hollis,Hollis and Bram Joinery,Ashford,9,month end takes a week
Priya Dove,Pepperpot Catering,Kelby,8,growing fast
June Marsh,Fernbrook Dental,Ashford,7,already a client
```

## How do you set up the three agents?

All three share one folder. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `tallow-week`, as the install guide advises, and put `brief.md` and `leads.csv` in it.
2. Open **Agents**, press **Add an agent** and fill in:
   * **Name**: Scout
   * **Role: what this agent owns**: Research. Picks leads from the saved list.
   * **Goal: what done looks like, in one line**: `leads.md` lists five leads that fit `brief.md`, with a reason each.
   * **Folder**: `tallow-week`
3. Choose a **Provider** and **Model** you have signed in, and press **Add agent**.
4. Repeat for **Name** Quill, **Role** "Writing. Drafts outreach and the weekly post.", **Goal** "`drafts.md` holds two outreach emails and one post, marked not sent.", **Folder** `tallow-week`.
5. Repeat for **Name** Ledger, **Role** "Operations. Checks the week's files and writes the Friday note.", **Goal** "`friday-note.md` has the counts, the checks and my questions.", **Folder** `tallow-week`. Ledger is the checker.

## What brief do you send from Home?

Type it in the box on **Home** and leave **To** on your orchestrator, which hands the work to the right agent.

```text
Weekly loop for Tallow Lane Books, folder tallow-week.
1. Scout: pick five leads from leads.csv that fit brief.md. Write
   leads.md with a reason for each and who you left out and why.
2. Once leads.md exists, Quill: write drafts.md: an email to each of
   the top two leads and a weekly post of about 40 words. Head it
   "not sent".
3. Once drafts.md exists, Ledger: check leads.md and drafts.md against
   brief.md and leads.csv, then write friday-note.md with counts,
   checks and questions for me.
Nobody sends anything. I approve every draft.
```

Each step needs the file before it, so the brief says when each starts. Your orchestrator turns the brief into cards on **Tasks**, and any question for you waits in **Inbox** under **Ask me**. More in [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/).

## What comes out?

Three Markdown files in `tallow-week`. Your own output will differ, and a person reviews it before it goes to a client.

Sample output, `leads.md`:

```text
# Leads, Friday 11 Dec 2026
1. Sam Hollis, Hollis and Bram Joinery: slow month end.
2. Tomas Reed, Marlow Street Bikes: shoebox books.
3. Ada Venn, Cinder Hill Bakery: asked about receipts.
4. Priya Dove, Pepperpot Catering: growing fast.
5. Lin Okafor, Quietwater Yoga: new owner.
All five: Ashford County, under ten staff.
Left out: June Marsh, Fernbrook Dental (already a client).
```

Sample output, `drafts.md`:

```text
# Drafts, Friday 11 Dec 2026 (not sent)
## To Sam Hollis
Subject: A faster month end
Hi Sam, I do monthly books for small Ashford firms. Could a short
call help Hollis and Bram close the month faster? Rowan Pike
## To Tomas Reed
Subject: From shoebox to one folder
Hi Tomas, I set up receipts folders for small shops and reconcile
them monthly. May I show you how it would work? Rowan Pike
## Weekly post: one folder for receipts
Month end is slow when receipts are scattered. Keep one folder, name
each file by date and supplier, and add receipts the week they arrive.
Ask your accountant which records to keep, and for how long.
```

Sample output, `friday-note.md`:

```text
# Friday note, 11 Dec 2026
Leads on the list: 6. Picked: 5. Left out: 1 (already a client).
Drafts waiting for approval: 2 emails, 1 post.
Open client slots this quarter: 2.
Checks: all leads in leads.csv, yes. Fernbrook skipped, yes.
Question for Rowan: email Ada Venn too, or call?
```

## What must a person check?

Read all three files first; the agents only draft.

* Every name in `leads.md` is in `leads.csv`, and no current client is pitched.
* Each email says only what is true; the CSV notes are Rowan's, not the lead's words.
* The post states no tax or legal rule as fact; a professional checks anything like that.
* The counts in `friday-note.md` match the files.

Then send the emails yourself. Our view: keep this gate for anything public or paid.

## How do you run it again every week?

Put the same brief on a schedule in **Automations**, and add the week's new names to `leads.csv` before Friday.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Friday loop. **When**: **Weekly**. A new one starts on Monday to Friday at 09:00, so tap M, T, W and T to turn them off and keep F.
3. **Sends to**: your orchestrator. **Message**: the brief above.
4. Turn the switch on and press **Save**.

Each run lands in **Inbox**; a schedule saved on your computer runs while the app is open. More in [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/).

## Where should you go next?

Add one seat at a time. The [README](https://github.com/HarnessMD/munder-difflin) says "Agents, memory and tasks are plain files in a folder you choose", so every draft is a file you can edit. [Your First Hour With Munder Difflin 0.6.0](/blog/your-first-hour-with-munder-difflin/) covers the rest of the app.

[Download Munder Difflin](https://harnessmd.com/download?src=ai-agents-for-business&cta=end)

## Sources

* [Munder Difflin README on GitHub](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026.
* [harnessmd.com](https://harnessmd.com/), read 11 Dec 2026.
