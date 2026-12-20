---
title: "Munder Difflin Cloud Office: Agents That Keep Working With the Lid Shut"
seoTitle: "Munder Difflin Cloud Office: Set It Up on Max"
description: "The Munder Difflin Cloud Office runs your agents on our servers, on Max. How to start it, move agents there, add schedules and webhooks, and watch it."
date: 2026-12-03
updated: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin cloud office"
secondaryKeywords: ["munder difflin max", "ai agents that work while your laptop is closed", "move an agent to the cloud office", "always on ai agents", "cloud office for teams"]
tags: ["Max", "Cloud Office", "Teams", "Guides"]
feature: schedules
author:
  name: Chaitanya Giri
  initials: CG
takeaways:
  - title: "Comes with Max"
    text: "A Cloud Office comes with Max, which has Pro included. Teams can add one to some or all seats."
    source: "Pricing page"
  - title: "Works with the lid shut"
    text: "Its agents, schedules and webhooks keep running while your computer sleeps."
    source: "In the app"
  - title: "Every agent in a sandbox"
    text: "Each agent there runs in a sandbox it cannot leave."
    source: "In the app"
faq:
  - q: "What is the Munder Difflin Cloud Office?"
    a: "A second office on our servers, with its own orchestrator and a machine of 2 vCPU, 4 GB memory and 100 GB disk. Its agents, schedules and webhooks keep working while your computer sleeps or the lid is shut."
  - q: "Which plan includes the Cloud Office?"
    a: "Max, which has Pro included. On Teams it is an add on for some or all seats. The pricing page also lists a bigger machine, priced by the part: see munderdiffl.in/pricing.html."
  - q: "How do I move an agent to the Cloud Office?"
    a: "Right click the agent under your Main Office, choose Run in, then Cloud Office, or drag its row onto the Cloud Office. The sheet lists what comes and what does not. Press Move, or Copy and start to keep it running on your computer too."
  - q: "Do schedules and webhooks run there with my computer off?"
    a: "Yes, if they are saved there. Use Schedule in your Cloud Office under Automations, New automation, and pick Cloud Office under Lands in for a webhook. Schedules and webhooks saved on your computer still need your computer."
  - q: "Are agents in the Cloud Office sandboxed?"
    a: "Yes. Claude Code and Codex run in their own sandbox, which the office requires. Antigravity, Grok and OpenCode have none of their own, so the office runs them inside bubblewrap, with the machine read only and other agents' folders out of sight."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>The <strong>Cloud Office</strong> is a second Munder Difflin office on our servers, with its own orchestrator, 2 vCPU, 4 GB memory and 100 GB disk. It comes with <strong>Max</strong>, and Teams can add one to any seat. Its agents, schedules and webhooks keep running while your laptop is shut.</p></div>

The Munder Difflin Cloud Office is a second office that runs on our servers instead of your laptop. Its agents, schedules and webhooks keep working while your computer sleeps, the battery dies or the lid is shut. It comes with the Max plan, and Teams can add one to some or all seats.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The free plan lets you use Pro features up to a monthly allowance of work tokens. The Cloud Office is one of the paid features in [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/). New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

## What does the Cloud Office bring?

It brings an office that does not depend on your laptop being open. This is how the app works as of 0.6.0.

<figure class="fig"><img src="/art/posters/cloud.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing: agents leave your laptop and ride a glass lift up to a cloud office with server racks; your laptop battery dies and the cloud office keeps working."><figcaption>Agents keep working in the Cloud Office with your laptop closed.</figcaption></figure>

- **Its own machine.** 2 vCPU, 4 GB memory and 100 GB disk, running as many agents as it fits, its orchestrator included. There is no set count.
- **It never sleeps.** The office on our servers does not go to sleep when idle, so schedules and webhooks saved there fire with or without the app open.
- **Its own orchestrator.** You pick its engine when you create the office, and it routes work there the way [your orchestrator](/blog/munder-difflin-orchestrator/) does on your computer.
- **Every agent in a sandbox.** Claude Code and Codex run in their own sandbox, which the office requires. Antigravity, Grok and OpenCode have none, so the office runs them inside [bubblewrap](https://github.com/containers/bubblewrap), with the machine read only and other agents' folders out of sight.
- **Your own plans.** Agents use your own plan for their engine, such as your Claude or ChatGPT plan. You sign in once on the Cloud Office.

## How do I set up a Cloud Office?

You set it up from one sheet in the app, and making it takes about a minute.

1. Open the You menu (your name, at the bottom of the sidebar) and choose **See Cloud Office**. The **Cloud Office** heading in the sidebar has the same button. If the menu shows **Confirm this computer** instead, do that first, once, in your browser.
2. On Pro without Max, the sidebar shows **Rent a Cloud Office** instead: press it, then **Upgrade to Max**, and come back to step 1.
3. Under **Choose what its orchestrator runs on**, press **Choose** beside Claude Code, Codex, Antigravity, Grok or OpenCode. This is set once.
4. Press **Create my Cloud Office**. The sheet ticks off **Reserving your computer**, **Starting it** and **Starting its orchestrator**. You can close it meanwhile.
5. When it says **Your Cloud Office is ready.**, press **Next: sign in** and sign in to that engine with your own plan.
6. For a new agent, press **Add an agent** under the **Cloud Office** heading. **Runs on** picks its engine.
7. To move an agent, right click it under your Main Office and choose **Run in**, then **Cloud Office**, or drag its row onto the Cloud Office. The sheet lists what comes (memory, skills, settings and pushed work) and what does not (the open conversation, keys, mail and tasks). Press **Move**, or untick the box that stops it here and press **Copy and start** to run both.
8. For a schedule there, open **Automations**, **New automation**, **Schedule in your Cloud Office**. For a webhook, open it in **Integrations**, pick **Cloud Office** under **Lands in** and save.

More in [automations](/blog/munder-difflin-automations/) and [webhooks](/blog/munder-difflin-webhooks/).

## How do I watch it?

You watch it from the app on your computer. Under the **Cloud Office** heading in the sidebar, a chip says **Connected** and a line counts the agents running. Its **Agents** and **Temps** rows open them in the same window.

On **Home**, the **To** picker lists the Cloud Office's orchestrator and agents: "Goes to your Cloud Office. Nothing changes in this office."

It is open in one place at a time; on another computer, press **Use it here**. From Claude, ChatGPT or your phone, see [connect Munder Difflin to AI with MCP](/blog/connect-munder-difflin-to-ai-with-mcp/). For hand offs from AI tools, the app says: "On Max an AI tool can send them to your Cloud Office instead."

## What runs there, and what still needs my computer?

What is saved in the Cloud Office runs there; what is saved on your computer still needs your computer.

- **Runs there with your computer off:** its agents, schedules made with **Schedule in your Cloud Office**, webhooks that land there, and its heartbeat and compacting.
- **Stays on your computer:** schedules saved in your Main Office, webhooks that land on **This computer**, and a moved agent's open conversation and keys. A connection reaches the Cloud Office only with **Use in Cloud Office** on.
- **Needs your computer on:** moving an agent, since the app copies its memory; making a webhook, which starts in your Main Office; and the daily copy of your Knowledge Graph to the Cloud Office.

## What can different people run there?

They can run the work that must happen while the laptop is shut.

**A founder** wants payment events handled overnight. A Stripe webhook lands in the Cloud Office and its orchestrator answers. Each call reaches the right agent while the laptop is shut, and the work waits in the morning.

**A developer** wants a long refactor done while they travel. They push the branch and use **Run in** on their coding agent. The office clones the repository, and they pull the agent's pushed commits later.

**A solopreneur** wants a brief every weekday at 7 am. A schedule in the Cloud Office sends the ask to its orchestrator, with the needed connections on **Use in Cloud Office**. The brief waits in the Cloud Office before the laptop opens.

**A product manager** wants a changelog note for every merged pull request. A GitHub webhook lands in the Cloud Office and goes straight to a writer agent there. The notes pile up whether the laptop is open or not.

## Which plan includes it, and what are the limits?

The Cloud Office comes with Max, which has Pro included; on Teams it is an add on for some or all seats, covered in [Munder Difflin Teams](/blog/munder-difflin-teams/).

The limit is the machine. When its CPU, memory or disk is nearly full, a new agent waits for room: stop or remove an agent, or delete files there. The pricing page lists a bigger machine, priced by the part; [see pricing](https://munderdiffl.in/pricing.html).

Our view: give the Cloud Office the work that must happen at night or on a schedule, and keep work you watch closely on your computer.
