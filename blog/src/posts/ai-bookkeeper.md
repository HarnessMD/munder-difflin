---
title: "AI Bookkeeper for Founders: Bank Export to Accountant Questions"
description: "Set up an AI bookkeeper that turns a month of bank transactions into a categorized list, a month summary and questions for your accountant."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai bookkeeper"
secondaryKeywords: ["ai bookkeeping", "ai for bookkeeping", "ai accounting assistant", "categorize bank transactions with ai"]
tags: ["Use Cases", "founders"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can an AI bookkeeper replace my accountant?"
    a: "No. It drafts the categories, a month summary and a list of questions. You check every medium and low confidence row, and an accountant or bookkeeper reviews the books before anything is filed."
  - q: "What file does an AI bookkeeper need?"
    a: "A CSV export from your bank with a date, a description and an amount for each transaction. You put it in the agent's folder."
  - q: "Which transactions does AI get wrong when it categorizes bank transactions?"
    a: "The ones a bank description does not explain: transfers between your own accounts, cash withdrawals, and a shop that could be an expense or equipment. Ask the agent to mark those low or medium and say why."
  - q: "Can an AI bookkeeper run every month without me?"
    a: "It can start on a schedule. A Weekly schedule in Automations can ask your orchestrator to look for a new bank export and have the agents do the job. You still read the result and answer its questions."
---

An AI bookkeeper is an AI agent that sorts your bank transactions into categories and drafts a month summary, while a person checks the books. This page gives a sample bank export, the setup for a writer agent and a checker agent, and the finished files they should write. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-bookkeeper&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers download and first setup.

## What can AI do for a founder's books?

It can do the first pass: read each bank line, pick a category, total the month and list what it could not decide.

It cannot know what a bank line does not say. A cafe charge could be a client meeting or a personal coffee; a transfer could be savings or a founder loan. Our view: an AI bookkeeper helps when it flags doubt and hurts when it guesses quietly, so this setup asks for a confidence on every row. It is not tax advice, and a professional checks the books.

## What do you need?

You need one month of transactions exported from your bank as a CSV, and Munder Difflin with one AI engine signed in.

Make a new empty folder called `books`, as the install guide advises, and put the export in it. Both agents use it as their Folder.

## What does the sample input look like?

It is a plain bank export, money out as a negative number. Sample input, `bank-2026-11.csv`, for a fictional software startup, Pebblewick Labs:

```csv
date,description,amount
2026-11-02,FERNCASTLE PAY PAYOUT,4820.00
2026-11-03,TALLBIRD CLOUD,-312.40
2026-11-04,MAILKITE TEAM PLAN,-72.00
2026-11-05,PAYROLL RUN NOV A,-6200.00
2026-11-06,TRANSFER FROM SAVINGS,10000.00
2026-11-09,CORNER BEAN CAFE,-18.60
2026-11-10,QUILLMARK LEGAL LLP,-1500.00
2026-11-12,ORBITA AIR 0471,-436.00
2026-11-14,FERNCASTLE PAY PAYOUT,3150.00
2026-11-16,DESIGNLOFT STUDIO,-1200.00
2026-11-18,TALLBIRD CLOUD,-96.10
2026-11-20,PAPERWELL SUPPLY,-64.25
2026-11-23,ATM WITHDRAWAL,-200.00
2026-11-25,PAYROLL RUN NOV B,-6200.00
2026-11-28,BYTEHAUS LAPTOPS,-1899.00
```

## How do you set up the agents?

You add two agents: one writes the books, the other checks them against the bank file. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**.
2. **Name**: Books. **Role: what this agent owns**: monthly bookkeeping drafts from bank exports. **Goal: what done looks like, in one line**: three files written, every row categorized or flagged. **Folder**: `books`. Pick a **Provider** and **Model** you have signed in, then press **Add agent**.
3. Press **Add an agent** again. **Name**: Checker. **Role: what this agent owns**: checking Books' files against the bank export. **Goal: what done looks like, in one line**: `check.md` lists every mismatch, or none. **Folder**: `books`. Pick a **Provider** and **Model**, then press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Books: in the folder books, read bank-2026-11.csv; never change it.
1. categorized.csv: date, description, amount, category,
   confidence (high, medium, low), note. Explain medium and low.
2. month-summary.md: totals by category, money in, money out,
   net, what changed from October (revenue 6,900.00,
   spending 14,100.00).
3. questions-for-accountant.md: questions only an accountant
   can answer, with date and amount.
Never guess a category; mark it low.
Then Checker compares the files with the bank file and every
total, and writes check.md.
```

Munder Difflin's [site](https://harnessmd.com/) says: "Describe the job in plain words. Your orchestrator plans it and hands each step to the right agent." The brief follows [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/): outcome, folder, what done looks like. A question from an agent waits in **Inbox** under **Ask me**.

## What should the finished files look like?

Like the three files below, which match the sample input. Your own output will differ, and a person reviews it before it goes to your accountant or an investor.

Sample output, `categorized.csv`:

```csv
date,description,amount,category,confidence,note
2026-11-02,FERNCASTLE PAY PAYOUT,4820.00,Revenue,high,
2026-11-03,TALLBIRD CLOUD,-312.40,Hosting,high,
2026-11-04,MAILKITE TEAM PLAN,-72.00,Software,high,
2026-11-05,PAYROLL RUN NOV A,-6200.00,Payroll,high,
2026-11-06,TRANSFER FROM SAVINGS,10000.00,Transfer,medium,Not revenue; source to confirm
2026-11-09,CORNER BEAN CAFE,-18.60,Meals,low,Business purpose unknown
2026-11-10,QUILLMARK LEGAL LLP,-1500.00,Legal,high,
2026-11-12,ORBITA AIR 0471,-436.00,Travel,medium,Trip purpose unknown
2026-11-14,FERNCASTLE PAY PAYOUT,3150.00,Revenue,high,
2026-11-16,DESIGNLOFT STUDIO,-1200.00,Contractors,medium,Looks like freelance design
2026-11-18,TALLBIRD CLOUD,-96.10,Hosting,high,Second hosting charge this month
2026-11-20,PAPERWELL SUPPLY,-64.25,Office supplies,high,
2026-11-23,ATM WITHDRAWAL,-200.00,Uncategorized,low,Cash; no receipt in folder
2026-11-25,PAYROLL RUN NOV B,-6200.00,Payroll,high,
2026-11-28,BYTEHAUS LAPTOPS,-1899.00,Equipment,medium,May be an asset not an expense
```

Sample output, `month-summary.md`:

```markdown
# Pebblewick Labs, November 2026
Money in 17,970.00: Revenue 7,970.00 | Transfer 10,000.00
Money out 18,198.35: Payroll 12,400.00 | Equipment 1,899.00
Legal 1,500.00 | Contractors 1,200.00 | Travel 436.00
Hosting 408.50 | Uncategorized 200.00 | Software 72.00
Office supplies 64.25 | Meals 18.60

Net: down 228.35. Without the transfer: down 10,228.35.

## What changed from October
* Revenue up 1,070.00; spending up 4,098.35.
* Large items: laptop, legal, design contractor (4,599.00).
* 6 rows are medium or low: add the cafe and flight purpose;
  4 are in questions-for-accountant.md.
```

Sample output, `questions-for-accountant.md`:

```markdown
# Questions for the accountant, November 2026
1. 6 Nov, 10,000.00 in, TRANSFER FROM SAVINGS. Coded as a
   transfer. Or is it a founder loan or investment?
2. 28 Nov, 1,899.00, BYTEHAUS LAPTOPS. Expense, or equipment?
3. 16 Nov, 1,200.00, DESIGNLOFT STUDIO, a freelance designer.
   What paperwork do we need from them?
4. 23 Nov, 200.00 ATM cash, no receipt. How do we record it?
```

## What must a person check before it goes out?

Read `check.md` first, then every row that is not high confidence.

* **The totals.** The amounts should add up to the month's change in your bank balance: here, down 228.35. Checker tests it.
* **The medium and low rows.** Fix categories and add the purpose the bank line leaves out.
* **The questions.** Delete any you can answer, then send the rest with `categorized.csv` to your accountant. A professional checks the books before anything is filed or shown to an investor.
* **The source files.** The IRS [recordkeeping page](https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping) says "You must keep your records as long as needed to prove the income or deductions on a tax return." Keep the bank export and receipts, not only the AI's list, and ask your accountant what your business needs to keep.

## How do you run it every month?

Set a **Weekly** schedule in **Automations** that looks for a new export.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Monthly books. **When**: **Weekly**; tap M for Monday and set 08:30.
3. **Sends to**: your orchestrator.
4. **Message**: "If a new bank export is in the folder books, repeat the bookkeeping job in a subfolder named for its month, then have Checker check it. If not, reply with one line."
5. Turn the switch on and press **Save**.

Each run lands in **Inbox**. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers the rest of the screen. For more jobs a founder can hand off, see the [founders kit](/blog/ai-for-startups/).

## Where do you start?

Export last month from your bank, add the two agents, and send the brief. [Download Munder Difflin](https://harnessmd.com/download?src=ai-bookkeeper&cta=end) to set it up.

## Sources

* IRS, [Recordkeeping](https://www.irs.gov/businesses/small-businesses-self-employed/recordkeeping), read 11 Dec 2026.
* Munder Difflin, [home page](https://harnessmd.com/), read 11 Dec 2026.
