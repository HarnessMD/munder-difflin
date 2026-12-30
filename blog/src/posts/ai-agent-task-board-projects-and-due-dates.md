---
title: "AI Agent Task Board: Add Projects and Due Dates in Munder Difflin"
seoTitle: "AI Agent Task Board: Projects and Due Dates"
description: "Put projects and due dates on your AI agent task board in Munder Difflin 0.6.4: make a project, date a card, and see what is done, left, blocked and late."
date: 2026-12-21
checked: 2026-12-21
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "ai agent task board"
secondaryKeywords: ["munder difflin projects", "ai agent due dates", "ai agent project view", "kanban board for ai agents", "track ai agent tasks by project"]
tags: ["Guides", "Tasks", "Release"]
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Projects are yours to make"
    text: "You make, rename, close and reopen projects. Agents never make one; when an agent names a project that is not there, one click on Create it makes it."
    source: "0.6.4 release notes"
  - title: "Late means past its day"
    text: "A card past its due day is late. A due date in words, such as next Friday, shows as written and is never late."
    source: "0.6.4 release notes"
  - title: "One view per project"
    text: "The Projects view shows each project's progress, its cards left, blocked and late, and the next day one is due."
    source: "0.6.4 release notes"
faq:
  - q: "How do I add a project to the Munder Difflin task board?"
    a: "Open Tasks, switch to the Projects view and choose New project. You make, rename, close and reopen projects there. A closed project keeps its cards."
  - q: "How do I give a card a due date?"
    a: "Open the card. Its sheet has a Due date field and a Project field. A card past its day is late, and the Late filter shows only those."
  - q: "Can an agent create a project?"
    a: "No. Only you make projects. When an agent names a project on a card that does not exist yet, the card's sheet says so and one click on Create it makes it."
  - q: "What happens to a due date like next Friday?"
    a: "A due date the app cannot read as a day shows as written and is never late. Set a real day if you want the card to count as late."
  - q: "Do Cloud Office cards use the same projects?"
    a: "No. Each Cloud Office has its own projects."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p><strong>In Munder Difflin 0.6.4, open Tasks, switch to Projects and choose New project.</strong> Then open any card and set its <strong>Project</strong> and <strong>Due date</strong>. The <strong>Late</strong> filter shows cards past their day, and the Projects view shows what is done, left, blocked and late in each project.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. From 0.6.4 its AI agent task board has projects and due dates, so you can see what is late without asking.

This page follows the 0.6.4 release notes, checked on 21 Dec 2026. It is one of the tutorials for [Munder Difflin 0.6.4](/blog/munder-difflin-0-6-4/). The two app screenshots below come from a 0.6.4 build with a made up test office.

## How do I make a project?

Open **Tasks**, switch to the **Projects** view and choose **New project**. You make, rename, close and reopen projects there, and a closed project keeps its cards.

<figure class="mg" data-scene="sort"><img src="/blog/assets/media/ai-agent-task-board-projects-and-due-dates/sort.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Group cards into projects. Seven loose paper cards lie in a pile. Six slide one by one into two folders, a blue one marked Launch and a lilac one marked Hiring. The seventh stays outside over a small label reading No project. A tap plays it again."><figcaption>Loose cards find a project. A card can also stay without one.</figcaption></figure>

Only you make projects. That is on purpose: a board where every agent invents its own project names stops meaning anything.

## How do I put a card in a project and give it a due date?

Open the card. Its sheet has a **Project** field and a **Due date** field.

1. Open **Tasks** and click a card.
2. Under **Due date**, pick the day.
3. Under **Project**, pick one of your projects, or leave it at No project.
4. Close the sheet. The card now shows in that project.

Agents can put a project and a due date on the cards they write too. Other fields an agent adds to a card are kept and shown under **Other fields** in its sheet.

## What if an agent names a project that does not exist?

The card's sheet tells you, and one click on **Create it** makes the project. Agents never make projects themselves.

<figure class="fig"><img src="/blog/assets/media/ai-agent-task-board-projects-and-due-dates/sheet-missing.png" width="1280" height="800" loading="lazy" decoding="async" alt="Screenshot of a Munder Difflin 0.6.4 card sheet for a card titled names a project that is not there. Under Due date it reads No due date. Under Project it reads No project, then the line This card names the project Ghost, which does not exist, and a Create it button."><figcaption>Before: the card names a project called Ghost that is not on the list.</figcaption></figure>

<figure class="fig"><img src="/blog/assets/media/ai-agent-task-board-projects-and-due-dates/sheet-created.png" width="1280" height="800" loading="lazy" decoding="async" alt="Screenshot of the same Munder Difflin 0.6.4 card sheet after Create it. The Project field now reads Ghost and the note about a missing project is gone."><figcaption>After one click on Create it: the project exists and the card is in it.</figcaption></figure>

## What counts as late?

A card past its due day is late. A card that is done is not late, whatever its day was.

<figure class="mg" data-scene="late"><img src="/blog/assets/media/ai-agent-task-board-projects-and-due-dates/late.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line Past its day means late. A row of seven calendar leaves, and a yellow marker for today that slides along them. Three cards sit under their due days. When today passes the first card it gets a yellow tag reading late. A done card with a mint check gets no tag, and a card reading next Friday gets none either. A tap moves today forward a day."><figcaption>Tap to move today forward a day. Only an open card past a real day turns late.</figcaption></figure>

Two rules save confusion:

* **A date in words is never late.** A due date the app cannot read as a day, such as next Friday, shows as written and is never late. Set a real day if the deadline matters.
* **The Late filter.** On the Tasks screen, **Late** shows only the cards past their day. The project button in the same row shows one project at a time.

## Which view lists every card's project and due date?

The **List** view. Each card's row there has a Project column and a Due column, so you can read both down the page. The Tasks screen has four views: **Board**, **List**, **Cards** and **Projects**. A late card's due day carries a small warning mark. Cards you already had stay as they were until you change them.

If you build [your own office theme](/blog/munder-difflin-themes/) in code, it now gets the board and the projects too.

## What does the Projects view show?

One row for each project, with its progress and its cards left, blocked and late, and the next day one is due.

<figure class="mg" data-scene="tally"><img src="/blog/assets/media/ai-agent-task-board-projects-and-due-dates/tally.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation on white under the line What each project tells you. Four jars in a row labelled Done, Left, Blocked and Late fill with small paper cards for a project called Launch, and a calendar leaf beside them reads Next due. A second set of counts then replaces the first for a project called Hiring. A tap switches project."><figcaption>Four counts and one date for every project. Tap to switch project.</figcaption></figure>

Left counts the cards still to do, in progress and blocked. Cards with no project get a row of their own, so nothing hides.

This is the question the view answers: which project is in trouble? A project with late or blocked cards shows it in its row, before anyone has to write a status report. The [Command Center guide](/blog/command-center-guide/) covers the rest of the board.

## When do projects and due dates not help?

They do not help if nobody sets them. A card with no project and no day behaves exactly as before.

Three more limits:

* **A Cloud Office has its own projects.** A project on this computer is not the same project in a [Cloud Office](/blog/munder-difflin-cloud-office/).
* **Dates in words do not count.** They show as written and never turn late.
* **Agents cannot tidy the project list.** Making, renaming and closing projects stays with you. Your [orchestrator](/blog/munder-difflin-orchestrator/) can still put cards into the projects you made.

New to the app? [How to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) gets you to your first card. Give that one a due date. It is the only way to find out whether your agents are faster than you were.

<link rel="stylesheet" href="/blog/assets/media/ai-agent-task-board-projects-and-due-dates/motion.css"><script defer src="/blog/assets/media/ai-agent-task-board-projects-and-due-dates/motion.js"></script>
