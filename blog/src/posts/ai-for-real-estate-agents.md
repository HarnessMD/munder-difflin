---
title: "AI for Real Estate Agents: Listing, Open House and Follow Ups"
description: "AI for real estate agents, shown on one real task: turn your listing and visitor notes into a listing, an open house email and follow ups you check."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai for real estate agents"
secondaryKeywords: ["ai tools for real estate agents", "ai listing description", "ai for realtors", "real estate follow up email"]
tags: ["Use Cases", "solopreneurs"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can AI write a real estate listing description?"
    a: "Yes, as a first draft. Give it the facts you already hold, such as rooms, upgrades, lot and nearby places, and it writes the copy. It cannot check those facts, so you read every line before the listing goes out."
  - q: "Does fair housing law apply to listings written with AI?"
    a: "Yes. The Fair Housing Act bars any advertisement for the sale or rental of a dwelling that indicates a preference on protected grounds such as familial status. Treat an AI draft like one you wrote: describe the property, not who should live there, and have a person review it. This is not legal advice: ask your broker or a fair housing professional."
  - q: "Can AI send my open house follow up emails?"
    a: "In the setup on this page, no. The agent writes each follow up and the day to send it into a file, and you send them yourself after you read them."
  - q: "What do I need to try this?"
    a: "Your listing notes, your open house visitor notes, a computer and one AI engine such as Claude Code or Codex. Munder Difflin is free and open source."
  - q: "Will my result match the sample on this page?"
    a: "No. The samples here were written for this page to show the shape of each file. Your own output will differ, and a person reviews it before it goes to a client."
---

AI for real estate agents works best as a drafting assistant: it turns the notes you already keep into listing copy, invitations and follow ups that you check and send. This page shows a sample set of listing and visitor notes, a two agent setup in Munder Difflin, and the four finished files. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-real-estate-agents&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) walks through every screen.

## What can AI do for a solo real estate agent?

It drafts listings and follow ups from facts you supply, and it cannot check those facts.

Fair housing law also applies to what it writes. The [Fair Housing Act](https://www.justice.gov/crt/fair-housing-act-1) makes it unlawful to publish any "notice, statement, or advertisement, with respect to the sale or rental of a dwelling that indicates any preference, limitation, or discrimination based on race, color, religion, sex, handicap, familial status, or national origin" ([42 U.S.C. 3604, Cornell LII](https://www.law.cornell.edu/uscode/text/42/3604)). So a person reviews every listing before it goes out. This is not legal advice; ask your broker or a fair housing professional.

## What do you need?

You need your notes, a computer and one AI engine, such as Claude Code. The makers say "Agents, memory and tasks are plain files on your computer" ([harnessmd.com](https://harnessmd.com/)), so your notes go in as a file and the drafts come back as files.

## What does the sample input look like?

It is one file, `notes.md`. Every name is made up.

Sample input:

```
14 Larkspur Court, Fernbrook (fictional)
3 bed, 2 bath, 1,640 sq ft, built 1998, lot 0.24 acre
Kitchen redone 2024: quartz counters, gas range, new cabinets
Primary bed: walk in closet, en suite bath, double sink
Bed 3: built in desk
New roof 2023, heat pump 2022
Fenced back yard, raised garden beds
Willow Park 0.3 mi on foot (seller measured)
School district: Fernbrook Unified (buyer to verify)
Open house: Sat 9 Jan, 11:00 to 1:00
Agent: Robin Alder, Alder & Fern Homes

Visitors
1. Jordan Pike: loved the kitchen, asked about the roof
2. Casey Lind: works from home, asked about internet
3. Morgan Tate: just starting, wants similar homes
```

## How do you set up the agents?

Add a writer and a reviewer that checks its files. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**.
2. **Name**: Listing Writer. **Role: what this agent owns**: Listing copy, open house emails and visitor follow ups. **Goal: what done looks like, in one line**: `listing.md`, `open-house-email.md` and `follow-ups.md` written only from `notes.md`. **Folder**: your listing folder, holding `notes.md` (the [install guide](/blog/how-to-install-and-use-munder-difflin/) advises a new empty folder). Pick a **Provider** and **Model**, then press **Add agent**.
3. Press **Add an agent** again. **Name**: Listing Reviewer. **Role: what this agent owns**: Checks the writer's files against the notes. **Goal: what done looks like, in one line**: `review.md` lists every claim not in the notes and every line about who should live there. **Folder**: the same folder. Press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```
In the listing folder, read notes.md. Listing Writer: write
listing.md (about 140 words, property facts only, no words
about who should live there), open-house-email.md, and
follow-ups.md with one message per visitor and the day to
send it. Use only facts in notes.md. Then Listing Reviewer:
check all three files against notes.md and write review.md.
Do not send anything.
```

Your orchestrator turns it into cards on **Tasks** for each agent. A question for you waits in **Inbox** under **Ask me**. More in [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/).

## What does the finished output look like?

Four files land in the folder. These were written for this page; your own output will differ.

Sample output:

```
listing.md
14 Larkspur Court is a three bedroom, two bath home of 1,640
square feet on a 0.24 acre lot in Fernbrook. The kitchen was
redone in 2024 with quartz counters, a gas range and new
cabinets. The primary bedroom has a walk in closet and an en
suite bath with a double sink. The third bedroom has a built
in desk. The big items are recent: a new roof in 2023 and a
heat pump in 2022. Out back, a fenced yard holds raised
garden beds. Willow Park is about 0.3 miles away on foot.
The home is in the Fernbrook Unified school district; buyers
should confirm with the district. The house was built in
1998. See it at the open house on Saturday 9 January, 11:00
to 1:00. Listed by Robin Alder of Alder & Fern Homes.

open-house-email.md
Subject: Open house Saturday 9 Jan, 14 Larkspur Court
Hi {first name},
14 Larkspur Court is open Saturday 9 January, 11:00 to 1:00:
three bedrooms, a 2024 kitchen and a fenced yard near
Willow Park.
Robin Alder, Alder & Fern Homes

follow-ups.md
Jordan Pike, send Sunday 10 Jan: Thanks for coming. You
asked about the roof: the house got a new roof in 2023.
Would a second look this week help?
Casey Lind, send Monday 11 Jan: Thanks for visiting. I will
ask the seller which internet providers serve the house and
write back.
Morgan Tate, send Monday 11 Jan: Thanks for stopping by.
Shall I send you similar homes as they come up?

review.md
Claims not in notes.md: none.
Lines about who should live there: none.
Confirm: park distance (seller measured), school district
(buyer to verify).
```

## What must a person check before it goes out?

You check every fact and phrase; the agents only know `notes.md`.

* **Facts.** Each number matches the notes and the property record.
* **People.** Describe the house, not the buyer.
* **Promises.** No follow up promises what you cannot deliver.
* **Sending.** You send each email yourself.

## How do you run it again for the next open house?

Use a **Weekly** schedule in **Automations** so the writer drafts follow ups for new visitors.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Open house follow ups. **When**: **Weekly**; pick the days and the time, such as Monday at 9:00.
3. **Sends to**: Listing Writer.
4. **Message**: `Add follow ups for new visitors in notes.md. Do not send.`
5. Turn the switch on and press **Save**.

Each run lands in **Inbox**. See [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/). For more tasks like this one, see the [AI for small business kit](/blog/ai-for-small-business/). To set your 2027 goals first, copy our one page [real estate agent business plan](/blog/real-estate-agent-business-plan/).

## Where do you start?

Put your next listing's notes in one file. [Download Munder Difflin](https://harnessmd.com/download?src=ai-for-real-estate-agents&cta=end), and read every draft before it reaches a client.

## Sources

* [42 U.S. Code § 3604, Cornell Legal Information Institute](https://www.law.cornell.edu/uscode/text/42/3604), read 11 Dec 2026.
* [The Fair Housing Act, U.S. Department of Justice](https://www.justice.gov/crt/fair-housing-act-1), read 11 Dec 2026.
* [harnessmd.com](https://harnessmd.com/), read 11 Dec 2026.
