---
title: "Munder Difflin Automations: Run Your Agents on a Schedule"
seoTitle: "Munder Difflin Automations: Agents on a Schedule"
description: "Munder Difflin automations send work to your agents on a schedule, on Pro. Set one up, pick who gets it, and see where each run lands."
date: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin automations"
secondaryKeywords: ["munder difflin schedules", "schedule ai agents weekly", "recurring agent tasks", "ai agent morning brief", "munder difflin pro automations"]
tags: ["Guides", "Automations", "Schedules", "Pro"]
feature: schedules
takeaways:
  - title: "Interval or weekly"
    text: "A schedule runs every 15 minutes up to every 24 hours, or on the days and time you pick."
    source: "In the app"
  - title: "You pick who gets it"
    text: "Each run goes to your orchestrator, one agent, everyone, or a new temp."
    source: "In the app"
  - title: "Where it runs matters"
    text: "A schedule on your computer runs while the app is open. One saved in a Cloud Office runs with your computer off."
    source: "In the app"
faq:
  - q: "Do Munder Difflin automations run when my computer is off?"
    a: "Not the ones saved on your computer: they run while the app is open. When it is back, an interval schedule that came due runs once, and a weekly time missed by up to 6 hours runs once. Schedules saved in a Cloud Office run with your computer off."
  - q: "Which plan includes automations?"
    a: "Pro, and so Max and every Teams seat, which include Pro. On Free you can use them while the month's allowance of work tokens lasts."
  - q: "Can a schedule run once a month?"
    a: "Not in 0.6.0. When offers Interval, from every 15 minutes to every 24 hours, and Weekly, on the days and time you pick."
  - q: "Where do I see what a scheduled run did?"
    a: "In Inbox, on the thread of the agent it went to, which shows the request and what the agent wrote back. A run sent to a temp is on the Temps screen."
  - q: "Can my agents make schedules?"
    a: "Yes. Your orchestrator and your agents can add schedules. Theirs show in Automations marked \"made by\" that agent, and never run more often than every 15 minutes."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Munder Difflin automations send a message to an agent on a clock: every 15 minutes to every 24 hours, or on the days and time you pick. They come with Pro, and a schedule saved in a Cloud Office keeps running with your computer off.</p></div>

Munder Difflin automations send work to your agents on a clock. You write the ask once, pick who gets it and when, and the app sends it on every run: every 15 minutes up to every 24 hours, or on the days and time you choose. Automations come with Pro.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The free plan lets you use Pro features up to a monthly allowance of work tokens. The steps below match [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/). Calls from other apps have their own guide: [webhooks](/blog/munder-difflin-webhooks/). New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

## What do automations bring?

Automations bring four things.

<figure class="fig"><img src="/blog/assets/media/munder-difflin-automations/hero.png" width="1600" height="900" loading="lazy" decoding="async" alt="Pixel drawing of an office at 09:00 with an Automations card listing three schedules, weekdays at 09:00 Morning brief, Mon at 08:30 Pipeline review and Fri at 16:00 Send the invoices, each switched on and each sent to one agent."><figcaption>Three schedules, each switched on and sent to one agent.</figcaption></figure>

1. **Work on a clock.** A schedule runs on an **Interval**, from every 15 minutes to every 24 hours, or **Weekly**, on the days and time you pick. A weekly time you set keeps the time zone you set it in.
2. **You pick who gets it.** Each run goes to your [orchestrator](/blog/munder-difflin-orchestrator/), to one agent, to everyone, or to a new temp made for that run.
3. **Live the moment you save.** Pressing **Save** arms the schedule at once, with no restart.
4. **Agents can schedule too.** Your orchestrator and your agents can add schedules. Theirs show in the same list, marked "made by" the agent, and never run more often than every 15 minutes.

## How do you set up a schedule?

You set it up in **Automations**, and nothing is saved until you press **Save** at the bottom of the screen.

1. Open **Automations** in the sidebar.
2. Press **New automation**, then **Schedule**. A new row appears marked **Not saved**, and its editor opens on the right.
3. Fill **Label**, for example "Morning brief".
4. Under **When**, pick **Interval** and choose **15m**, **30m**, **1h**, **2h**, **6h**, **12h** or **24h**. Or pick **Weekly**, tap the day letters (S M T W T F S) and set a time. A new schedule starts on weekdays at 09:00.
5. Under **Sends to**, keep your orchestrator, listed by its name, or pick **everyone**, one agent, **A temp**, or **A temp, clone of** an agent.
6. In **Message**, write what the agent should do on each run. The switch **Compact full terminals when this fires** is optional.
7. Turn the schedule's switch to **on**, at the top of the editor or on its row. A new schedule starts switched off.
8. Press **Save**. The app says "Automations saved." To drop your edits instead, press **Discard**.

The row then reads, for example, "weekdays at 09:00" and who it goes to. An **Interval** schedule that has never run makes its first run as soon as it is saved on, then repeats.

Our view: write the **Message** as you would brief a new colleague: what to read, what to produce, and where to put it.

## Where do the results go?

Results land in **Inbox**, on the thread of the agent the run went to, or on the **Temps** screen for a temp. Each run arrives as a request, with the **Label** as its subject.

* **An agent or the orchestrator.** Open **Inbox** and pick it: the orchestrator sits under **For you**, other agents under **Your team**. Its thread shows the request and what the agent wrote back. For an agent, the same thread is the **Inbox** tab on its own screen.
* **everyone.** Each active agent gets the request in its own thread.
* **A temp.** Each run is a new temp's job. Open its row on the **Temps** screen to read the job and the temp's final answer.
* **The schedule itself.** Its row in **Automations** says when it last ran, or "never fired", and the editor shows **Last fired**.

## What can different roles set up?

Any role can put [a standing ask](/blog/ai-automation-ideas/) on a schedule and send it to the agent that should do it.

**A founder** wants a morning brief before the first call. A schedule labelled Morning brief runs **Weekly** on weekdays at 09:00 and sends to the orchestrator: "List what the office finished yesterday and what is blocked." The brief waits in the orchestrator's thread in **Inbox**.

**A consultant** wants a pipeline review before the week starts. A **Weekly** schedule labelled Pipeline review, "Mon at 08:30", sends to one agent: "Go through the proposals folder and list each deal, its stage and its next step." The review is in that agent's thread before the first call. A second one, Send the invoices, runs "Fri at 16:00" and asks the same agent to prepare the week's invoices for them to send.

**A developer** wants a look at the repository each morning. An agent that works in that repository gets a weekday 08:00 schedule: "List what changed on main since yesterday and anything that looks risky." The list lands in that agent's thread.

**A product manager** wants a Friday round up. A **Weekly** schedule on Friday at 16:00 sends to **everyone**: "In three lines, say what you finished this week and what is next." Each agent answers in its own thread, and the product manager reads them in **Inbox**.

**A solopreneur** wants social posts drafted each week without a lasting agent. A Monday schedule sends to **A temp**: "Draft three posts from last week's notes and save them in the drafts folder." A new temp does the job, and its answer is on the **Temps** screen.

## What needs your computer on, and which plan do you need?

A schedule saved on your computer needs it on with the app open, and automations come with Pro, so with Max and every [Teams](/blog/munder-difflin-teams/) seat, which include Pro. On Free you can use them while the month's allowance lasts.

* When the computer is back, an interval schedule that came due runs once, not once per missed run. A weekly time missed by up to 6 hours runs once; an older one is skipped.
* After the computer sleeps, the app arms its schedules again on wake, with the same rule.
* In **Settings**, **General**, the setting **Keep Mac awake while agents run** (on Windows and Linux, **Keep this computer awake while agents run**) "Blocks display sleep so schedules and terminals keep firing on time."
* With a [Cloud Office](/blog/munder-difflin-cloud-office/) (Max, or the Teams add on), **New automation** also offers **Schedule in your Cloud Office**. That schedule "Runs in your Cloud Office, with or without this app open", and sends only to that office's agents.

Plans are on the [pricing page](https://munderdiffl.in/pricing.html). For an older, hands on way to keep Claude Code working overnight, see [Claude Code automation](/blog/claude-code-automation-while-you-sleep/).
