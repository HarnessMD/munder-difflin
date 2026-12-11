---
title: "Weekly Report Template: Copy It, Then Let Two AI Agents Fill It"
description: "A weekly report template to copy, a sample team sheet, and two AI agents that fill it every Friday and check every number against the sheet."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "weekly report template"
secondaryKeywords: ["weekly status report template", "weekly report example", "ai weekly report", "automate weekly report"]
tags: ["Use Cases", "Non-Technical"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What should a weekly report include?"
    a: "Six headings cover most teams: highlights, done, slipping, blocked, next week, and a small table of numbers that add up to the whole sheet."
  - q: "How long should a weekly status report be?"
    a: "We think one page. A manager reads the highlights and the blocked list first, so put those near the top and keep each line short."
  - q: "Can AI write my weekly report?"
    a: "An AI agent can draft it from your team's spreadsheet, and a second agent can check every number against that sheet. A person still reads the report before it goes to a manager or a client."
  - q: "How do I automate a weekly report?"
    a: "In Munder Difflin, open Automations, press New automation, then Schedule, pick Weekly, tap the other weekdays off to leave only Friday, and set a time. Put this week's sheet in the folder first. Schedules saved on your computer run while the app is open."
---

A weekly report template is a fixed set of headings (highlights, done, slipping, blocked, next week, numbers) that you fill in from the week's work. This page gives you one to copy, a sample team spreadsheet, the setup for two AI agents that fill it and check it, and the finished report. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=weekly-report-template&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with [How to Install Munder Difflin 0.6.0](/blog/how-to-install-and-use-munder-difflin/).

## What does the sample input look like?

It is one week of work for a fictional five person operations team at Larkspur Freight, exported as a CSV file.

Sample input, `team-week.csv`:

```csv
task,owner,status,due,hours,notes
Renew forklift lease,Priya Fennel,done,2026-12-08,3,Signed copy in shared drive
Q1 shift rota,Priya Fennel,in progress,2026-12-15,5,Two staff still to confirm
Pallet stock count,Tom Marsh,done,2026-12-09,6,412 pallets counted
Fix loading bay door,Tom Marsh,blocked,2026-12-10,1,Waiting on part from supplier
Carrier rate review,Lena Quill,done,2026-12-10,4,Two carriers cheaper
Holiday delivery calendar,Lena Quill,in progress,2026-12-11,3,Late: waiting on store hours
New starter induction,Sam Ortolan,done,2026-12-07,2,Two starters
Fire drill report,Sam Ortolan,done,2026-12-11,2,Filed with site manager
Returns backlog,Joe Birch,in progress,2026-12-18,7,63 of 90 cleared
Label printer swap,Joe Birch,blocked,2026-12-09,1,IT ticket open
Weekly KPI sheet,Joe Birch,done,2026-12-11,1,Sent Friday
```

Your own sheet needs a status and a due date column.

## How do you set up the two agents?

You add a writer and a checker with **Add an agent**, give both the same folder, and send one brief from **Home**. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `weekly-report`. Put `team-week.csv` in it, and save the template below as `report-template.md`.
2. Open **Agents** and press **Add an agent**. **Name**: Report Writer. **Role: what this agent owns**: the weekly report for the operations team. **Goal: what done looks like, in one line**: `weekly-report.md` follows the template and uses only the sheet. **Folder**: `weekly-report`. Pick a **Provider** and **Model** you have signed in, then press **Add agent**.
3. Press **Add an agent** again. **Name**: Number Checker. **Role: what this agent owns**: checking every number in the weekly report against the sheet. **Goal: what done looks like, in one line**: `check.md` lists each number, its rows and pass or fail. **Folder**: `weekly-report`. Pick a **Provider** and **Model**, then press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Weekly report for the operations team, in the folder weekly-report.
Report Writer: read team-week.csv and fill the headings in
report-template.md into a new file, weekly-report.md. Use only what
the sheet says. Slipping means in progress and due on or before today.
Then Number Checker: read weekly-report.md against team-week.csv and
write check.md, with each number, the rows it comes from, and pass
or fail. Do not change team-week.csv. Ask me if a row is unclear.
```

Your orchestrator hands each part to the right agent. [Your First Hour With Munder Difflin 0.6.0](/blog/your-first-hour-with-munder-difflin/) shows these screens, and [How to Brief Your Orchestrator](/blog/how-to-talk-to-your-orchestrator/) covers writing briefs.

## What does the finished report look like?

It is three short files in the `weekly-report` folder: the template you copy once, the filled report, and the check. The [README](https://github.com/HarnessMD/munder-difflin) says "Agents, memory and tasks are plain files in a folder you choose"; the agents write their work as files too, and you open them like any document. Your own output will differ in wording; the numbers should not.

Sample output, `report-template.md` (copy this):

```markdown
# Weekly report: [team], week ending [date]
## Highlights
## Done ([n] tasks, [h] hours)
## Slipping
## Blocked
## Next week
## Numbers
| Status | Tasks | Hours |
| --- | --- | --- |
```

Sample output, `weekly-report.md`:

```markdown
# Weekly report: Larkspur Freight operations, week ending 11 Dec 2026

## Highlights
- Pallet stock count done: 412 pallets counted.
- Carrier rate review done: two carriers are cheaper.
- Forklift lease renewed; signed copy in the shared drive.

## Done (6 tasks, 18 hours)
- Renew forklift lease (Priya Fennel)
- Pallet stock count (Tom Marsh)
- Carrier rate review (Lena Quill)
- New starter induction (Sam Ortolan)
- Fire drill report (Sam Ortolan)
- Weekly KPI sheet (Joe Birch)

## Slipping
- Holiday delivery calendar (Lena Quill), due 11 Dec: waiting on store hours.

## Blocked
- Fix loading bay door (Tom Marsh), due 10 Dec: waiting on a part from the supplier.
- Label printer swap (Joe Birch), due 9 Dec: IT ticket open.

## Next week
- Q1 shift rota, due 15 Dec: two staff still to confirm.
- Returns backlog, due 18 Dec: 63 of 90 cleared.
- Holiday delivery calendar, once store hours arrive.

## Numbers
| Status      | Tasks | Hours |
| ----------- | ----- | ----- |
| Done        | 6     | 18    |
| In progress | 3     | 15    |
| Blocked     | 2     | 2     |
| Total       | 11    | 35    |
```

Sample output, `check.md`:

```markdown
# Check: weekly-report.md against team-week.csv
Done: 6 tasks, 18 hours. Rows 1, 3, 5, 7, 8, 11: 3+6+4+2+2+1 = 18. Pass
In progress: 3 tasks, 15 hours. Rows 2, 6, 9: 5+3+7 = 15. Pass
Blocked: 2 tasks, 2 hours. Rows 4, 10: 1+1 = 2. Pass
Slipping: row 6, in progress, due 2026-12-11. Pass
Total: 11 tasks, 35 hours. 11 rows; 18+15+2 = 35. Pass
"412 pallets": row 3 notes. Pass
"63 of 90 cleared": row 9 notes. Pass
All 11 rows appear in the report. Pass
Problems: 0
```

## What must a person check before sending it?

Read `check.md` first, then the report, because the agents only know what the sheet says.

* **Any Fail line.** Fix it before the report goes anywhere.
* **The dates.** Is `team-week.csv` this week's export?
* **Blocked and slipping reasons.** A sheet note may be stale by Friday.
* **Names and tone.** A person reviews it before it goes to a manager or a client.

An agent's question about a row waits in **Inbox**, under **Ask me**; type a short answer and press **Answer**.

## How do you run it again every Friday?

Put the brief on a weekly schedule in **Automations**, and drop the new export into the folder before it fires.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Friday weekly report. **When**: **Weekly**. It starts on weekdays at 09:00, so tap M, T, W and T off to leave F, and set 15:00.
3. **Sends to**: your orchestrator.
4. **Message**: the brief above.
5. Turn the switch on and press **Save**.

Each run lands in **Inbox**. Schedules saved on your computer run while the app is open; [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers missed runs and the Cloud Office.

## What else can the same setup do?

One agent writes, a second checks it against the source. It fits other work:

* [How to Automate Newsletter Drafts With Two AI Agents](/blog/automate-newsletter/): saved links become a draft issue.
* [AI for Social Media: Plan Two Weeks of Posts With Two Agents](/blog/ai-for-social-media/)
* [AI for Teachers: Turn a Unit Outline Into a Week of Lessons](/blog/ai-for-teachers/)
* [AI for HR: Turn a New Hire Sheet Into an Onboarding Plan](/blog/ai-for-hr/)

## Ready to fill your first report?

Copy the template, export this week's sheet, then [Download Munder Difflin](https://harnessmd.com/download?src=weekly-report-template&cta=end) and add the two agents.

## Sources

* [harnessmd.com](https://harnessmd.com/), the free plan line, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), what the app is, read 11 Dec 2026.
