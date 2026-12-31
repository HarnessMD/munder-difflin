---
title: "AI Agent Manager: Run Every Agent From One Office"
description: "An AI agent manager puts every agent's updates in one place. Set up two agents, brief one project, and read one daily status file instead of five apps."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai agent manager"
secondaryKeywords: ["manage multiple ai agents", "ai agents in one app", "multi agent manager", "run multiple ai agents"]
tags: ["Use Cases", "creators"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is an AI agent manager?"
    a: "One place where all your agents take work and report back, so you read one set of updates instead of checking each app. In Munder Difflin that place is the office: Home for briefs, Tasks for cards and Inbox for answers and questions."
  - q: "Can I manage agents on different engines in one app?"
    a: "Yes. In Munder Difflin each agent picks its own Provider. Claude Code, Codex, Antigravity, Grok, Qwen and Crush start on Free. Gemini CLI and the other engines start on Pro, Max or a Teams seat."
  - q: "How do I get a daily status from every agent?"
    a: "Set a Weekly schedule in Automations that sends to everyone and asks each agent to append one line to status.md. A schedule saved on your computer runs while the app is open; one saved in a Cloud Office runs with your computer off."
  - q: "Do I need two agents for this?"
    a: "No. One agent plus a temp works: the agent writes the files, and you ask your orchestrator to start a temp that checks them against the brief. A temp does one job, reports done and leaves."
---

An AI agent manager is one app where every agent you run takes work and reports back, so you read one place instead of five. This page shows a sample podcast launch brief as input, two agents set up in Munder Difflin, and the output: a task list in Tasks and a daily `status.md`. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-agent-manager&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. If it is not on your computer yet, the [install guide](/blog/how-to-install-and-use-munder-difflin/) covers the download and the engines.

Riley Brown's video [I Put All My AI Agents into One App... I'm Never Going Back](https://www.youtube.com/watch?v=cj1KIJu9-LI) (December 2026) builds a personal feed where agents from several apps post what needs attention. Their point: checking each agent app one by one was taking hours a day, so the updates should come to one place.

## What does an AI agent manager do?

It gives every agent one place to take work from and one place to report to. In Munder Difflin that place is your office. You brief your orchestrator in the box on **Home**, it splits the work into cards on **Tasks** with an owner on each, and questions for you wait in **Inbox**, under **Ask me**.

The agents do not have to share an engine. [harnessmd.com](https://harnessmd.com/) says: "Twelve engines work side by side in one office, so each agent can run on the model that suits its job." On Free, Claude Code, Codex, Antigravity, Grok, Qwen and Crush start; Gemini CLI and the rest start on Pro, Max or a Teams seat. Gemini CLI's own [README](https://github.com/google-gemini/gemini-cli) now says it is "maintained for enterprise Gemini Code Assist workflows on Google Cloud" and points free Google accounts to Antigravity CLI. Our view: with a personal Google account, pick Antigravity.

## What is the sample input?

A short project brief, saved as `brief.md` in the folder both agents share. The podcast, studio and host are made up.

```text
Sample input: brief.md
Project: launch page for "Night Shift Garden", a weekly podcast
about growing food on a balcony. Fernhollow Audio. Host: Robin Vale.
Launch: Friday 18 Dec.
1. Page copy: headline, three lines on the show, an episode one
   blurb, a sign up line. Save as copy.md. Under 300 words.
2. Research 3 similar shows: name, format, episode length, what
   their page leads with. Save as research.md. Mark anything
   you could not confirm on the show's own page.
3. Launch checklist, one owner per line. Save as checklist.md.
Tone: plain and warm, no hype.
```

## How do you set up the agents?

Add two agents in one folder: a doer on Claude Code and a checker on Codex, both engines that start on Free. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `podcast-launch`, as the install guide advises, and put `brief.md` in it.
2. Open **Agents** and press **Add an agent**. Fill in:
   * **Name**: Wren
   * **Role: what this agent owns**: Writes the launch copy, research and checklist from `brief.md`
   * **Goal: what done looks like, in one line**: `copy.md`, `research.md` and `checklist.md` match `brief.md`
   * **Folder**: `podcast-launch`
   * **Provider**: Claude Code, with any **Model** it offers

   Press **Add agent**.
3. Press **Add an agent** again:
   * **Name**: Sable
   * **Role: what this agent owns**: Checks every file in the folder against `brief.md`
   * **Goal: what done looks like, in one line**: `review.md` lists each gap and the brief line it breaks
   * **Folder**: `podcast-launch`
   * **Provider**: Codex

   Press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief:

```text
Project in folder podcast-launch. Read brief.md first.
Wren writes copy.md, research.md and checklist.md.
Sable reads each file against brief.md and writes review.md.
Wren then fixes what review.md lists.
Put each job on its own card with an owner.
If the brief is unclear, ask me in Inbox.
```

[How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/) has more on briefs like this.

## What should the output look like?

A task list with one owner on every card, and a status file that grows by one line per agent per day. Your own output will differ.

```text
Sample output: Tasks
Card                          Owner   Waits on
Write copy.md                 Wren    nothing
Research 3 similar shows      Wren    nothing
Write checklist.md            Wren    nothing
Review files against brief    Sable   the three cards above
Fix gaps from review.md       Wren    Review files against brief
```

```text
Sample output: status.md
2026-12-14 Wren: copy.md, research.md, checklist.md drafted; 1 show marked unconfirmed. Nothing blocked.
2026-12-14 Sable: review.md lists 2 gaps: no sign up line, headline too loud. Nothing blocked.
2026-12-15 Wren: fixed both gaps in review.md. Nothing blocked.
2026-12-15 Sable: review.md clear. Blocked: a person approves copy.md.
```

**Tasks** shows who has each card and what it waits on. `status.md` is the one file you open each evening.

## How do you get one status line a day?

A **Weekly** schedule in **Automations** sends to every agent at the end of each workday and asks for one line.

1. Open **Automations**, press **New automation**, then **Schedule**.
2. **Label**: Daily status
3. **When**: **Weekly**. Keep Monday to Friday, where a new schedule starts, and set 17:30.
4. **Sends to**: **everyone**.
5. **Message**: "Append one line to podcast-launch/status.md: the date, your name, what you finished today, what is blocked. Never edit other lines."
6. Turn the schedule's switch on, since a new one starts off, and press **Save**.

Each active agent gets the request in its own thread in **Inbox**. A schedule saved on your computer runs while the app is open; one saved in a Cloud Office runs with your computer off. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers missed runs.

## What must a person check?

The facts in `research.md`, the promises in `copy.md`, and anything Sable passed. A clear `review.md` means no gap against the brief, not a correct page.

* Confirm each show in `research.md` on its own page. Cut anything unconfirmed.
* Read `copy.md` against the brief's tone line, the date and the host's name.
* Answer each question waiting in **Inbox**, under **Ask me**.

A person approves the page before it goes live or to a client.

## How do you run it again for the next project?

Keep Wren, Sable and the schedule, and send a new brief from **Home**. Put the next `brief.md` in a new folder and edit the schedule's **Message** to name it. For a single job, ask your orchestrator to start a temp: it does one job, reports done and leaves. [Your First Hour With Munder Difflin 0.6.0](/blog/your-first-hour-with-munder-difflin/) covers temps, schedules and Inbox.

## Where do you start?

Add one doer and one checker, and give your orchestrator a real project.

[Download Munder Difflin](https://harnessmd.com/download?src=ai-agent-manager&cta=end)

## Sources

* [harnessmd.com](https://harnessmd.com/), the engines section, read 11 Dec 2026.
* [Gemini CLI README](https://github.com/google-gemini/gemini-cli), read 11 Dec 2026.
