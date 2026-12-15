---
title: "AI for HR: Turn a New Hire Sheet Into an Onboarding Plan"
description: "AI for HR, shown with one task: two AI agents turn a new hire sheet into a two week onboarding plan, a welcome email and a manager checklist."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai for hr"
secondaryKeywords: ["ai in hr", "ai tools for hr", "ai for human resources", "ai onboarding"]
tags: ["Use Cases", "Non-Technical"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "How is AI used in HR?"
    a: "Mostly for drafting and checking paperwork: onboarding plans, welcome emails, checklists and policy summaries. Here one agent drafts an onboarding pack, a second checks it, and a person reviews it."
  - q: "Can AI do employee onboarding?"
    a: "It can draft the plan, welcome email and manager checklist from a new hire sheet, and a second agent can check the dates and names. A person reads everything before the new hire does."
  - q: "Should AI make decisions about people in HR?"
    a: "Our view: no. Use agents for drafts and checks, and keep decisions about people with people. An HR professional checks anything that touches contracts, pay or the law."
  - q: "Is Munder Difflin free for HR work?"
    a: "Yes. It is free and open source, and the free plan lets you use Pro features up to a monthly allowance of work tokens. Its agents run on engines you sign in with your own plan."
---

AI for HR means letting software draft and check the paperwork around people, while people keep the decisions. This page shows one task: a new hire sheet goes in, two AI agents are set up in an app, and out come a two week onboarding plan, a welcome email, a manager checklist and a check file. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-for-hr&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/), How to Install Munder Difflin 0.6.0.

## What does the sample input look like?

One short file, `new-hire.md`: a sheet for a fictional hire at Bramble & Finch Design, plus the handbook headings.

Sample input, `new-hire.md`:

```markdown
| Field     | Value                                  |
| Name      | Robin Tallis                           |
| Role      | Junior Account Manager                 |
| Start     | Mon Jan 4, 2027, 9:30 am               |
| Manager   | Dana Whitlow                           |
| Buddy     | Theo Ashby                             |
| Team      | Client Services                        |
| Equipment | Laptop, headset, building badge        |
| Location  | Columbus, Ohio office                  |

Handbook headings: Welcome and values; IT and security;
Privacy and data; Health and safety; Code of conduct;
Time off and sick leave; Expenses; Working hours; Benefits; Who to ask
```

## How do you set up the two agents?

You add a writer and a checker with **Add an agent**, give both the same folder, and send one brief from **Home**. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `onboarding-robin`, and put `new-hire.md` in it.
2. Open **Agents** and press **Add an agent**. **Name**: Onboarding Writer. **Role: what this agent owns**: onboarding packs for new hires. **Goal: what done looks like, in one line**: the plan, welcome email and manager checklist use only the sheet. **Folder**: `onboarding-robin`. Pick a **Provider** and **Model** you have signed in, then press **Add agent**.
3. Press **Add an agent** again. **Name**: Date Checker. **Role: what this agent owns**: checking dates and names in onboarding files. **Goal: what done looks like, in one line**: `check.md` lists every date and name, with pass or fail. **Folder**: `onboarding-robin`. Pick a **Provider** and **Model**, then press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Onboarding pack for a new hire, in the folder onboarding-robin.
Onboarding Writer: read new-hire.md. Write onboarding-plan.md, day
by day for 10 working days from the start date, with each handbook
heading once; welcome-email.md from the manager; and
manager-checklist.md. Use only names and dates in new-hire.md.
Then Date Checker: read all three files against new-hire.md and
write check.md: every date, weekday and name, pass or fail.
Do not change new-hire.md. Ask me if anything is unclear.
```

[Your First Hour With Munder Difflin 0.6.0](/blog/your-first-hour-with-munder-difflin/) shows these screens, and [How to Brief Your Orchestrator](/blog/how-to-talk-to-your-orchestrator/) covers writing briefs.

## What does the finished onboarding pack look like?

Four Markdown files in `onboarding-robin`. The [README](https://github.com/HarnessMD/munder-difflin) says "Agents, memory and tasks are plain files in a folder you choose". Your own output will differ in wording; the dates and names should not.

Sample output, `onboarding-plan.md`:

```markdown
# Onboarding plan: Robin Tallis, Junior Account Manager
Manager: Dana Whitlow. Buddy: Theo Ashby. Columbus office.

## Week 1
- Mon Jan 4: 9:30 am welcome with Dana. Laptop, headset, badge. Read: Welcome and values.
- Tue Jan 5: Meet Client Services. Read: IT and security; Privacy and data.
- Wed Jan 6: Office walk with Theo. Read: Health and safety; Code of conduct.
- Thu Jan 7: Shadow Theo on two client calls.
- Fri Jan 8: 30 minute check in with Dana. Read: Time off and sick leave; Expenses.

## Week 2
- Mon Jan 11: Set up benefits. Read: Working hours; Benefits.
- Tue Jan 12: Shadow Theo on a client report.
- Wed Jan 13: Draft a first client update; Theo reviews it.
- Thu Jan 14: Own one small client task, with Theo on hand.
- Fri Jan 15: Two week review with Dana; agree 30 day goals. Read: Who to ask.
```

Sample output, `welcome-email.md`:

```markdown
Subject: Welcome to Bramble & Finch, Robin

Hi Robin,

Welcome to Client Services. Your first day is Monday, January 4,
2027: come to the Columbus office at 9:30 am. Your laptop,
headset and badge will be ready. Theo Ashby is your buddy.

See you on Monday,
Dana Whitlow
```

Sample output, `manager-checklist.md`:

```markdown
# Manager checklist: Dana Whitlow, for Robin Tallis
Before the start
- [ ] Order laptop, headset and building badge by Wed Dec 30
- [ ] Send the welcome email by Thu Dec 31
- [ ] Confirm Theo Ashby as buddy
Week 1
- [ ] Mon Jan 4, 9:30 am: welcome meeting
- [ ] Fri Jan 8: 30 minute check in
Week 2
- [ ] Wed Jan 13: read Robin's first client update
- [ ] Fri Jan 15: two week review and 30 day goals
```

Sample output, `check.md`:

```markdown
# Check: three files against new-hire.md
Plan: 10 dates, Mon Jan 4 to Fri Jan 15, 2027, no weekends. Pass
Start: Mon Jan 4, 2027, 9:30 am in plan, email, checklist. Pass
Wed Dec 30, Thu Dec 31, 2026: weekdays. Pass
Names: Robin Tallis, Dana Whitlow, Theo Ashby as in sheet. Pass
Role, team, location: match the sheet. Pass
Equipment: laptop, headset, badge in plan and checklist. Pass
Handbook: 10 of 10 headings, each once. Pass
Problems: 0
Not checked: public holidays.
```

## What must a person check before sending it?

Read `check.md` first, then the three files.

* **Any Fail line.** Fix it before anything reaches the new hire.
* **Public holidays and leave.** The checker does not know your calendar or Theo's.
* **Policy and law.** Our view: agents draft and check, and decisions about people stay with people. An HR professional checks anything about contracts, pay or work eligibility; for Form I-9, see USCIS [Employment Eligibility Verification](https://www.uscis.gov/i-9).
* **Tone.** A person reads the email before Robin does.

Agent questions wait in **Inbox**, under **Ask me**; type a short answer and press **Answer**.

## How do you run it again for the next hire?

Make a folder for the next hire with their `new-hire.md`, and send the brief naming that folder. If new sheets land in one folder, a weekly schedule in **Automations** fits:

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Monday onboarding packs. **When**: **Weekly**; it starts on weekdays at 09:00, so tap T, W, T and F to leave only M.
3. **Sends to**: your orchestrator.
4. **Message**: the brief above, naming the folder where new sheets land.
5. Turn the switch on and press **Save**.

Each run lands in **Inbox**. Schedules saved on your computer run while the app is open; [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers the rest. The same writer and checker pattern fills a status report in [Weekly Report Template: Copy It, Then Let Two AI Agents Fill It](/blog/weekly-report-template/).

## Ready to onboard your next hire?

Write the sheet, then [Download Munder Difflin](https://harnessmd.com/download?src=ai-for-hr&cta=end) and add the two agents.

## Sources

* [harnessmd.com](https://harnessmd.com/), the free plan line, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), plain files in a folder you choose, read 11 Dec 2026.
* [USCIS, Employment Eligibility Verification](https://www.uscis.gov/i-9), Form I-9, read 11 Dec 2026.
