---
title: "Your First Hour With Munder Difflin 0.6.0: Onboarding From First Sign In to a Working Office"
seoTitle: "Munder Difflin Onboarding: Your First Hour With 0.6.0"
description: "Your first hour with Munder Difflin 0.6.0: sign in, brief your orchestrator on Home, hire a team, set up automations, tour Pro, then the Cloud Office."
date: 2026-07-03
updated: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Non-technical
pinned: true
pinOrder: 2
primaryKeyword: "munder difflin onboarding"
secondaryKeywords: ["getting started with munder difflin", "munder difflin tutorial", "munder difflin 0.6.0", "munder difflin pro", "munder difflin messages", "munder difflin temps", "munder difflin automations", "munder difflin webhooks", "munder difflin cloud office", "munder difflin teams"]
tags: ["Guides", "Onboarding", "Getting Started", "Multi-Agent"]
feature: team
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Everyone starts in Pro"
    text: "Every install opens in the Pro view, and Free covers Pro features up to a monthly allowance of work tokens."
    source: "In the app"
  - title: "One box runs the office"
    text: "Write a brief on Home, and your orchestrator hands the work to the right agent."
    source: "In the app"
  - title: "Webhooks keep one address"
    text: "On Pro a webhook gets a permanent address, and calls made while your computer is off wait up to 7 days."
    source: "In the app"
faq:
  - q: "How long does it take to get Munder Difflin running?"
    a: "Setup is a few short screens once you have an email address and one AI engine: sign in, name your workspace, pick a simulation, meet your orchestrator and answer the permission questions. The rest of the hour goes on a first job, a small team and the first work that starts without you."
  - q: "Do I need Pro for this first hour?"
    a: "No. Every install opens in the Pro view, and Free covers Pro features up to a monthly token allowance. The remote office from Claude, ChatGPT, Grok or Gemini and the cloud copy of memory need a Pro licence, and the Cloud Office needs Max or the Teams add on."
  - q: "Which engines run on the free plan?"
    a: "Claude Code, Codex, Antigravity, Grok, Qwen and Crush. On Free, an agent on another engine does not start yet, because the app cannot count its tokens. Pro and Max run every engine."
  - q: "What is a temp?"
    a: "A temp is a short lived agent started for one job. Your orchestrator or any lasting agent can start one, and a temp can answer inbound messages. It does the job, reports done and leaves, and a temp cannot start a temp."
  - q: "Does the office keep working when I close my laptop?"
    a: "The office on your computer stops when the app closes or the laptop sleeps. On Pro, webhook calls made meanwhile wait up to 7 days. A Cloud Office, on Max or the Teams add on, keeps its agents, schedules and webhooks running while your computer sleeps."
  - q: "Why did my agent's session clear itself?"
    a: "In 0.6.0 a clear comes from a context rule you switched on, such as Clear on a switch of work, which starts off, from a Codex conversation file over 100 MB, or from your orchestrator, as a last resort when an agent's context stays near full. The agent writes its handoff first. A Sleeping agent is different: it wakes into the same conversation."
startHere: true
startOrder: 2
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Sign in, name your workspace and meet your orchestrator, then send it one real job from Home. Hire a small team, put one job on a schedule, and learn the Pro view. A Cloud Office on Max keeps working while your laptop sleeps, and Teams joins your team's offices.</p></div>

Your first hour of Munder Difflin onboarding goes like this: sign in, give your orchestrator one real job, hire a small team, set up work that starts without you, then learn the Pro view, the Cloud Office and Teams. This guide follows the clock and matches [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/).

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The free plan lets you use Pro features up to a monthly allowance of work tokens. Not installed yet? The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers the download, the engines and every fix.

<figure class="mg" data-scene="hour"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/hour.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A bus route map on white: one road runs left to right, bends round a hairpin past a pond and comes back, with eight stops on it. Each stop has a minute mark and a name: Minute 0, sign in; Minute 10, a first job; Minute 20, a small team; Minute 35, work that starts without you; Minute 45, temps and tokens; Minute 50, the Pro view; Minute 55, the Cloud Office; Minute 58, accounts and teams. A small yellow bus drives from stop to stop, the road turns blue behind it, and each stop lights up yellow as the bus arrives. The bus leans through the hairpin and leaves two skid marks."><figcaption>The first hour as a route: sign in, a first job, a small team, work that starts without you, temps and tokens, the Pro view, the Cloud Office, then accounts and teams. Tap a stop to send the bus there.</figcaption></figure>

## Minute 0: what do you need, and how do you sign in?

You need the app, one AI engine and an email address. The app can install a missing engine for you later.

The first screen, **What we count**, says the app counts the tokens your agents use and anonymous app events, never your projects, your messages or your agents' work. Press **Continue**, then pick **On my own** at **How are you using Munder Difflin?**

1. Press **Open browser to sign in**; the browser does not open by itself. Sign in there and the screen moves on. If it does not, paste the code into **Code from the browser** and press **Use this code**.
2. **Name your workspace**: a name, which also names its folder (move it later in Settings), and **Technical** or **Non-technical**, which sets how much raw detail the app shows.
3. **Pick a simulation.** You can change it any time in Settings.
4. **Meet your orchestrator**: pick its engine and answer **What do you want to call it?**
5. **Allow what your agents need**. Each permission is optional.
6. At **Your office is ready**, press **Open the workspace**.

With a Pro key on your account, **Memory**, **AI tools** and **Webhooks** screens come before the last one, and **Pro setup** asks you to confirm this computer.

Every install opens in the Pro view: *Pro is the full office, and everyone starts here.* On Free, Profile shows how much of the month is left, and **Get PRO** under the logo opens the plans. Classic, the pixel office, is one click away on the switch in the title bar. The labels below are the Pro view's.

A walkthrough opens on the first start: **Start the tour** or **Skip everything**. Its cards **What do you work on?** and **Pick your first agents** build a prompt for your orchestrator. Press **Put it in the box**, read it, then press **Send**. **Replay the walkthrough** is under Help.

## Minute 10: how do you give your orchestrator a first job?

Write a brief in the box on Home and send it to your orchestrator. On Home every agent sits at its desk, with one box underneath to message any of them. [Your orchestrator](/blog/munder-difflin-orchestrator/) is the agent that runs the office; you named it during setup.

<figure class="fig"><img src="/art/posters/messages.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing of the Messages window beside a small office: an agent works on a task in the thread while you reply from the message box."><figcaption>Messages: questions, replies and files in one thread.</figcaption></figure>

Leave **To** on your orchestrator, and it hands the work to the right agent. Pick another agent under **To**, and the message goes straight to that agent; your orchestrator is not told.

Brief it like a capable new hire: the outcome, the folder, and what done looks like. A vague brief gets a vague job. Compare:

* Weak: *"clean up my project"*
* Better: *"In the folder notes, read last week's meeting notes. Write one page of the decisions and the open questions, with who owns each one. Do not change the notes."*

Your orchestrator turns the brief into cards on **Tasks**, hands them to agents, or starts a temp. Open an agent from the sidebar: **Terminal** shows it working live, and **IDE** opens an editor on its work.

<figure class="mg" data-scene="brief"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/brief.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two notepads on white above a long toaster marked your orchestrator. The pad tagged Weak reads clean up my project; the pad tagged Better reads the outcome, the folder, what done looks like. A slip drops from the weak pad into the first slot, the toaster works, and one grey card with a question mark pops up, wobbles and keeps smoking a little. A slip drops from the better pad into the second slot, and three task cards pop up, hop apart and each one gets a tick in its box."><figcaption>A brief with the outcome, the folder and what done looks like turns into clear tasks. A vague one turns into a question. Tap a note to drop it again.</figcaption></figure>

### Where do you answer an agent in 0.6.0?

In its thread, which 0.6.0 improved on every plan. The thread is the agent's **Inbox** tab and its row in **Inbox**; on your orchestrator's screen the tab is **Messages**.

* **Questions in the box.** When an engine such as Claude Code or Codex asks something, a badge such as **1 question** or **Permission** appears in the message box. Pick your answer and press **Submit**.
* **Replies that quote.** Each answer quotes the question it answers.
* **Model and usage.** Change the model from the **Model** menu in the message box. Type **/** for the command menu; **Usage** is in it.
* **The queue.** A message for a busy agent waits in its queue. **Edit** it before it sends, **Steer** it in now, or **Send now**.
* **Pages, photos and videos** arrive as cards: **Show here**, or open them in your browser, photo viewer or video player.

A question about a task waits in **Inbox**, under **Ask me**, covered at minute 50.

## Minute 20: how do you hire a small team?

Let your orchestrator add the agents, or press **Add an agent** yourself. The walkthrough's **Pick your first agents** has your orchestrator add up to three, and you can ask it for more at any time. It adds lasting agents while **Can add lasting agents on its own** is on, in its **Configuration** tab. That switch is on unless you turn it off, and each agent it adds is listed in your Inbox.

By hand, open **Agents** and press **Add an agent**. Fill in **Name**, **Role: what this agent owns** and **Goal: what done looks like, in one line**, choose a **Folder**, **Provider** and **Model**, and press **Add agent**.

Each agent can run on a different engine. Our view: put your best model on the hard work and a cheaper one on the chores. One split for day one:

* a builder on **Claude Code**, doing the main work: a report, a page or a feature
* a reviewer on **Codex**, reading every change the builder makes
* a helper on a third engine such as Antigravity, for docs and tidying

On Free, Claude Code, Codex, Antigravity, Grok, Qwen and Crush run. An agent on another engine does not start yet, because the app cannot count its tokens; Pro and Max run every engine.

Sign each engine in before you hire on it. An agent that still needs one shows **Sign in needed**: sign in in its Terminal tab, then press **Setup complete, start agent**. To cap one agent, set its **Token limit** under **Budget** in **Show details** on its screen.

<figure class="mg" data-scene="team"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/team.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three dotted outlines of office chairs stand in a row on white under a yellow button reading Add an agent, with the roles builder, reviewer and helper below them. A pointer presses the button three times; each press rolls in a chair, and an engine tag appears under it: on Claude Code, on Codex, on Antigravity. The third chair arrives still spinning. A sheet of paper leaves the builder's chair, crosses to the reviewer's chair, is read line by line, gets a tick and comes back. Then the helper's heap of papers squares itself into a neat stack."><figcaption>A first team of three: a builder on Claude Code, a reviewer on Codex that reads every change, and a helper on Antigravity for docs and tidying. Tap the builder to send another change for review.</figcaption></figure>

## Minute 35: how do you set up work that starts without you?

With a schedule, a webhook or Slack. Schedules live in **Automations**; webhooks and Slack live in **Integrations**. Automations and webhooks come with Pro, and Free covers them while the month's allowance lasts.

<figure class="fig"><img src="/art/posters/phoneline.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing at dusk: you rest on the sofa while, in your office, an agent at a webhook desk takes calls from apps and sends agents to work."><figcaption>Webhooks: GitHub, Linear, Telegram or your own code can start work.</figcaption></figure>

**A schedule** sends a message to an agent on a clock:

1. Open **Automations**, press **New automation**, then **Schedule**.
2. Fill in **Label**, then **When**: an **Interval**, from every 15 minutes to every 24 hours, or **Weekly**.
3. Under **Sends to**, keep your orchestrator, or pick one agent, **everyone** or **A temp**.
4. Write the **Message** the agent gets on every run.
5. Turn the schedule's switch on, since a new one starts off, and press **Save**.

A good first one: every weekday morning, ask an agent to check something and write you three lines. Each run lands in **Inbox**. [Automations](/blog/munder-difflin-automations/) has the rest.

<figure class="mg" data-scene="schedule"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/schedule.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A card on white titled Automations with a yellow New automation button; on the right, a horizon with an empty sky and an office chair. A pointer presses New automation, picks Schedule over Webhook endpoint, and four fields fill in: Label, morning check; When, Weekly rather than Interval; Sends to, an agent; Message, check something and write you three lines. The pointer leaves. A sun climbs over the horizon, the card fires by itself, and a paper slip flies to the chair and gets a tick. The pointer peeks back in to check, then leaves again."><figcaption>A schedule has four parts: a Label, When (an Interval or Weekly), Sends to, and the Message the agent gets every time it fires. Tap the card to fire it again.</figcaption></figure>

**A webhook** lets another app start work with one web call. Open **Integrations**, press **Add a webhook**, pick its type, choose **Which agent it goes to**, press **Add webhook**, then **Save**. On Pro it gets a permanent address that restarts never change, and calls made while your computer is off wait up to 7 days. On Free it uses a tunnel address that changes at least every 12 hours. [Webhooks](/blog/munder-difflin-webhooks/) covers GitHub, Zapier and a test call.

**Slack** lets people send work from Slack and get the answer in the same thread. Open **Integrations**, then **Slack** (in Classic, **Settings**, **Integrations**). Under **Setup: tokens and channel**, press **Copy manifest** and create the Slack app from it, then paste the tokens and the channel. Switch on **Slack line** and pick the agent under **Who answers**. The [Slack guide](/blog/connect-slack-to-munder-difflin/) covers the Slack side.

<figure class="mg" data-scene="slack"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/slack.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a card headed Integrations, then Slack app, with a Slack line switch, a box for Every channel the bot is in and an empty seat under Who answers; below it, three chat cards labelled a channel, another channel and a direct message. A pointer switches Slack line on and ticks the box, and an office chair rolls into the seat under Who answers. A string runs from each card to the chair. Each card posts a message, a note travels down its string to the chair, and a reply comes back and lands under that message as a thread."><figcaption>Under Integrations, then Slack app, switch on Slack line and choose the agent under Who answers. One bot hears every channel it is in, a direct message to it is always answered, and the reply comes back in the same thread. Tap a card to send a message.</figcaption></figure>

## Minute 45: what are temps, and how do you keep token use down?

A temp is an agent for one job. It gets an objective, does the work, reports done and leaves. Ask your orchestrator: *"Start a temp to rename every file in this folder to lower case."*

* **Any lasting agent can start a temp**, not only the orchestrator. A temp cannot start a temp.
* **A temp can answer inbound messages.** Wherever you pick who answers, the list offers **A temp** and **A temp, clone of** one of your agents.
* **You set the limits** on the orchestrator's **Budget & breaker** tab: **Temps per agent**, from 0 to 4, and **Max temps at once**. **Temps**, in the sidebar, lists them.

<figure class="mg" data-scene="temp"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/temp.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three office chairs stand on white over the words your lasting agents, beside the dotted outline of a folding chair. A message card reading one job waits at the top left, then flies across while a yellow folding chair slides in folded, half opens, snaps shut, then opens properly and gets a tag reading A temp. The message lands on its seat, a done card pops up and flies to the first office chair, and the folding chair folds flat and slides away. The three office chairs never move."><figcaption>A temp answers one message or does one job, reports done and leaves; your lasting agents keep their seats. Tap the message to send another.</figcaption></figure>

Tokens are the other limit. A full context is slow and uses up your plan's limits faster. Three rules under **Automations**, **Context** keep sessions small:

* **Compact when context fills** is on from the start. It summarises a long session and carries the summary forward.
* **Clear on a switch of work** starts off. Switched on, when an agent is woken for other work than it is on and its session is old enough, it writes its handoff to `handoff.md`, its context is cleared, and then it gets the new work.
* **Clear when context fills** starts off too. Switched on, it discards a full context; nothing is summarised.

Our view: leave compacting on, and try the switch rule once your agents move between unrelated jobs.

<figure class="mg" data-scene="tokens"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/tokens.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a tall glass on a coaster stands beside a card titled Context under Automations, with two rules: Compact when context fills, switched on, and Clear on a switch of work, switched off. A pill below the card reads Leave compacting on. Paper slips drop into the glass until the pile nears a dashed line. The first rule lights up, a press with a yellow knob swings over and pushes down, and the slips squash into one slip labelled summary. A few more slips land on top. Then the second rule switches on: the glass turns upside down and is shaken, the slips fall out, the summary clings on until a second shake, and the glass turns back. A yellow note labelled with the handoff file's name drops into the empty glass."><figcaption>Compact when context fills starts on and summarises a long session. Clear on a switch of work starts off; switched on, it clears the session and leaves a handoff file to carry the thread. Tap the glass to fill it again.</figcaption></figure>

Sleep saves resources too. Agents other than your orchestrator and temps sleep after 20 idle minutes; change that in **Settings**, **General**. A resting agent shows **Sleeping**. Send it a message or press **Wake**, and it carries on the same conversation.

## Minute 50: what does the Pro view add?

One window with a sidebar, and a screen for each part of the office: **Home**, **Tasks**, **Inbox**, **Automations**, **Memory**, **Capabilities**, **Integrations** and **Stapler**. Under **Main Office**, **Agents** and **Temps** list who works here. The switch in the title bar moves between **Classic** and **PRO**.

<figure class="mg" data-scene="sidebar"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/sidebar.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. An app window on white with a switch in the title bar reading Classic and PRO, with PRO selected, and a sidebar of eight rows: Home, Tasks, Inbox, Automations, Memory, Capabilities, Integrations and Stapler. A yellow highlight walks down the rows, and as each one lights, its one line note writes itself into the pane beside it: the theme button opens Simulation; every card in the office; one conversation per agent; Scheduled, Context and Webhooks; Search or ask the whole office; what your agents can reach; connected apps, chat apps, webhooks and keys; a small window that floats above every app. When the highlight reaches Stapler, that row lifts off the sidebar and floats above it with a small shadow under it."><figcaption>The Pro view is one window with a sidebar of eight rows, one for each part of the office. Tap a row to see what it is for.</figcaption></figure>

{% img "pro-sidebar-060", "The Pro sidebar in Munder Difflin 0.6.0, with sample data: Home, Tasks, Inbox, Automations, Memory, Capabilities, Integrations and Stapler, then the Main Office and its agents. Pam's row reads Asked you: its question waits on you." %}

On Home, the theme button opens **Simulation**, the looks your floor can take. *Simulations do not consume tokens.* **Create your own** makes a new one.

**Tasks** is every card in the office, as a **Board**, a **List** or **Cards**. Start the day on the **Asks me** filter.

**Inbox** starts with **For you**: **Ask me**, then your orchestrator. **Your team** has one conversation per agent, **Everyone** holds **All routed messages**, and **Outside** has **Slack** and **Webhooks**. When an agent asks you something, the question waits in **Ask me**, and its row in the sidebar reads **Asked you**. Type a short answer and press **Answer**; it goes to the agent and unblocks the task.

{% img "ask-me-060", "Ask me at the top of the Inbox, under For you, in Munder Difflin 0.6.0 with sample data: one question waits with an answer box, Answer and Dismiss." %}

<figure class="mg" data-scene="askme"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/askme.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a large card with an Ask me chip and the word Inbox shows a question as grey lines with a lilac question mark, an answer field with the hint Your answer. Short is fine, and an Answer button. Beside it, three smaller question cards wait in a column under the heading Questions waiting on a person. A short answer types itself into the field and Answer is pressed; the question mark turns into a mint tick. The card slides away, the next question card grows into its place, and the queue shuffles up; the last card arrives a little too fast and bumps the one ahead. The new question gets its short answer and its tick too."><figcaption>Ask me collects the questions waiting on a person. Type a short answer and press Answer; answering unblocks the task, and the card moves on. Tap the card to ask again.</figcaption></figure>

**Automations** lists your schedules, context rules and webhooks, filtered by **Scheduled**, **Context** and **Webhooks**; each one's editor shows when it **Last fired**.

**Memory** is what your agents remember. Its box, *Search or ask the whole office*, searches what every agent wrote down, so search before you brief. **Privacy and sync** holds the Pro cloud copy; [Office Memory](/blog/munder-difflin-office-memory/) explains it.

**Capabilities** is what your agents can reach: MCP servers, skills and tools. **Marketplace** reads the public [HarnessMD/awesome-agent-capabilities](https://github.com/HarnessMD/awesome-agent-capabilities) list, **Installed** is what this computer has, and **Agent templates** are ready made agents. Some entries read **Listed, not reviewed by us**.

**Integrations** holds connected apps, chat apps, webhooks, keys and **AI tools**; see [the integrations guide](/blog/munder-difflin-integrations/).

**The Stapler** is a small window that floats above every app. On the **Stapler** screen, turn on **Show the stapler** and pick an agent under **Send captures to**. Its ring offers **Screenshot**, **Record message**, **Record meeting** and **Make invisible**, plus **Computer use**, which cannot be turned on yet. When you see a bug in any app, staple it instead of describing it. More in [the Stapler guide](/blog/munder-difflin-stapler/).

<figure class="mg" data-scene="stapler"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/stapler.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a plain app window made of grey bars, with a setting above it reading Show the stapler and a chip reading an agent. The setting switches on and a round stapler button pops up and floats over the corner of the app window. A pointer clicks it and a ring of five actions opens around it: Computer use, greyed out and marked Coming soon, then Record message, Screenshot, Record meeting and Make invisible. Screenshot is picked, a crosshair drags a dashed box over part of the app, and the region lifts out as a capture. A note field reading your note slides in under it and a short line types itself in. The stapler's arm comes down and a staple joins the note to the capture, then the pair flies to the agent chip, which gets a tick. The ring opens again and stays."><figcaption>The Stapler floats above every app. Its ring offers Screenshot, Record message, Record meeting and Make invisible, plus Computer use, which cannot be turned on yet, and a capture goes to an agent with your note. Tap the stapler to open the ring.</figcaption></figure>

Your orchestrator's screen, the top card on **Agents**, has **Budget & breaker**: a **Spend cap (USD)** across every agent and temp, and a **Breaker** that watches every agent for loops, error storms and runaway spend. Our view: set a cap before you leave agents running overnight.

### How do you reach your office from Claude, ChatGPT, Grok or Gemini?

Add one MCP address as a custom connector in your AI app and sign in with your Munder Difflin account. This remote office needs a Pro licence, on trial or paid, your own or your team's; the free allowance does not cover it.

<figure class="fig"><img src="/art/posters/remote.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing of a house where your laptop keeps working at a desk, its notes rising to a cloud memory above the roof that an AI chat can reach."><figcaption>Your private cloud memory, open to your AI chat.</figcaption></figure>

Your AI can then search what your office knows: your computer answers while it is on, and your cloud copy answers once you turn it on under **Memory**, **Privacy and sync**. In **Integrations**, **AI tools**, **What AI tools may do** starts on **Search and read**; pick **Read and hand off work** to let it hand tasks to your agents. The [MCP guide](/blog/connect-munder-difflin-to-ai-with-mcp/) has the address and the steps for each app.

## Minute 55: how does the Cloud Office keep work going while you sleep?

A Cloud Office is a second office on our servers, with its own orchestrator and 2 vCPU, 4 GB memory and 100 GB disk. Its agents, schedules and webhooks keep working while your computer sleeps; the office on your computer stops when the app closes or the laptop sleeps. It comes with Max, and on Teams it is an add on for some or all seats. The [pricing page](https://munderdiffl.in/pricing.html) lists the plans.

To set one up, open the You menu at the foot of the sidebar and choose **See Cloud Office**; on Pro without Max, the sidebar offers **Rent a Cloud Office** instead. Pick its engine under **Choose what its orchestrator runs on** and press **Create my Cloud Office**. At **Your Cloud Office is ready.**, press **Next: sign in** and sign in to that engine with your own plan. The two offices write to each other by mail. The [Cloud Office guide](/blog/munder-difflin-cloud-office/) has every step.

<figure class="mg" data-scene="cloud"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/cloud.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white laptop on the left closes its lid and a small lilac moon rises over it. On the right a sky blue cloud holds a mint card reading Cloud Office, where three yellow dots keep blinking as its agents work. A yellow arrow reading Mail both ways runs between them. Tapping the cloud shows soft white tags: Its own orchestrator, 2 vCPU, 4 GB memory, 100 GB disk and On Max."><figcaption>Its agents work while your computer sleeps, and a Cloud Office is part of the Max plan. Tap the cloud to see what it holds.</figcaption></figure>

### How do you move an agent to the Cloud Office?

Use **Run in**, or drag it, then confirm in the sheet. Nothing moves until you do. With an agent called Writer:

1. Right click Writer under your **Main Office** and choose **Run in**, then **Cloud Office**. Or drag its row onto the **Cloud Office** section, which reads **Drop to run Writer in Cloud Office**.
2. The sheet, **Run Writer in the Cloud Office**, says: *Writer stops in your Main Office and starts in your Cloud Office. Its folder and files here are not touched.*
3. Read **Comes with Writer**: memory, skills and settings, copied now by the app, and work that is pushed. Then **Does not come**: the open conversation, keys, mail and tasks. Work that is not pushed stays here: *Push first to bring them.*
4. Keep **Stop Writer in your Main Office** ticked to move it. Untick it to run a second copy there and keep this one going.
5. Press **Move**, or **Copy and start** with the tick off. **Cancel** leaves Writer where it is.

The way back: drag Writer's Cloud Office row onto the **Main Office**, which reads **Drop to bring Writer back to the Main Office**. The sheet reads **Run Writer in the Main Office**, and Writer knows here what it learned there.

{% img "shot-move-060", "The real screens in Munder Difflin 0.6.0, from a sample office: the Cloud Office lit up under a dragged row, and the Run in sheet the drop opens. The sample agent there is Pam; the folder and the repository are made up." %}

<figure class="mg" data-scene="move"><img src="/blog/assets/media/your-first-hour-with-munder-difflin/move.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white sidebar shows two sections headed MAIN OFFICE and CLOUD OFFICE, with agent rows marked by lilac and sky dots. Under an ink pointer, the row reading Writer lifts out of the Main Office and its place fades. As it reaches the Cloud Office, the whole section turns soft yellow with a yellow outline and the line Drop to run Writer in Cloud Office. On the drop a white sheet slides in titled Run Writer in the Cloud Office, with a yellow tick reading Stop Writer in your Main Office, a group Comes with Writer listing Memory, skills and settings, a group Does not come listing The open conversation, Keys and Mail and tasks, and two buttons, Cancel and a yellow Move. Tapping the scene plays the way back: the Main Office lights up with Drop to bring Writer back to the Main Office, and the sheet title reads Run Writer in the Main Office."><figcaption>The drop opens the Run in sheet, and nothing moves until you press Move. Munder Difflin 0.6.0. Tap the scene to play the way back.</figcaption></figure>

## Minute 58: what about accounts and teams?

On Teams, every seat gets Pro, and your team's offices talk to each other. Teammates join with an invite code from the admin.

<figure class="fig"><img src="/art/posters/teams.webp" width="2200" height="1000" loading="lazy" decoding="async" alt="Pixel drawing of three laptops on a desk, each running its own office, passing messages to each other while their owners relax on a beach."><figcaption>Teams: agents pass work between offices.</figcaption></figure>

On a new install, pick **With my team** at **How are you using Munder Difflin?**, sign in, and type the code under **Invite code**. On an install already in use, choose **Switch to Teams** in the profile menu; with no code yet, **Generate invite code** opens a page in your browser. Your Pro plan keeps running until you cancel it on your account page.

The gear on the **Team** row opens **Team settings**. Under **What teammates can do**, **Talk with me** keeps messages both ways while a request for work waits in **Requests** for your yes; **Ask for work** lets their requests start work here without asking. **Who answers teammates** picks the agent that takes their messages. The [Teams guide](/blog/munder-difflin-teams/) has the rest.

## What trips people up in the first hour?

Seven things, all normal.

1. **The plans screen.** On Free it opens by itself only when the Pro view is closed to you, such as once the month's allowance is used. **Continue with the free version** carries on in Classic.
2. **The sign in browser does not open by itself.** Press the button. If the screen does not move on, paste the code.
3. **An engine is not installed.** The agent's screen says so and offers **Install**. Then sign in and start the agent.
4. **An agent on Free will not start.** Its engine is one the app cannot count tokens for yet; use Claude Code, Codex, Antigravity, Grok, Qwen or Crush.
5. **An agent reads Looping.** The circuit breaker steers an agent that repeats itself or spends fast. That is the app working, not a crash.
6. **An agent reads Sleeping.** Send it a message or press **Wake**; it keeps its conversation.
7. **Agents ask before each tool call.** That is **Auto mode** off. Switch it on in the orchestrator's **Budget & breaker** tab, and they ask only when blocked. It applies when an agent next starts.

## What should you do after the first hour?

Add one seat at a time. A reviewer first, then one scheduled job, then a scout. [Every agent on our own floor](/blog/ai-agent-use-cases-our-office/) has starter messages for four seats. [How the orchestrator routes work](/blog/how-the-god-orchestrator-works/) explains what your orchestrator does with your briefs, and [build your personal AGI](/blog/build-your-personal-agi-on-your-computer/) turns the office into something that briefs you each morning.

Each 0.6.0 feature has its own guide: [the orchestrator](/blog/munder-difflin-orchestrator/), [automations](/blog/munder-difflin-automations/), [webhooks](/blog/munder-difflin-webhooks/), [Office Memory](/blog/munder-difflin-office-memory/), [the Stapler](/blog/munder-difflin-stapler/), [integrations](/blog/munder-difflin-integrations/), [the Cloud Office](/blog/munder-difflin-cloud-office/) and [Teams](/blog/munder-difflin-teams/).

<link rel="stylesheet" href="/blog/assets/media/your-first-hour-with-munder-difflin/motion.css"><script defer src="/blog/assets/media/your-first-hour-with-munder-difflin/motion.js"></script>
