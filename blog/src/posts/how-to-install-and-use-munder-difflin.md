---
title: "How to Install Munder Difflin 0.6.0: A Beginner's Guide From Zero to a Working Office"
seoTitle: "How to Install Munder Difflin 0.6.0: Beginner's Guide"
description: "Install Munder Difflin 0.6.0 on macOS, Windows or Linux: which AI engine to pick, the sign in, first open, Messages, the Cloud Office and a fix for each failure"
date: 2026-06-05
updated: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Non-technical
pinned: true
pinOrder: 1
primaryKeyword: "how to install munder difflin"
secondaryKeywords: ["munder difflin download", "munder difflin setup", "install munder difflin windows", "install munder difflin mac", "what is an ai engine", "munder difflin free plan engines", "munder difflin beginner guide", "munder difflin not installed fix", "munder difflin cloud office"]
tags: ["Guides", "Getting Started", "Tutorial", "Non-Technical"]
feature: subscriptions
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Six steps to a working office"
    text: "On Free, setup has six steps: the sign in, your workspace, a simulation, your orchestrator, permissions and a last look."
    source: "In the app"
  - title: "Six engines start on Free"
    text: "Claude Code, Codex, Antigravity, Grok, Qwen and Crush start on Free. Pro, Max or a Teams seat unlocks every engine."
    source: "In the app"
  - title: "The Cloud Office comes with Max"
    text: "Its agents keep working while your computer sleeps, and Teams can add one to some or all seats."
    source: "Pricing page"
faq:
  - q: "Do I need to know how to code to install Munder Difflin?"
    a: "No. You type two or three commands, to install an AI engine and sign in to it, and you can copy and paste them. If you skip that, the app offers to install a missing engine when an agent starts. You still sign in to the engine yourself."
  - q: "Do I need an account?"
    a: "Yes. Setup asks you to sign in through your browser, on the free plan as well. The browser does not open by itself: press Open browser to sign in and sign in there. The screen usually moves on by itself; if it does not, paste the code the browser shows into the app."
  - q: "Which operating systems does Munder Difflin 0.6.0 run on?"
    a: "macOS on Apple silicon or Intel, 64 bit Windows and 64 bit Linux. The 0.6.0 installers are a universal .dmg for Macs, a setup .exe for Windows and an .AppImage for Linux, from the download page."
  - q: "Which AI engines work on the free plan?"
    a: "Claude Code, Codex, Antigravity, Grok, Qwen and Crush. Gemini CLI, OpenCode, Pi, Copilot, Kimi Code, Cursor and a custom command do not start on Free, because the app cannot count their tokens yet. Pro, Max or a Teams seat unlocks every engine."
  - q: "Can these agents really change files on my computer?"
    a: "Yes, and that is the point, so understand it before you start. An agent starts in its own folder and can read files, write files and run commands. It is not locked in there: it can reach anything your account can. Start with a new empty folder and watch what the agents do before you point one at anything you care about."
  - q: "Do my agents keep working when my computer is off?"
    a: "In a Cloud Office, yes. The office on your computer stops when the app closes or the laptop sleeps. A Cloud Office runs on our servers, with its own orchestrator, so its agents keep working day and night. It comes with Max, or as an add on for Teams seats."
startHere: true
startOrder: 1
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Download the app, install one AI engine and sign in to it. Open the app, sign in, name your workspace, pick a simulation and name your orchestrator. On <strong>Home</strong>, give it a first job in the message box.</p></div>

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. This guide installs Munder Difflin 0.6.0 for someone who has never used an AI agent, and has a fix for every way setup can fail.

What is new in this release is in [the 0.6.0 launch post](/blog/munder-difflin-0-6-0/).

## What is the short version?

Five steps. Each one links to its details below.

1. [Download the app](#how-do-you-download-and-install-munder-difflin) and install it.
2. [Pick one AI engine](#which-ai-engine-should-you-pick), by what you already pay for.
3. [Install it and sign in](#how-do-you-install-an-engine-and-sign-in), or let the app install it.
4. [Open the app](#what-happens-the-first-time-you-open-it): sign in, name your workspace, pick a simulation and name your orchestrator.
5. [Give your orchestrator a first job](#what-do-you-do-in-your-first-ten-minutes) on **Home**, and watch.

## What is Munder Difflin?

In plain words, it is a small office of AI workers on your computer, for research, writing, analysis, code and the rest of your knowledge work. One of them is your [orchestrator](/blog/munder-difflin-orchestrator/), the one you talk to. You give it a job, it splits the job into tasks, hands them to other agents and comes back to you only when something needs your decision. In the Munder Difflin simulation it starts as Michael, and setup lets you rename it.

It is not a chatbot. You brief your orchestrator, do something else, and come back to finished work.

<figure class="mg" data-scene="office"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/office.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. An office seen from the front on white. One wide desk with a screen stands at the front, marked your orchestrator. Behind it, on a step marked other agents, are four smaller desks, each with its own screen. A slip marked your job lands on the front screen, is torn into three smaller slips, and each flies to a different desk at the back, where a progress bar starts to fill. Two of those desks finish with a tick. The third stops part way and sends back a slip marked needs your decision, which lands on the front screen. The fourth desk gets no slip, and its screen runs a bouncing screensaver. A filing cabinet and a water cooler stand at the sides."><figcaption>What Munder Difflin does: you brief one orchestrator, it hands the pieces to other agents, and only the decisions come back to you. Tap the front desk to send another job.</figcaption></figure>

## What is an AI engine, and what can it touch on your computer?

An AI engine is the program each agent runs on, such as Claude Code, Codex or Antigravity, and it can touch anything your account can. A chatbot answers with text. An engine reads your files, writes new ones, runs commands and checks its own work, in a loop, until the job is done. The job does not have to be code: a report or a sorted folder works the same way.

Each engine is a command line tool from an AI company, signed in with your own plan, and each agent runs it in a terminal of its own. The engine does the thinking. Munder Difflin is the office around them: tasks, memory, schedules, messages, and when to come and ask you.

An engine runs with your own permissions: anything you can do from your account, it can do, from changing files to deleting them. That is why it is useful, and why you should be deliberate. Three things keep it sane:

1. **You choose the folder.** An agent starts in its own folder: one you give it, or one the app makes inside your workspace. It is not locked in there, so do not give your first one your whole home folder.
2. **You choose how much freedom they have.** **Settings**, then **Autonomy & Budgets**, sets whether agents act on their own (**autonomous**) or pause for approval (**ask-first**). A new install starts on autonomous, so check it before your first real job.
3. **You can watch.** Every agent has a live **Terminal** tab you can open and watch.

{% img "autonomy-060", "Settings, then Autonomy & Budgets in Munder Difflin 0.6.0, with sample data: how much agents do alone, who may add agents, and the circuit breaker." %}

<figure class="mg" data-scene="rooms"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/rooms.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. The floor plan of a house on white. Four pale rooms are each labelled as a folder: Documents, Photos, Projects and Downloads. Beside them is a hatched plot with a plus sign, labelled new empty folder. Its walls are drawn in and it becomes a fifth room, the only one drawn in colour. A small desk with a terminal on it drops into that room, a tag reading agent works here appears under it, and three new files appear beside it. The other rooms stay pale, and loose pages keep piling up in Downloads. Tapping a pale room colours it and moves a second desk in."><figcaption>For your first job, make a new empty folder and use that. The agent is not locked in there: it can reach anything your account can. Tap a room to give it another folder.</figcaption></figure>

## What do you need before you install?

Less than you would think. The app itself needs nothing else installed.

* **A computer.** A Mac with Apple silicon or Intel, or 64 bit Windows or Linux.
* **An email address.** Setup asks you to sign in, on the free plan as well.
* **One AI engine, signed in.** You can install it now with one command, or let the app install it later. Either way you sign in to the engine yourself, with your own subscription or key.

Good to have, and you can add them after setup: git, and two small tools called `uv` and MemPalace that let agents search their memory by meaning. **Settings**, then **Prerequisites**, checks for these and for every engine: press **Check now**, and each row reads **Found** or **Not found**.

{% img "prerequisites-060", "Settings, then Prerequisites in Munder Difflin 0.6.0, with sample data: each engine shows Found or Not found, and a missing one shows the command that installs it." %}

## How do you download and install Munder Difflin?

Get the file for your system from the [download page](https://harnessmd.com/download), which lists every installer straight from the release server. For 0.6.0, these are the files:

* **macOS, Apple silicon and Intel:** `Munder-Difflin-0.6.0-mac-universal.dmg`. It is one universal file. Open it and drag Munder Difflin into Applications. If it will not open, see [the fixes](#what-do-you-do-when-an-install-fails).
* **Windows x64:** `Munder-Difflin-0.6.0-win-x64-setup.exe`. Run it and follow its steps.
* **Linux x86_64:** `Munder-Difflin-0.6.0-linux-x86_64.AppImage`. Mark it as executable (`chmod +x` on the file), then run it.

Every plan uses the same app. Already on an older version? Install 0.6.0 over it; your agents, memory and settings stay.

<figure class="mg" data-scene="download"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/download.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A download page on white shows the address harnessmd.com/download and three buttons labelled macOS, Windows and Linux. A file hangs from a clip under each button: universal .dmg, setup .exe and .AppImage. Each button is pressed in turn and lets go of its file, which opens a parachute and floats down to a landing pad on the ground."><figcaption>The 0.6.0 downloads: a universal .dmg for macOS, a setup .exe for Windows and an .AppImage for Linux. Tap a button to drop its file again.</figcaption></figure>

## Which AI engine should you pick?

Pick the engine you already pay for. Munder Difflin does not include an AI: it drives one you install. [harnessmd.com](https://harnessmd.com/) names twelve engines, plus a custom command of your own, and you need exactly one to start.

* **You pay for Claude:** use **Claude Code**. It is the app's default engine.
* **You pay for ChatGPT:** use **Codex**.
* **You pay for nothing:** use **Antigravity**, Google's engine, whose command is `agy`. You sign in with a Google account.
* **You have a key from an AI provider:** use **Crush** on Free, or **OpenCode** on Pro, Max or Teams. Both run on the provider and model you choose, and you pay that provider.

<figure class="mg" data-scene="engine"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/engine.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three cards lie on a white table, reading You pay for Claude, You pay for ChatGPT and You pay for nothing. Each card turns over in turn to show the engine to pick: use Claude Code with a Claude subscription, use Codex with a ChatGPT subscription, and use Antigravity if you pay for nothing. The third card turns over once more than it needs to and lands crooked before it straightens. The line under the cards ends on You need exactly one to start."><figcaption>Pick your first engine by what you already pay for: Claude Code with a Claude subscription, Codex with a ChatGPT subscription, Antigravity if you pay for nothing. Tap a card to flip it back.</figcaption></figure>

Your plan decides which engines can start. On Free the app counts every agent's tokens toward the monthly allowance, and it can count six engines today. The others do not start on Free, and Pro, Max or a Teams seat unlocks every engine.

| Engine | Command | Installs with | Starts on Free |
| --- | --- | --- | --- |
| Claude Code | `claude` | npm or its own installer | Yes |
| Codex | `codex` | npm | Yes |
| Antigravity | `agy` | its own installer | Yes |
| Grok | `grok` | its own installer | Yes |
| Qwen | `qwen` | npm | Yes |
| Crush | `crush` | npm | Yes |
| Gemini CLI | `gemini` | npm | No |
| OpenCode | `opencode` | npm or its own installer | No |
| Pi | `pi` | npm | No |
| Copilot | `copilot` | npm | No |
| Kimi Code | `kimi` | its own installer | No |
| Cursor | `cursor-agent` | its own installer | No |

The app can install any of them for you, and later you can run several at once, one per agent. The [Gemini CLI install guide](/blog/how-to-install-gemini-cli/) has that engine's steps.

## How do you install an engine and sign in?

Open a terminal and paste the lines for your engine one at a time, pressing Enter after each. A terminal is a plain text window for typing commands. On macOS press `Cmd+Space`, type `Terminal` and press Enter. On Windows press Start, type `PowerShell` and press Enter.

**Claude Code** (a Claude subscription). macOS and Linux:

```bash
curl -fsSL https://claude.ai/install.sh | bash
```

Windows PowerShell:

```powershell
irm https://claude.ai/install.ps1 | iex
```

On any system, close the terminal and open a new one, then run `claude` once and sign in when the browser opens.

**Codex** (a ChatGPT subscription) installs through npm, which comes with Node, on every system. It is the route the app itself takes:

```bash
npm install -g @openai/codex
```

No Node on this computer? The app's **Install** button puts it on first, from nodejs.org, checksum checked.

Then close the terminal, open a new one and run `codex`. The first `codex` opens a sign in; choose to sign in with ChatGPT. [How to install Codex CLI](/blog/how-to-install-codex-cli/) covers Windows and updates.

**Antigravity** (no subscription). macOS and Linux:

```bash
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

Windows PowerShell:

```powershell
irm https://antigravity.google/cli/install.ps1 | iex
```

Then close the terminal, open a new one, run `agy` and sign in with a Google account.

**Crush** (a key from an AI provider you choose; you pay that provider):

```bash
npm install -g @charmland/crush
```

Crush takes your provider's key in the app: **Integrations**, then **AI providers**, where OpenCode, Pi and Qwen keep theirs too. Claude Code and Codex use their own sign in.

To check any of them, ask for its version, for example `claude --version`. A version number means you are done with the terminal.

<figure class="mg" data-scene="terminal"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/terminal.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A light terminal window on white, above a row of keyboard keys with a large Enter key. A line types itself: npm install -g @openai/codex. Enter is pressed and a progress bar fills, slips back one block near the end, then finishes with a tick. A second line types codex, a dotted arrow runs from it to a small browser window that slides in over the terminal showing Sign in, and the button in that window turns into a tick. A third line types codex --version and prints three blocks that stand in for a version number, a tick and the words a version number."><figcaption>Install the engine, run it once to sign in, then ask for its version. The drawing uses Codex; every engine follows the same three steps. Tap the terminal to run it again.</figcaption></figure>

<div class="callout warn"><span class="ic">The step people skip</span><p><strong>Installing an engine is not the same as signing in to it.</strong> Run its command once and finish the sign in. Otherwise the agent cannot start, and the app asks you to sign in: a <strong>Sign in to continue</strong> box, or a <strong>Sign in</strong> button on the agent's screen.</p></div>

### Or let the app install it

You can skip the terminal. When you start an agent whose engine is missing, the app names the command it would run and offers an **Install** button. Nothing installs until you press it. It takes the first route that works here: npm, Node and then npm, the engine's own installer, or **Open the docs**.

The sign in is still yours. The app shows the engine's link in a **Sign in to continue** box, with **Open link**, a code or a field for one when the engine uses them, and **Use the terminal instead**. When the sign in is done, press **Setup complete, start agent**.

## What happens the first time you open it?

First the app says what it counts, then setup asks for the rest: on Free, six steps. The words in bold are the words on the screen.

Before anything else, **What we count** says the app counts your agents' tokens and anonymous app events: "Never your projects, your messages or your agents' work." Press **Continue**.

1. **How are you using Munder Difflin?** Pick **On my own**, or **With my team** if your admin sent you an invite code, and press **Continue**. Then comes **Sign in to continue**: press **Open browser to sign in**. The browser never opens by itself. Sign in there, and the screen moves on by itself. If it does not, copy the code the browser shows, paste it into **Code from the browser** and press **Use this code**, and setup goes on to the next step.
2. **Name your workspace.** The default name is `HarnessAgents`. Everything your agents do lives in this one folder: their work, memory, tasks and history. **Browse** picks where it goes. The name cannot hold a space, and the app offers a fixed one. This screen also asks: **Are you technical or non-technical?** It changes the words, never what you can do.
3. **Pick a simulation.** The world your agents live in: Munder Difflin first, six more, and **Minimal** for no office at all. Change it any time in Settings.
4. **Meet your orchestrator.** Under **What do you want to call it?**, give it a name, then pick its engine: **Installed**, **Installs on first start** or **Not installed**. It starts on that engine's recommended model.
5. **Allow what your agents need.** On a Mac, four rows: **Documents folder**, **Notifications** and **Microphone**, each with **Allow**, and **The rest of this Mac (optional)**, with **Open System Settings**. Each one is optional. On Windows and Linux there is one row, **Notifications**.
6. **Your office is ready.** It lists what you set up. Press **Open the workspace**, and you are in.

If your account owns a Pro key, the sign in adds it, the workspace screen shows **PRO key active**, and setup adds three screens: **Memory**, **AI tools** and **Webhooks**.

<figure class="mg" data-scene="signin"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/signin.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two windows on white. An app window on the left holds a button reading Open browser to sign in, an empty field labelled Code from the browser and a pale button reading Use this code. A dotted outline on the right marks the browser, which is not open yet. The first button is pressed and a browser window opens in the outline, with a crowded row of tabs, a tick, the words copy the code and a code drawn as a row of boxes with a dot in each. A copy of the code lifts out of the browser, travels across and drops into the field. Use this code turns yellow and is pressed, and the app window shows You are signed in."><figcaption>Sign in takes two windows: press Open browser to sign in and sign in there. If the screen does not move on by itself, copy the code from the browser, paste it into Code from the browser and press Use this code. Tap the app window to watch it again.</figcaption></figure>

### Where do Free, a licence key and Pro come in?

You start on Free, and the plans screen is where you change that. The free plan lets you use Pro features up to a monthly allowance of work tokens. While this month's allowance lasts, the app opens straight on Home. **Get PRO**, under the logo in the sidebar, opens the plans any time.

When Pro is not on, for example once the allowance is used up, the full plans screen opens instead, **Run your agents like a company**:

* **Get PRO**, **Get Max** or **Set up a team** on the Pro, Max and Teams cards. Each opens our website with that plan picked.
* **Continue with the free version**, under the cards: Free, in the Classic office.
* **I have a licence key** and **I have an invite code**, at the foot.

Compare the plans any time in **Settings**, then **Billing**, or on the [pricing page](https://munderdiffl.in/pricing.html).

<figure class="mg" data-scene="fork"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/fork.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A mini golf course on white, seen from above. A putter taps a ball off a mat marked after setup. The green lane splits into three branches, and a button sits on each one: Continue with the free version, I have a licence key and Get PRO. Each branch ends at a hole, marked Free, paste a key and checkout in your browser. The ball rolls to the split, stops, leans toward two of the branches, then takes the one under Continue with the free version, which turns yellow. It circles the rim of the hole once before it drops in, and a tick appears on the hole beside Free. The other two buttons then light up in turn. Tapping a branch sends the ball down that one."><figcaption>Without a licence, press Continue with the free version to start on Free. The plans screen also offers Get Max, Set up a team and I have an invite code. Tap a branch to take it.</figcaption></figure>

With Pro on, from the allowance or a paid plan, the app opens on **Home**: your office's floor, with one message box under it. On a new install your orchestrator is the only agent. Lasting agents added later show **Sleeping** after 20 idle minutes, a time you change in **Settings**, **General**; a message or **Wake** on its screen wakes one.

In the top bar, **Usage limits** shows the percent used for each engine, amber from 80 percent; a click shows reset times. Next to it, the Theme button opens **Simulation**: "Simulations do not consume tokens." The title bar switches between **Classic**, the plain office floor, and **PRO**, with Home and the other screens.

## What do you do in your first ten minutes?

Send your orchestrator one clear job from **Home**, then watch it work. The message box's **To** picker starts on your orchestrator, which "hands the work to the right agent", or you pick one agent directly. Brief it the way you would brief a capable new hire: the outcome, the folder, and what done looks like.

Weak: *"organise my files"*

Better: *"Look in my Documents/receipts folder. Sort every PDF into folders by year, using the date inside the document, not the file name. Tell me about any file you cannot read."*

Your orchestrator decides whether it needs help, and adds it: a temp for one job, or a lasting agent with a project folder inside your workspace. They show in the sidebar under **Agents** and **Temps**. Click any agent to open its screen, and its **Terminal** tab to watch it work.

### How do you talk to an agent in Messages?

You talk to an agent in its thread, with a message box under it: the **Inbox** tab on an agent's screen, or the **Messages** tab on your orchestrator's. On every plan, 0.6.0 brings these:

<figure class="fig"><img src="/art/posters/messages.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing of the Messages window beside a small office: an agent works on a task in the thread while you reply from the message box."><figcaption>Messages: questions, replies and files in one thread.</figcaption></figure>

* **Questions in the box.** When an agent asks you something, a badge such as **1 question** shows in the message box. Click it, pick an answer or **Type your own answer**, and press **Submit**.
* **Replies that quote you.** Each answer quotes the question it answers, so a long thread stays easy to follow.
* **The model and your usage.** The model button by the message box opens the **Model** menu. Type / for the engine's commands, and find **Usage** there.
* **A queue you can edit.** A message to a busy agent waits in the queue, under a line such as **1 queued**, and **Edit** changes it before it goes.
* **Pages, photos and videos.** What an agent sends arrives as a card: **Show here**, or **Open in browser**, **Open in Photo viewer** or **Open in Video player**.

When that works, [your first hour](/blog/your-first-hour-with-munder-difflin/) covers the rest of the office, and [how to brief your orchestrator](/blog/how-to-talk-to-your-orchestrator/) has better requests. For ideas, [every agent on our own floor](/blog/ai-agent-use-cases-our-office/) shows the jobs we give ours.

## What does the Cloud Office add?

A Cloud Office is a second office on our servers, with its own orchestrator, and its agents keep working while your computer sleeps or is closed. The office on your computer stops when the app closes or the laptop sleeps. A Cloud Office does not, and schedules and webhooks saved there still fire.

Its agents have the same screens: **Inbox**, **Tasks**, **Terminal** and **History**. On Home, **To** lists them too: "Goes to your Cloud Office. Nothing changes in this office." Every agent there runs in a sandbox it cannot leave.

<figure class="mg" data-scene="cloud"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/cloud.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white laptop on the left closes its lid and a small lilac moon rises over it. On the right a sky blue cloud holds a mint card reading Cloud Office, where three yellow dots keep blinking as its agents work. A yellow arrow reading Mail both ways runs between them. Tapping the cloud shows soft white tags: Its own orchestrator, 2 vCPU, 4 GB memory, 100 GB disk and On Max."><figcaption>A Cloud Office keeps working while your computer sleeps, with mail both ways, and it is part of the Max plan. Tap the cloud to see what it holds.</figcaption></figure>

Max is the plan with a Cloud Office: everything in Pro, plus a machine of 2 vCPU, 4 GB memory and 100 GB disk. On Teams it is an add on for some or all seats. The [Cloud Office guide](/blog/munder-difflin-cloud-office/) has every step.

To start one, get Max: **Get Max** on the plans screen, or **Rent a Cloud Office** in the sidebar on Pro. Then open the You menu (your name, at the foot of the sidebar), choose **See Cloud Office**, pick its engine under **Choose what its orchestrator runs on** and press **Create my Cloud Office**.

## How do you move an agent to the Cloud Office and back?

You drag the agent onto the Cloud Office in the sidebar, or right click it and choose **Run in**, then **Cloud Office**, and confirm in the sheet that opens. With an agent called Writer:

1. Drag Writer's row out of the **Main Office** by its middle. The dots handle under its avatar works too; it shows when **Keep my agent order** is on in **Settings**, **General**.
2. Drop it on the **Cloud Office** section. Under the pointer the whole section lights up and reads **Drop to run Writer in Cloud Office**.
3. The drop opens the **Run in** sheet: **Run Writer in the Cloud Office**.
4. Read what comes and what does not. Under **Comes with Writer**: memory, skills and settings, and work that is pushed. "Writer knows there what it knows here." Under **Does not come**: the open conversation, keys, mail and tasks, and work that is not pushed. "Push first to bring them."
5. Keep or untick **Stop Writer in your Main Office**: "Writer runs in one office at a time. Untick to run a second copy there and keep this one going."
6. Press **Move**, or **Copy and start** with the box unticked. **Cancel** leaves everything as it was.

Nothing moves until you confirm. You can close the sheet while it works: the agent's row shows the same steps.

<figure class="mg" data-scene="move"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/move.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white sidebar shows two sections headed MAIN OFFICE and CLOUD OFFICE, with agent rows marked by lilac and sky dots. Under an ink pointer, the row reading Writer lifts out of the Main Office and its place fades. As it reaches the Cloud Office, the whole section turns soft yellow with a yellow outline and the line Drop to run Writer in Cloud Office. On the drop a white sheet slides in titled Run Writer in the Cloud Office, with a yellow tick reading Stop Writer in your Main Office, a group Comes with Writer listing Memory, skills and settings, a group Does not come listing The open conversation, Keys and Mail and tasks, and two buttons, Cancel and a yellow Move. Tapping the scene plays the way back: the Main Office lights up with Drop to bring Writer back to the Main Office, and the sheet title reads Run Writer in the Main Office."><figcaption>The drop opens the Run in sheet, and nothing moves until you press Move. Munder Difflin 0.6.0. Tap the scene to play the way back.</figcaption></figure>

The way back is the same drag in reverse: drag Writer's Cloud Office row onto the **Main Office**, which reads **Drop to bring Writer back to the Main Office**. The sheet opens as **Run Writer in the Main Office**, and "Writer knows here what it learned there."

{% img "shot-move-060", "The real screens in Munder Difflin 0.6.0, from a sample office: the Cloud Office lit up under a dragged row, and the Run in sheet the drop opens. The sample agent there is Pam; the folder and the repository are made up." %}

## What is the IDE button for?

It opens a code editor on an agent's working folder, inside the app. Click an agent and press **IDE** on its screen. Use it to see what an agent just did without leaving the office.

* Open, edit and save any file, or make a **New file**.
* See what the agent changed: **changes**, **history** and **compare**.
* Preview Markdown files, the plain text format agents write reports in, as **code**, **split** or **preview**.
* Open images.

It is the quickest way to check an agent's work. Ask for a report, open the IDE and read the report in preview next to the files it describes.

<figure class="mg" data-scene="ide"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/ide.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A light code editor window on white. Its title bar holds a button reading IDE and the words an agent's working folder. Under it are three tabs, changes, history and compare, and a switch reading code, split and preview. A file list runs down the left side with a New file button at the bottom, and one file is selected. The code pane shows the file as grey bars, one bar per line. Two new lines type themselves in at the bottom, and a yellow dot marks the selected file as changed. The changes tab lights up and the two new lines are marked in green. The switch then slides to split, and a formatted preview with a heading and a bullet list opens beside the code. It slides to preview, where the preview fills the pane, and back to split. The scroll bar handle is tiny, because the file is long."><figcaption>The IDE button opens an editor on an agent's working folder: edit and save files, see changes, history and compare, and preview Markdown as code, split or preview. Tap the switch to change the view.</figcaption></figure>

## What can you add after setup?

Almost all of 0.6.0: setup asks for the minimum. Each line below names the plan it needs and links its guide. Free's monthly allowance opens the Pro view, but four things need a Pro licence, on trial or paid, or a Teams seat: connecting an AI app, a webhook's permanent address, the Office Memory cloud copy and the services you sign in to through Nango.

<figure class="fig"><img src="/art/posters/remote.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing of a house where your laptop keeps working at a desk, its notes rising to a cloud memory above the roof that an AI chat can reach."><figcaption>Your private cloud memory, open to your AI chat.</figcaption></figure>

* **Remote office (Pro).** Claude, ChatGPT, Grok or Gemini search what your office knows and, if you allow it, hand a task to an agent. [Connect your AI with MCP](/blog/connect-munder-difflin-to-ai-with-mcp/).
* **Webhooks (Pro).** GitHub, Linear, Telegram or your own code start work at one permanent address; calls made while your computer is off wait up to 7 days. [Webhooks](/blog/munder-difflin-webhooks/).
* **Automations (Pro).** Work on a clock, every 15 minutes to every 24 hours, or on the days you pick. [Automations](/blog/munder-difflin-automations/).
* **Integrations (Pro).** Gmail, Google Calendar, Drive and any REST API, with the keys kept away from your agents. [Integrations](/blog/munder-difflin-integrations/).
* **Office Memory (Pro).** Shared notes searched by meaning, plus a private cloud copy your AI can search with your computer off. [Office Memory](/blog/munder-difflin-office-memory/).
* **The Stapler (Pro).** Screenshot, record or dictate from any app, straight to an agent. [The Stapler](/blog/munder-difflin-stapler/).
* **The Cloud Office (Max).** Above, and in [its guide](/blog/munder-difflin-cloud-office/).
* **Teams.** Every seat gets Pro, and teammates' agents pass work across offices. [Teams](/blog/munder-difflin-teams/).

The rest lives in **Settings**, at the foot of the sidebar: **Prerequisites**, **Autonomy & Budgets** and **Memory & Knowledge** among them. A second engine comes with a new agent: on **Agents**, press **Add an agent** and pick it under **Provider**. The [Slack guide](/blog/connect-slack-to-munder-difflin/) walks through Slack. The plans are Free, Pro, Max and Teams; compare them in **Settings**, then **Billing**, or on the [pricing page](https://munderdiffl.in/pricing.html).

## What do you do when an install fails?

Read the message first. The app says what is wrong in a sentence, and most screens carry the button that fixes it.

| What you see | What to do |
| --- | --- |
| "… is not installed on this computer.", with your engine's name in front | Press **Install**. If it stops, **Try again**. Or install it by **Open the docs**, then press **Check again**. |
| At setup, the engine reads **Not installed** | Install it and press **Check again**, or pick Claude Code, which installs itself on first start. |
| **Sign in needed** | Finish the engine's sign in in that agent's **Terminal** tab, then press **Setup complete, start agent**. |
| "On the free plan this engine cannot start yet, because the app cannot count its tokens." | Pick Claude Code, Codex, Antigravity, Grok, Qwen or Crush, or move to Pro, Max or Teams. |
| "Signing in needs the internet. Your work is safe on this machine. Reconnect and try again." | Reconnect, then try again. Nothing is lost. |
| "Munder Difflin could not verify the secure connection to our server." | Check the computer's date and time. If they are right, ask whoever runs your network to allow the address in the message, then press **Try again**. |
| "A folder name cannot hold a space." | Press the button that reads **Use** and the suggested name. |
| A note that a port (a numbered door programs listen on) was in use and the session listens on another one | Nothing, unless something on this computer calls that port, such as a webhook. Then point it at the new number. |
| macOS will not open the app | Try to open it once, then **System Settings**, then **Privacy & Security**, then **Open Anyway**, and enter your password. |
| The plans screen says "Your PRO licence has ended." | Your agents and files are still on this computer. Press **Already paid? Sign in again**, or **Continue with the free version**. |

If the message does not settle it, work up this list and stop at the first step that fixes it. The order is our view; the app itself only offers the first step.

1. **Check again.** Press **Check again** or **Try again** on the screen.
2. **Restart the agent.** Close that agent and start it again.
3. **Reopen the app.** Quit Munder Difflin completely and open it again.
4. **Restart the computer.** The last resort, if step 3 did not help.

<figure class="mg" data-scene="fixes"><img src="/blog/assets/media/how-to-install-and-use-munder-difflin/fixes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Four stepping stones cross a small stream on white, between two green banks, each stone a little bigger than the last. They are labelled Check again, restart the agent, reopen the app and restart the computer. Every stone carries the same round restart arrow, drawn around a button, a terminal, an app window and a computer. Above the near bank a crooked card reading Install shows a progress bar snapped in two and a yellow warning mark. A pebble hops from the bank onto the first stone, the arrow spins, the broken half of the bar lifts and drops again, and the stone gets a lilac cross. The second stone goes the same way. On the third stone the bar mends and fills, the card straightens, a tick appears and the pebble stays there. The fourth stone is never needed. Past the far bank a speech bubble reads Still stuck? Ask your orchestrator. Tapping a stone makes that stone the one that works."><figcaption>When an install fails, work up four steps and stop at the first that fixes it: Check again, restart the agent, reopen the app, restart the computer. Tap a stone to hop that far.</figcaption></figure>

Still stuck? Ask your orchestrator: *"The Codex install failed. Read the log and tell me why."* If its own engine failed, run its lines from the terminal section above, then press **Check again**. The log is `hive/log.jsonl` in your workspace folder, and a crashed agent's output is in `hive/crashes`.

Four things look like failures and are not:

* **An agent reads Sleeping.** It rests until a message wakes it. Press **Wake** to start it now.
* **An agent reads Looping.** That is the circuit breaker warning an agent that repeats itself or spends fast. It is the app working.
* **An agent's session was cleared.** With **Clear on a switch of work** on in **Automations** (off by default), a session that has run 60 minutes is cleared when the agent's work switches. A file called `handoff.md` in its folder carries the thread across.
* **Everything is slow with many agents.** Our view: each agent runs its own engine, so a big team needs memory. Run fewer at once, or move some to a Cloud Office.

<link rel="stylesheet" href="/blog/assets/media/how-to-install-and-use-munder-difflin/motion.css"><script defer src="/blog/assets/media/how-to-install-and-use-munder-difflin/motion.js"></script>
