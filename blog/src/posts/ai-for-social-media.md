---
title: "AI for Social Media: Plan Two Weeks of Posts With Two Agents"
description: "AI for social media, step by step: turn a one page product sheet into a two week content calendar and post drafts, with a second agent checking every claim."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai for social media"
secondaryKeywords: ["ai social media content", "ai content calendar", "ai for social media posts", "ai social media manager"]
tags: ["Use Cases", "Non-Technical"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can AI manage my social media?"
    a: "It can draft the calendar and posts from facts you give it, and a second agent can check every claim. A person still approves and schedules each post."
  - q: "How do I make a social media content calendar with AI?"
    a: "Put a one page product sheet with channels and dates in a folder. One agent writes calendar.csv and posts.md from it; a second checks both against the sheet in check.md."
  - q: "Will the agents post to my accounts?"
    a: "Not in this guide. The agents write files in a folder. A person reads check.md, fixes anything on hold and schedules each post in the tool they already use."
  - q: "Do I have to label posts when creators get free products?"
    a: "Free products can be a material connection. The FTC's endorsement guides, 16 CFR 255.5, say one the audience would not expect that might change their trust must be disclosed clearly and conspicuously. Ask a professional; this is not legal advice."
  - q: "Is AI for social media free with Munder Difflin?"
    a: "The app is free and open source, and its agents run on AI subscriptions you already pay for. The orchestrator and automations used here are Pro features, and the free plan covers them up to a monthly allowance of work tokens."
---

AI for social media means an AI agent drafts your content calendar and posts from facts you supply, and a person approves every post. This page shows a sample product sheet, the setup for two agents that plan and check, and the finished `calendar.csv`, `posts.md` and `check.md`. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-social-media&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup from zero.

## What does the sample input look like?

It is one page for a fictional bottle brand, Marrow Creek Goods, with channels and dates at the bottom.

Sample input, `product-sheet.md`:

```markdown
# Product sheet: Tidewell bottle, Marrow Creek Goods
Body: double wall stainless steel
Keeps drinks cold 24 hours, hot 12 hours
Lid: leakproof screw cap. Lid is dishwasher safe; body is hand wash only
Sizes: 500 ml $28, 750 ml $34, 1 litre $39
Colours: sage, slate, sand
Link: marrowcreek.example/tidewell
Customer quote (SAMPLE, not approved): "It rode in my bag all week
and never leaked." Jo R.
Do not say: BPA free, lifetime warranty (not confirmed)
Channels: Instagram Mon and Thu, LinkedIn Tue
Dates: 4 to 15 Jan 2027
```

Your own sheet needs what you may say, what you must not, and the channels.

## How do you set up the two agents?

You add a planner and a checker with **Add an agent**, give both the same folder, and send one brief from **Home**. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `social-plan`, and put `product-sheet.md` in it.
2. Open **Agents** and press **Add an agent**. **Name**: Social Planner. **Role: what this agent owns**: the social media calendar and post drafts for the Tidewell launch. **Goal: what done looks like, in one line**: `calendar.csv` and `posts.md` cover every slot on the sheet and use only its facts. **Folder**: `social-plan`. Pick a **Provider** and **Model**, then press **Add agent**.
3. Press **Add an agent** again. **Name**: Claim Checker. **Role: what this agent owns**: checking every claim in the posts against the product sheet. **Goal: what done looks like, in one line**: `check.md` lists each claim with Pass, Fail or Hold. **Folder**: `social-plan`. Pick a **Provider** and **Model**, then press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Social plan for the Tidewell launch, folder social-plan.
Social Planner: from product-sheet.md, write calendar.csv (date,
channel, post type, hook, link), one row per slot on the sheet, and
posts.md, one short draft per row. Sheet facts only.
Claim Checker: check both files against product-sheet.md and write
check.md: each claim, its sheet line, Pass, Fail or Hold.
Change no other file. Ask me if a fact is unclear.
```

[Your First Hour With Munder Difflin 0.6.0](/blog/your-first-hour-with-munder-difflin/) shows these screens, and [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/) covers writing briefs.

## What does the finished plan look like?

It is three files in the `social-plan` folder. The [README](https://github.com/HarnessMD/munder-difflin) says "Agents, memory and tasks are plain files in a folder you choose". Your own output will differ in wording; the facts should not, and a person reviews every post before a customer sees it.

Sample output, `calendar.csv`:

```csv
date,channel,post type,hook,link
2027-01-04,Instagram,photo,Meet Tidewell: cold for 24 hours,marrowcreek.example/tidewell
2027-01-05,LinkedIn,text post,A bottle that does not leak in your bag,marrowcreek.example/tidewell
2027-01-07,Instagram,carousel,Three sizes for three kinds of day,marrowcreek.example/tidewell
2027-01-11,Instagram,reel,Hot coffee at 8. Still hot at lunch,marrowcreek.example/tidewell
2027-01-12,LinkedIn,text post,One bottle for the desk and the commute,marrowcreek.example/tidewell
2027-01-14,Instagram,quote card,What a customer said,marrowcreek.example/tidewell
```

Sample output, `posts.md`:

```markdown
# Posts: Tidewell launch, 4 to 15 Jan 2027
## 1. Instagram, Mon 4 Jan
Meet Tidewell. Double wall steel keeps water cold for 24 hours.
Sage, slate or sand. Link in bio.
## 2. LinkedIn, Tue 5 Jan
A leakproof screw cap for your laptop bag. Cold for 24 hours.
From $28. marrowcreek.example/tidewell
## 3. Instagram, Thu 7 Jan
Slides: 500 ml, $28 / 750 ml, $34 / 1 litre, $39.
## 4. Instagram, Mon 11 Jan
Hot coffee at 8. Still hot at lunch. Tidewell keeps drinks hot
for 12 hours.
## 5. LinkedIn, Tue 12 Jan
One bottle for the desk and the commute. The lid goes in the
dishwasher; wash the body by hand. marrowcreek.example/tidewell
## 6. Instagram, Thu 14 Jan
"It rode in my bag all week and never leaked." Jo R.
```

Sample output, `check.md`:

```markdown
# Check: posts.md and calendar.csv against product-sheet.md
1. Double wall steel; cold 24 hours; colours: lines 2, 3, 6. Pass
2. Leakproof screw cap; cold 24 hours; from $28: lines 3 to 5. Pass
3. Three sizes and prices: line 5. Pass
4. Hot 12 hours: line 3. Pass
5. Lid dishwasher safe, body hand wash: line 4. Pass
6. Quote is marked SAMPLE, not approved. Hold
Do not say list: not used. Pass
Slots: 4 Instagram (Mon, Thu), 2 LinkedIn (Tue), 4 to 15 Jan. Pass
Links: all 6 in calendar.csv match line 7. Pass
Problems: 1 hold (post 6)
```

## What must a person check before scheduling anything?

Read `check.md` first, then every draft; the agents only know the sheet.

* **Any Fail or Hold line.** Post 6 waits for a real quote from a customer who agrees to its use.
* **Prices and dates.** Still true on the day each post goes out?
* **Paid or gifted posts.** Free bottles or money for a creator can be a material connection. The FTC's endorsement guides say one the audience would not expect, that might change how much they trust the post, "must be disclosed clearly and conspicuously" ([16 CFR 255.5](https://www.law.cornell.edu/cfr/text/16/255.5)). That is not legal advice; a professional checks your case.
* **Pictures.** The plan is words only.

An agent's question waits in **Inbox**, under **Ask me**; type a short answer and press **Answer**. Then a person schedules each post.

## How do you run it again?

Update the dates in `product-sheet.md` and send the same brief from **Home**, or put it on a schedule in **Automations**:

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Friday social plan. **When**: **Weekly**. A new schedule starts on weekdays at 09:00, so tap the other day letters off to leave only F, and set 10:00.
3. **Sends to**: your orchestrator.
4. **Message**: the brief above.
5. Turn the switch on and press **Save**.

Each run lands in **Inbox**. **When** has no every two weeks option, so update the sheet's dates before each Friday run. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) says a schedule on your computer "runs while the app is open".

The same writer and checker pattern fills a report in [Weekly Report Template: Copy It, Then Let Two AI Agents Fill It](/blog/weekly-report-template/). For the whole week, see [How to Automate Your Content With Muse + an Office of Agents](/blog/automate-content-with-meta-muse/).

## Ready to plan your first two weeks?

Write your one page sheet, then [Download Munder Difflin](https://harnessmd.com/download?src=ai-for-social-media&cta=end) and add the two agents.

## Sources

* [16 CFR 255.5, Disclosure of material connections](https://www.law.cornell.edu/cfr/text/16/255.5), Cornell LII, read 11 Dec 2026.
* [harnessmd.com](https://harnessmd.com/), the free plan line, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), what the app is, read 11 Dec 2026.
