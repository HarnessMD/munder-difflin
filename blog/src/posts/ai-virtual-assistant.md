---
title: "AI Virtual Assistant: A Morning Email Brief for Solo Owners"
description: "Set up an AI virtual assistant that reads the emails you saved overnight and writes a morning brief and three draft replies. Sample files included."
date: 2026-12-11
category: use-cases
categoryLabel: "Use Cases"
type: Non-technical
primaryKeyword: "ai virtual assistant"
secondaryKeywords: ["ai executive assistant", "ai personal assistant", "ai assistant for small business", "ai virtual assistant for small business"]
tags: ["Use Cases", "solopreneurs"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is an AI virtual assistant?"
    a: "Software that does admin work you would hand a human assistant, such as sorting email and drafting replies. In this guide it is two agents that work on files in one folder: one writes the brief and drafts, one checks them against the emails."
  - q: "Can an AI virtual assistant send emails for me?"
    a: "Not in this setup. The brief tells the agents \"Do not send anything\", so they write drafts into a file, and you read, edit and send each reply yourself."
  - q: "Is an AI virtual assistant worth it for a small business?"
    a: "We think so for repeat admin with clear inputs, like a morning pass over the inbox. It cannot know your calendar, prices or promises unless they are in the files, so a person checks every draft before it goes out."
  - q: "How does the brief run every weekday?"
    a: "With a schedule in Automations: pick Weekly, choose the weekdays and a time, send it to your orchestrator, switch it on and press Save. A schedule on your computer runs while the app is open."
  - q: "Does the assistant read my mailbox directly?"
    a: "Not in this guide. You save each email as a text file in the agents' folder, and the agents read those files."
---

An AI virtual assistant is software that does the admin work you would hand a human assistant, such as sorting email and drafting replies. This page shows one weekday task end to end: six saved emails in, two agents set up in a desktop app, and the brief and drafts out. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-virtual-assistant&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What can an AI virtual assistant do for a solo owner?

It reads what came in, sorts it and drafts the easy replies, so you start the day deciding. It knows only the files you give it, not your calendar or what you said on the phone, and it can misread a date. So it drafts, and you send.

Assistant or AI employee? Our [five question test](/blog/ai-employee-or-ai-assistant/) tells you which one a job needs.

## What do you need?

You need the app, one AI engine signed in, and a folder of saved emails. The [Munder Difflin README](https://github.com/HarnessMD/munder-difflin) says "Agents, memory and tasks are plain files in a folder you choose."

Make a new empty folder `owl-creek-desk` with a subfolder `inbox`, and each evening save the emails you want covered there as text files. An engine runs with your own permissions and is not locked in its folder, so the install guide advises a new empty one.

## What does the sample input look like?

Six emails for Rowan, who runs Owl Creek Copy, a made up copywriting shop.

Sample input, six files in `inbox`:

```
01-maple-row.txt     From: Dana Fern, Maple Row Bakery (client)
  Can the menu copy include a gluten free line? Is Thursday
  17 Dec still the delivery date?
02-cedar-hosting.txt From: Cedar Hosting billing
  Reminder: invoice CH-2214 for website hosting is due 15 Dec.
03-tidepool.txt      From: Ivo Marsh, Tidepool Print Co.
  Paper delay: the Maple Row brochures ship 21 Dec, not 16 Dec.
04-small-desk.txt    From: Priya Lark, The Small Desk Show
  Would you join a 30 minute podcast episode on pricing in January?
05-freelance-fri.txt From: Freelance Friday newsletter
  This week: five ways to plan your quarter.
06-birchwood.txt     From: Sam Okoro, Birchwood Labs
  We liked your case study. Could we have a 20 minute call on
  Tuesday or Wednesday about website copy?
```

## How do you set up the agents?

You add a writer and a checker with **Add an agent**, then send one brief from **Home**. The [Munder Difflin home page](https://harnessmd.com/) says "Describe the job in plain words. Your orchestrator plans it and hands each step to the right agent." The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Open **Agents** and press **Add an agent**.
2. **Name:** Brief Writer. **Role: what this agent owns:** reads the saved emails in inbox and writes the morning brief and reply drafts. **Goal: what done looks like, in one line:** a brief and drafts that use only facts from the emails. **Folder:** `owl-creek-desk`. **Provider:** Claude Code. **Model:** one your plan offers. Press **Add agent**.
3. Press **Add an agent** again. **Name:** Brief Checker. **Role: what this agent owns:** checks the brief and drafts against the emails. **Goal: what done looks like, in one line:** a list of every line that does not match an email. **Folder:** the same `owl-creek-desk`. **Provider:** Codex. **Model:** one your plan offers. Press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```
Morning brief for Owl Creek Copy, in the folder owl-creek-desk.
1. Brief Writer: read every file in inbox. Write morning-brief.md
   with sections Reply today, Waiting, Ignore, then a numbered
   Needs you list. Write drafts.md with up to three short replies
   signed Rowan. Use only facts in the emails.
2. Brief Checker: then compare both files with inbox. Write
   check.md listing any date, fact or promise not in an email.
3. Then move every file in inbox into inbox/done.
Do not send anything.
```

[How to brief your orchestrator](/blog/how-to-talk-to-your-orchestrator/) has more. A question from an agent waits in **Inbox**, under **Ask me**.

## What does the finished output look like?

Three files in `owl-creek-desk`. Your own output will differ.

Sample output, `morning-brief.md`:

```
# Morning brief, Mon 14 Dec
## Reply today
- Maple Row Bakery (01): gluten free line; is Thu 17 Dec still
  the delivery date? Draft 1.
- Tidepool Print (03): Maple Row brochures ship 21 Dec, not
  16 Dec. Draft 2.
- Birchwood Labs (06): new lead, 20 minute call Tue or Wed. Draft 3.
## Waiting
- Cedar Hosting (02): invoice CH-2214 due Tue 15 Dec.
- The Small Desk Show (04): 30 minute podcast on pricing, January.
## Ignore
- Freelance Friday (05): newsletter.
## Needs you
1. Maple Row asks about 17 Dec, but 03 moves their brochures
   to 21 Dec. Decide what to tell Dana before Draft 1 goes.
2. Pay CH-2214 by 15 Dec.
3. Say yes or no to the podcast.
```

Sample output, `drafts.md`:

```
## Draft 1, to Dana Fern
Hi Dana, yes, I can add a gluten free line. Please send the exact
wording you want. Thursday 17 Dec still holds. Rowan
## Draft 2, to Ivo Marsh
Hi Ivo, thanks for the warning. I need to check 21 Dec with the
client and will confirm by the end of today. Rowan
## Draft 3, to Sam Okoro
Hi Sam, thank you. Could you send two times on Tuesday or
Wednesday that suit you? I will confirm one. Rowan
```

Sample output, `check.md`:

```
- Draft 1: "Thursday 17 Dec still holds" is in no email, and 03
  says the Maple Row brochures now ship 21 Dec. Cut or fix it.
- Draft 2: "will confirm by the end of today" is a promise in no
  email. Rowan decides.
```

## What must a person check before a reply goes out?

Every date, promise and claim, against the email and your calendar. The checker knows only the emails.

* **Dates.** Draft 1 promises 17 Dec, but the printer now ships the Maple Row brochures on 21 Dec. Fix it or cut it.
* **Claims.** We think wording such as "gluten free" should come from the client.
* **Money.** The assistant lists the invoice. You pay it.

## How do you run it every weekday?

Save the brief as a schedule in **Automations**.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label:** Morning brief.
3. **When:** **Weekly**: tap M, T, W, T and F, and set 07:30.
4. **Sends to:** your orchestrator.
5. **Message:** the brief above.
6. Turn the switch on, since a new schedule starts off, and press **Save**.

The office on your computer stops when the app closes or the laptop sleeps, so leave it open. [The Automations guide](/blog/munder-difflin-automations/) covers missed runs.

[AI for small business](/blog/ai-for-small-business/) has more guides for solopreneurs.

## Where do you start?

Make the folder, save tonight's emails and add the two agents. [Download Munder Difflin](https://harnessmd.com/download?src=ai-virtual-assistant&cta=end).

## Sources

* [harnessmd.com](https://harnessmd.com/), home page, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026.
