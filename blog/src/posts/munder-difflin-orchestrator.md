---
title: "Munder Difflin Orchestrator: Route Work to the Right Agent"
seoTitle: "Munder Difflin Orchestrator: Set It Up on Pro"
description: "The Munder Difflin orchestrator hands each request to the agent that fits. Set it up on Pro, hire agents for it, and point webhooks and schedules at it."
date: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin orchestrator"
secondaryKeywords: ["munder difflin pro orchestrator", "route work to ai agents", "ai orchestrator setup", "hire ai agents for an orchestrator", "orchestrator routing log"]
tags: ["Guides", "Orchestration", "Pro"]
feature: team
takeaways:
  - title: "One door for work"
    text: "The message box on Home goes to the orchestrator, which hands the work to the agent that fits."
    source: "In the app"
  - title: "Roles do the routing"
    text: "It reads each agent's role on a live roster and prefers an agent already there over a new temp."
    source: "In the app"
  - title: "Comes with Pro"
    text: "Max and every Teams seat include Pro. On Free, Pro features work up to a monthly allowance of work tokens."
    source: "Pricing page"
faq:
  - q: "What does the Munder Difflin orchestrator do?"
    a: "It runs your office. Its brief is to split each request into cards on the task board, hand each card to the agent that fits and chase whatever stalls. It also holds the spend cap and the circuit breaker."
  - q: "How does the orchestrator choose which agent gets the work?"
    a: "From a live roster of your agents: each one's role, recent activity, inbox, breaker level and how full its context is. It prefers the agent a request names, then any agent already there, and starts a temp only when nobody fits."
  - q: "Can I send work straight to one agent?"
    a: "Yes. Pick the agent under To on Home and the message goes straight to it; the orchestrator is not told. Webhooks and schedules can name an agent too. To keep the orchestrator away from an agent, press 1:1 on that agent's screen."
  - q: "Which plan do I need for the orchestrator?"
    a: "Pro, which Max and every Teams seat include. Its screen is part of the Pro view, and on Free that view works up to a monthly allowance of work tokens. A Cloud Office on Max has an orchestrator of its own."
  - q: "Does the orchestrator work while my computer is off?"
    a: "Not on your computer: it starts with the app. On Pro, webhook calls made while the computer is off wait up to 7 days. A Cloud Office, on Max or the Teams add on, has its own orchestrator that keeps routing day and night."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>The Munder Difflin orchestrator takes the work you send it, splits it into cards and hands each one to the agent that fits. Hire agents with clear roles, point webhooks and schedules at it, and talk to it from Home. It comes with Pro.</p></div>

The Munder Difflin orchestrator is the one agent that runs your office. Its brief is to split each request into cards on the task board and hand each card to the agent that fits. Its screen, with routing, budget and breaker, comes with Pro, which Max and every Teams seat include.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. This guide covers the orchestrator in [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/). The free plan lets you use Pro features up to a monthly allowance of work tokens. The idea behind it is in [how the orchestrator works](/blog/how-the-god-orchestrator-works/), and good requests in [how to brief your orchestrator](/blog/how-to-talk-to-your-orchestrator/). New here? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

## What does the orchestrator bring?

It brings five things.

<figure class="fig"><img src="/blog/assets/media/munder-difflin-orchestrator/hero.png" width="1600" height="900" loading="lazy" decoding="async" alt="Pixel drawing of an office where a request reading Ship the 0.6.0 launch post reaches the orchestrator desk and is split into four jobs, Research, Draft, Art and Review, each at a different agent desk."><figcaption>One request, split into Research, Draft, Art and Review.</figcaption></figure>

1. **One door for work.** The message box on **Home** goes to the orchestrator each time the app opens, and it "hands the work to the right agent."
2. **Owned cards.** Its standing brief tells it to break work into pieces and name an owner on each card. **Tasks** shows who has each card and what it **Waits on**.
3. **A home for outside work.** New webhooks and schedules go to it unless you pick an agent. A webhook whose agent is stopped or gone falls back to it.
4. **A cap and a breaker.** **Budget & breaker** holds one spend cap across every agent and temp, and a breaker that "Watches every agent for loops, error storms and runaway spend."
5. **A record.** **Routing** lists every message newest first: time, kind, sender, receiver and subject.

## How does it pick an agent?

It reads a live roster of your agents on every turn and prefers someone already on it. Each row carries the agent's role, last activity, inbox backlog, breaker level and how full its context is.

Its brief adds four rules. The agent a request names comes first. A big job goes to an agent with room in its context. Work moves off an engine near its usage limit. A temp starts only when nobody fits. An agent you hold **1:1** shows as on hold and gets no dispatch.

Our view: the role line on each agent does most of the routing, so write what it owns.

## How do you set it up?

You set it up once at first start, then tune it on its own screen.

1. At first start, the step **Meet your orchestrator** asks **What do you want to call it?** and which engine it runs on.
2. Open **Agents** in the sidebar. The top card, marked **orchestrator**, opens its screen: **Terminal**, **Messages**, **Routing**, **Budget & breaker**, **Board** and **Configuration**.
3. In **Configuration**, write its **Role**. **Provider** and **Model**, then **Apply**, take effect the next time it starts.
4. In the same tab, keep **Can start temps on its own** and **Can add lasting agents on its own** on, or turn either off; while one is off, its requests wait. Each agent it adds is listed in your **Inbox**.
5. In **Budget & breaker**, set **Spend cap (USD)**, **Max temps at once** and **Temps per agent**, and keep **Breaker** on.
6. Hire agents for it. In **Agents**, press **Add an agent**, fill in **Name**, **Role: what this agent owns** and **Goal: what done looks like, in one line**, pick a folder and engine, and press **Add agent**. The sheet says the orchestrator "can dispatch tasks to it".
7. Point outside work at it. In **Integrations**, a new webhook's **Which agent it goes to** starts on the orchestrator (see [webhooks](/blog/munder-difflin-webhooks/)). In **Automations**, **New automation** then **Schedule** makes one whose **Sends to** is the orchestrator; write the **Message**, switch it on and press **Save** (see [automations](/blog/munder-difflin-automations/)).

## How do you talk to it?

You type on **Home**, and the message goes to the orchestrator. Pick another agent under **To** and it "Goes straight to" that agent; the orchestrator "is not told". A request can also name the agent you want:

```text
Ask the researcher to compare three CRM tools for a shop of two.
Done when: a one page table sits in the project folder.
```

On its screen, **Messages** holds your conversation and **Talk** starts a voice one. Talk needs your [OpenAI API key](https://platform.openai.com/api-keys), which stays on this computer; OpenAI bills it per minute of voice. When a card needs you, its question waits in **Inbox**, under **Ask me**.

The [Stapler](/blog/munder-difflin-stapler/) can send captures to **The orchestrator**. From Claude, ChatGPT, Grok or Gemini, [connect your AI with MCP](/blog/connect-munder-difflin-to-ai-with-mcp/): a hand off that names no agent goes to the orchestrator unless you changed the webhook default.

## What can different roles set up?

Each one hires agents with clear roles, then sends the orchestrator work from Home, a webhook, a schedule or the Stapler.

**A founder** wants the launch post out. They add a researcher, a writer, an agent for art and a reviewer, then type "Ship the 0.6.0 launch post" on **Home**. The orchestrator can split it into four jobs, Research, Draft, Art and Review, each a card with its own owner, and Review can wait on Draft. Each result lands on its card.

**A developer** wants a first look at every pull request and issue. A **GitHub** webhook stays on the orchestrator, which can send pull requests to a reviewer agent and issues to a triage agent. While they pair with one agent, **1:1** keeps deliveries away until they release it.

**A solopreneur** wants Monday admin handled. A **Weekly** schedule in **Automations** sends the orchestrator "Draft this week's invoices and reminders", and it picks the agent whose role fits. The breaker checks spend against their cap.

**A product manager** wants meeting actions turned into work. With **Send captures to** on **The orchestrator**, each meeting transcript from the Stapler reaches it, and it can turn the actions into cards for the right agents.

## Which plan do you need, and must your computer be on?

The orchestrator's screen comes with Pro, so Pro, Max or a Teams seat opens it.

* On Free, Pro features, this screen included, work up to the monthly allowance of work tokens. When it runs out, you can carry on free in the Classic office until the allowance resets.
* On your computer the orchestrator "starts with the app", so it routes while the app is open. On Pro, webhook calls made while the computer is off wait up to 7 days.
* A [Cloud Office](/blog/munder-difflin-cloud-office/), on Max or the [Teams](/blog/munder-difflin-teams/) add on, has its own orchestrator, so work keeps getting routed with your computer off.

Plans are on the [pricing page](https://munderdiffl.in/pricing.html).
