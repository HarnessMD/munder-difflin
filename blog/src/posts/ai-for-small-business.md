---
title: "AI for small business: turn a client email into a quote"
description: "AI for small business, taught with one weekly task: turn a client email thread into a quote, a follow up email and a dated to do list."
date: 2026-12-11
category: use-cases
categoryLabel: "Use Cases"
type: Non-technical
primaryKeyword: "ai for small business"
secondaryKeywords: ["ai tools for small business", "ai for small business owners", "ai agents for small business", "client email to quote"]
tags: ["Use Cases", "solopreneurs"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "How can AI help a small business?"
    a: "It can draft the paperwork that follows a client conversation: a quote, a reply and a task list from one email thread. A person checks every rate, date and promise before anything reaches the client."
  - q: "What are AI agents for small business?"
    a: "Programs that read your files, write new ones and check their own work until a job is done. In Munder Difflin each agent has a name, a role, a goal and a folder, and you brief it in plain words."
  - q: "Do I need a new AI subscription?"
    a: "Not a new one. Munder Difflin is free and open source, and its README says each agent runs \"the real CLI you already use, signed in with your own plan.\""
  - q: "Can AI set my prices?"
    a: "It should not guess them. In this kit your rates stay placeholders, such as [your day rate], that you fill in yourself. The SBA's planning page explains how a break even point helps you price."
  - q: "Does the AI send the email to my client?"
    a: "No. The agents write the follow up email as a file in a folder. You read it, edit it and send it from your own email."
---

AI for small business works best on the paperwork that follows a conversation. This page shows one weekly task: the input is a client email thread, the setup is two AI agents, and the output is a quote, a follow up email and a dated to do list. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-small-business&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers the download and first sign in.

## What can AI do for a one person business?

It can turn notes you already have into drafts. A client thread ends in three jobs: a price, a reply and your own list, so you retype the same facts three times. Here two agents write the three files and you fix them. They do not know your rates or your phone calls. Our view: hand over the retyping, keep the judgement.

## What do you need?

You need the app, one AI engine you are signed in to, and the thread saved as a text file.

* **The app.** Its [README](https://github.com/HarnessMD/munder-difflin) says each agent runs "the real CLI you already use, signed in with your own plan."
* **A new empty folder**, `client-quotes`, as the install guide advises.
* **The thread**, pasted from your email into `client-quotes/thread.txt`. The agents do not read your mailbox here.

## What does the sample input look like?

Five short emails between Juniper Lane Studio, a one person design studio, and Crumb and Kettle Bakery, both fictional. The scope changes in the third.

Sample input (`thread.txt`):

```
Mon 7 Dec, Odile (Crumb and Kettle Bakery): Our menu board and paper
takeaway menu look tired. Could you redesign both? What would it cost?

Tue 8 Dec, Rowan (Juniper Lane Studio): Happy to. Two concepts, two
rounds of changes, print ready files. Send the item list and logo?

Tue 8 Dec, Odile: Attached. Change of plan: skip the menu board for now.
Takeaway menu plus a small allergen card for the counter instead?

Wed 9 Dec, Rowan: Yes. Do you need printing, or files only?

Thu 10 Dec, Odile: Files only. We would like it before our spring menu
on 1 March.
```

## How do you set up the two agents?

Add a writer and a reviewer with **Add an agent**, then send one brief from **Home**. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents**, press **Add an agent**.
2. **Name**: `Quote Writer`. **Role: what this agent owns**: `Client threads into quotes, replies and task lists.` **Goal: what done looks like, in one line**: `Three files that match the thread.` **Folder**: `client-quotes`. Pick a **Provider** and **Model**, then press **Add agent**.
3. Repeat with **Name** `Quote Checker`, **Role** `Checks the writer's files against the thread.`, **Goal** `A list of every mismatch.`, the same **Folder**, and if you can, a second engine for a fresh read.
4. On **Home**, leave **To** on your orchestrator and send:

```
Read client-quotes/thread.txt.
Quote Writer: in client-quotes/crumb-and-kettle, write quote.md
(line items, quantities, rates as placeholders such as [your day
rate], assumptions, out of scope), follow-up.md (a short reply to
Odile) and tasks.md (dated, done before 1 March). Latest scope only.
Invent no prices or facts.
Then Quote Checker: compare them with the thread and write review.md.
```

As [harnessmd.com](https://harnessmd.com/) puts it: "Describe the job in plain words. Your orchestrator plans it and hands each step to the right agent." See [Munder Difflin Orchestrator: Route Work to the Right Agent](/blog/munder-difflin-orchestrator/) and [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/). Questions from either agent wait in **Inbox**, under **Ask me**.

## What does the sample output look like?

Three files like these. Yours will differ, and a person reviews them before the client sees anything.

Sample output (`quote.md`):

```
# Quote: Crumb and Kettle Bakery
Takeaway menu and allergen card, files only. 11 Dec 2026.

| Item                          | Qty | Rate                         |
| Takeaway menu, two concepts   | 1   | [days] at [your day rate]    |
| Rounds of changes             | 2   | [your rate per round]        |
| Allergen counter card         | 1   | [days] at [your day rate]    |
| Print ready files             | 2   | included                     |
Total: [sum]. Payment: [your payment terms].

Assumptions: item list and logo as sent 8 Dec; Odile supplies the
allergens for each item.
Out of scope: menu board (paused 8 Dec), printing.
```

Sample output (`follow-up.md`):

```
Subject: Quote for your takeaway menu and allergen card

Hi Odile,

Attached is a quote for the takeaway menu and allergen card, files
only, two concepts and two rounds of changes. The menu board is out
for now. To finish before 1 March, I need your go ahead by [date],
plus the allergens for each item.

Best,
Rowan
```

Sample output (`tasks.md`):

```
[ ] Fri 11 Dec: fill in rates, send quote and reply
[ ] Fri 18 Dec: chase the go ahead
[ ] Mon 4 Jan: two concepts and allergen card draft to Odile
[ ] Mon 1 Feb: both rounds of changes done
[ ] Mon 15 Feb: print ready files delivered
[ ] Mon 1 Mar: spring menu (client date)
```

## What must a person check before it goes out?

Every number, date and promise, because the agents know only the thread. Read `review.md` first.

* **Rates.** Replace each placeholder with your own. The SBA's [Plan your business](https://www.sba.gov/counseling/plan-your-business/) page says "Finding your break-even point will help you price your products smarter." Pricing is your decision; an accountant can check it.
* **Scope.** The menu board was paused on 8 Dec, so it stays out.
* **Allergens.** The card shows only what the bakery sends.
* **Dates.** Check each against your calendar.

Then send it from your own email.

## How do you run it again every week?

Schedule the brief in **Automations**, then drop each new thread into the folder.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: `Weekly client quote`. **When**: **Weekly**; pick Friday and a time. **Sends to**: your orchestrator.
3. **Message**: the text below.
4. Turn the switch on, since a new schedule starts off, and press **Save**.

```
For each new thread file in client-quotes, Quote Writer writes the
three files in a folder named after the client, then Quote Checker
writes review.md. No new thread: tell me in one line.
```

Each run lands in **Inbox**. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers the rest.

## What else can the same team do?

The same pattern fits other weekly paperwork.

* [Listing and visitor notes into a listing, an open house email and follow ups](/blog/ai-for-real-estate-agents/).
* [A product spreadsheet into page copy and replies to buyer questions](/blog/ai-for-ecommerce/).
* [Saved emails into a morning brief with draft replies](/blog/ai-virtual-assistant/).
* [Discovery call notes into a proposal draft](/blog/ai-for-consultants/).

## Where do you start?

With your next client thread: save it, add the two agents, send the brief. [Download Munder Difflin](https://harnessmd.com/download?src=ai-for-small-business&cta=end).

## Sources

* U.S. Small Business Administration, [Plan your business](https://www.sba.gov/counseling/plan-your-business/), read 11 Dec 2026.
* [harnessmd.com](https://harnessmd.com/), home page, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026.
