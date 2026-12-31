---
title: "AI SDR for Founders: Account Notes and First Emails From a List"
description: "An AI SDR for founders who still sell: turn a list of target accounts into account notes and first touch email drafts that you check and send."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai sdr"
secondaryKeywords: ["ai sales development representative", "ai sales agent", "ai outreach", "ai cold email"]
tags: ["Use Cases", "founders"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is an AI SDR?"
    a: "An AI sales development representative is an AI agent that does the research and first drafts of outbound sales: notes on each account, a reason to reach out and a first email. In this guide a person checks every draft and sends it."
  - q: "Can an AI SDR send the emails for me?"
    a: "Not in this setup. The agents write drafts to `emails.md`, and you send each one from your own mail after you check it."
  - q: "Is AI cold email legal?"
    a: "In the US, the CAN-SPAM Act lists what a commercial email must include, among them \"a valid physical postal address of the sender\" and a way to decline further emails. Rules differ by country, so a professional checks your emails and your list."
  - q: "Will an AI sales agent replace doing sales myself?"
    a: "Not in this setup. The agents research and draft; you pick the accounts, check the facts, decide what goes out and take the calls."
  - q: "How often should I run it?"
    a: "When you add accounts to the list. A Weekly schedule in Automations can send the same brief every Monday, and each run lands in Inbox."
---

An AI SDR is an AI agent that researches target accounts and drafts first emails, while a person decides what gets sent. This page shows the input (a CSV of six accounts), the setup (two agents in Munder Difflin) and the output (account notes and email drafts). Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-sdr&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What can an AI SDR do for a founder?

It can turn your list of target accounts into notes and first drafts, so your hour goes on judgment instead of typing. It cannot know your product's real fit, and it can get a fact about a company wrong. Our view: let agents draft the AI outreach, and keep the list, the facts and the send button in your own hands.

## What do you need?

You need Munder Difflin with one AI engine signed in, a new empty folder called `outreach` (the install guide's advice for a first job), a CSV of accounts you chose yourself, and `footer.txt`. The sample is for Tallyroom, an invented startup that sends invoice reminders. Every company in it is made up.

**Sample input: `accounts.csv`**

```
company,website,role,why_they_might_care
Juniper Lane Studio,juniperlane.example,Studio owner,Posted that late invoices hurt cash flow
Copperfield Signs,copperfield.example,Office manager,Chases invoices by hand each Friday
Bramble and Oak Interiors,brambleoak.example,Founder,Just hired a first bookkeeper
Northwick Print Co,northwick.example,Finance lead,Moving off spreadsheets this quarter
Little Heron Films,littleheron.example,Producer,Clients often pay two months late
Saltmarsh Digital,saltmarsh.example,COO,Opened a second office
```

**Sample input: `footer.txt`**

```
This is a sales email from Tallyroom.
Sam, Tallyroom, 14 Example Road, Springfield.
Reply "no more" and I will not write again.
```

## How do you set up the agents?

You add a writer and a reviewer, then send one brief from Home. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Put `accounts.csv` and `footer.txt` in the `outreach` folder.
2. Open **Agents**, press **Add an agent** and fill in: **Name** `Scout`; **Role: what this agent owns** `Account research and first touch drafts`; **Goal: what done looks like, in one line** `accounts.md and emails.md cover every row of accounts.csv`; **Folder** `outreach`. Pick a **Provider** and **Model**, then press **Add agent**.
3. Press **Add an agent** again: **Name** `Checker`; **Role: what this agent owns** `Checks Scout's files against accounts.csv`; **Goal: what done looks like, in one line** `review.md lists every claim not in the input`; **Folder** `outreach`. Our view: a second engine suits a reviewer. Press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief.

```
Scout: read accounts.csv in outreach. Write accounts.md: per row, what
the company does, a reason to reach out, the hook. Use only the CSV;
mark anything else (check). Then write emails.md:
one first touch email per account, under 70 words, no promises, ending
with footer.txt.
Checker: then compare both files with accounts.csv and write review.md:
every fact not in the CSV, every long email, every missing footer.
Do not send anything.
```

As [harnessmd.com](https://harnessmd.com/) put it on 11 Dec 2026: "Describe the job in plain words. Your orchestrator plans it and hands each step to the right agent." If an agent has a question, it waits in **Inbox** under **Ask me**. [Munder Difflin Orchestrator: Route Work to the Right Agent](/blog/munder-difflin-orchestrator/) explains the hand off.

## What does the finished output look like?

Two Markdown files in `outreach`, matching the input. Your own output will differ, and a person reviews it before any email reaches a customer.

**Sample output: `accounts.md`**

```
Juniper Lane Studio, studio owner. Does: design (check).
Reason: posted that late invoices hurt cash flow. Hook: no more chasing.
Copperfield Signs, office manager. Does: sign maker (check).
Reason: chases invoices by hand each Friday. Hook: Fridays back.
Bramble and Oak Interiors, founder. Does: interior design (check).
Reason: first bookkeeper hired. Hook: reminders from day one.
Northwick Print Co, finance lead. Does: printing (check).
Reason: leaving spreadsheets this quarter. Hook: add reminders now.
Little Heron Films, producer. Does: film production (check).
Reason: clients pay two months late. Hook: steady, polite reminders.
Saltmarsh Digital, COO. Does: digital agency (check).
Reason: opened a second office. Hook: one process for both.
```

**Sample output: `emails.md`** (subject line, then body; each email ends with `footer.txt`, not repeated here)

```
1. Late invoices at Juniper Lane
Hi, I read your post on late invoices. Tallyroom sends polite
reminders on a schedule, so nobody chases. Open to a short call?
2. Your Friday invoice chase
Hi, I hear Copperfield chases invoices by hand each Friday.
Tallyroom sends those reminders for you. Worth a look?
3. Your new bookkeeper
Hi, congratulations on the first bookkeeper. Tallyroom gives them
reminders that run from day one. Happy to show you.
4. Reminders in the new setup
Hi, Northwick is leaving spreadsheets this quarter. Tallyroom can
run invoice reminders in the new setup. A short call?
5. Clients paying late
Hi, I hear clients often pay Little Heron two months late. Tallyroom
sends steady, polite reminders. Open to a quick look?
6. One process for two offices
Hi, congrats on the second office. Tallyroom keeps
reminders the same in both. Worth a short call?
```

## What must a person check before sending?

Read `review.md`, then each email.

* Every fact matches the CSV or the company's own site. Open the site yourself for anything marked (check).
* The reason is real and current, and the person and address are right.
* The subject line matches the email.
* The footer is there: it says the email is a sales email, gives your real postal address and offers a clear way to opt out.
* You send each one yourself, from your own mail.

In the US, the [CAN-SPAM Act](https://www.law.cornell.edu/uscode/text/15/7701) says a commercial email must provide "clear and conspicuous identification that the message is an advertisement or solicitation", notice of how to decline further emails, and "a valid physical postal address of the sender" ([15 U.S. Code § 7704, Cornell LII](https://www.law.cornell.edu/uscode/text/15/7704), read 11 Dec 2026). The same section bars a subject heading the sender knows is "likely to mislead a recipient". Rules differ outside the US. This is not legal advice: a professional checks your AI cold email.

## How do you run it again?

A schedule sends the brief again as the list grows. Open **Automations**, press **New automation**, then **Schedule**. Set **Label** `Monday accounts`, **When** **Weekly** with Monday and a time, **Sends to** your orchestrator, and paste the brief into **Message**, asking for new rows only. Turn the switch on and press **Save**. Each run lands in **Inbox**. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers the options.

The founders kit, [AI for Startups: Turn Your Deal Sheet Into a Monday Memo](/blog/ai-for-startups/), has more tasks.

## Where do you start?

Add Scout and Checker, and try it first on accounts you know well, so a wrong fact stands out. [Download Munder Difflin](https://harnessmd.com/download?src=ai-sdr&cta=end).

## Sources

* [15 U.S. Code § 7704](https://www.law.cornell.edu/uscode/text/15/7704), Cornell LII, read 11 Dec 2026.
* [15 U.S. Code § 7701](https://www.law.cornell.edu/uscode/text/15/7701), Cornell LII, read 11 Dec 2026.
* [harnessmd.com](https://harnessmd.com/), read 11 Dec 2026.
