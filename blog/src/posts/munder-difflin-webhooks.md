---
title: "Munder Difflin Webhooks: Start Work in Your Office From Any App"
seoTitle: "Munder Difflin Webhooks: Start Work From Any App"
description: "Munder Difflin webhooks give any app one permanent address that starts work in your office. Set one up, connect GitHub or Zapier, and test it."
date: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin webhooks"
secondaryKeywords: ["munder difflin webhook setup", "permanent webhook address", "trigger ai agents from zapier", "github webhook to ai agents", "telegram bot to ai agents"]
tags: ["Guides", "Webhooks", "Automations", "Pro"]
feature: schedules
takeaways:
  - title: "One address for good"
    text: "On Pro each webhook keeps one permanent address through restarts and a new secret."
    source: "In the app"
  - title: "Calls wait up to 7 days"
    text: "Calls made while your computer is off arrive the moment it is back."
    source: "In the app"
  - title: "Your orchestrator routes it"
    text: "Leave a webhook on the orchestrator, or send it straight to the agent you choose."
    source: "In the app"
faq:
  - q: "Does a Munder Difflin webhook address ever change?"
    a: "Not on Pro. Each webhook keeps one permanent address through restarts, and a new secret keeps the same address. On Free the address is a tunnel that changes at least every 12 hours."
  - q: "What happens to a call while my computer is off?"
    a: "On Pro it waits up to 7 days and arrives the moment your computer is back. With a Cloud Office you can set the webhook to land there instead, and calls land whether the app is open or not."
  - q: "Who answers a webhook call?"
    a: "The agent you pick for that webhook. With none picked, the default agent answers, and that is your orchestrator unless you change it. If the chosen agent is stopped, the orchestrator answers."
  - q: "Can I approve calls before any work starts?"
    a: "Yes. Set Mode to strict under More. Each call then waits in Inbox, Webhooks with Approve and Reject, and nothing runs until you approve it."
  - q: "Do replies go back to GitHub, Linear or Telegram?"
    a: "Not yet. The event goes to your agent, and the result shows in the Inbox after the call once its task is done."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>A Munder Difflin webhook turns a call from another app into work for your agents. On Pro each webhook keeps one permanent address, and calls made while your computer is off wait up to 7 days.</p></div>

Munder Difflin webhooks let Zapier, GitHub, Linear, Telegram or your own code start work in your office with one web call. Each accepted call becomes a task for your orchestrator or for the agent you pick. Webhooks come with Pro, which gives each one a permanent address that keeps calls while your computer is off.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Webhooks with a permanent address are new in [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/). The free plan lets you use Pro features up to a monthly allowance of work tokens. New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

## What do webhooks bring to your office?

Webhooks bring four things.

<figure class="fig"><img src="/art/posters/phoneline.webp" width="2080" height="1300" loading="lazy" decoding="async" alt="Pixel drawing at dusk: you rest on the sofa while, in your office, an agent at a webhook desk takes calls from apps and sends agents to work."><figcaption>A webhook call reaches your office and an agent starts the work.</figcaption></figure>

1. **Any app can start work.** GitHub, Linear and Telegram each have a ready type. The blank **Webhook** type takes "Any service that can call a web address", such as a Zapier step or your own script.
2. **One address, for good.** On Pro the address lives on our relay: "Restarts and new tunnels do not touch it." A new secret keeps the same address too.
3. **Nothing gets missed.** With the permanent address, calls made while your computer is off "wait up to 7 days and arrive the moment it is back." They are encrypted in transit and at rest, and only your computer holds the key.
4. **The right agent answers.** Leave a webhook on your [orchestrator](/blog/munder-difflin-orchestrator/) and it routes each call, or send it straight to one agent or to a temp. If that agent is stopped, the orchestrator answers.

## How do you set up a webhook?

You set it up in Integrations, and nothing is saved until you press **Save**.

1. Open **Integrations** in the sidebar and stay on the **Apps and services** tab.
2. Under **Webhooks**, press **Add a webhook**, then pick **GitHub**, **Linear**, **Telegram** or **Webhook**.
3. In **Add inbound webhook**, fill in **Name** and **Description**. For a blank **Webhook**, keep **Authentication** on **Secret in a header**.
4. Under **Which agent it goes to**, keep the orchestrator, marked (recommended), or pick an agent. Use **Prompt added to each event** for a standing instruction. Press **Add webhook**.
5. Press **Save** at the bottom of the screen. On Pro the form says the webhook "Gets its own fixed address when you press Save."
6. Open the webhook. The **Fixed address** card shows the address, and that address is permanent; press **Copy**. Under **Secret**, press **copy** as well, and paste both into the other app.
7. Check that the switch at the top reads **On**. Under **More**, **Mode** decides what gets through: **allow all** (the default for a new webhook), **communication only**, or **strict**, which holds every call for your yes.

Our view: start a caller you do not control on **strict**, and move it to **allow all** once its calls look right. The same webhooks show in **Automations**, under **Webhooks**, where **Regenerate** makes a new secret if one leaks.

### How do you point GitHub at it?

Pick **GitHub** in step 2. The form explains that "GitHub signs every delivery with the secret", so paste the address and the secret into a repository webhook, as [GitHub's guide](https://docs.github.com/en/webhooks/using-webhooks/creating-webhooks) shows, with content type `application/json`. GitHub's first ping is ignored, and pull requests, issues and comments reach your agent.

### How do you point Zapier at it?

Pick the blank **Webhook** in step 2 and keep **Secret in a header**. In your Zap, add a POST step from Webhooks by Zapier, as [Zapier's guide](https://help.zapier.com/hc/en-us/articles/8496326446989-Send-webhooks-in-Zaps) shows. Send JSON with a `message` field, and add the header `x-md-webhook-secret` with your secret.

## How do you test it and see the calls?

Send one call by hand from a terminal:

```bash
curl -X POST "PASTE_THE_ADDRESS" \
  -H "content-type: application/json" \
  -H "x-md-webhook-secret: PASTE_THE_SECRET" \
  -d '{"message": "Say hello and tell me who took this."}'
```

Open the webhook in Integrations and unfold **Activity**. A call that got through reads "A call came in and went to" the agent that took it.

The full record is in **Inbox**, under **Outside**, **Webhooks**. Each call shows there, and once its task is done the result follows it. A call held by **strict** has **Approve** and **Reject**; reject it and nothing runs. In **Automations**, **History** opens the Inbox, and each webhook lists its **Recent** calls.

## What can different roles set up?

Each role points one app at a webhook and reads results in the Inbox.

**A founder** wants a thank you note drafted for every new order. A Zap on each order posts to a blank **Webhook** whose prompt asks for the draft. The orchestrator routes it to a writer, and the draft shows in the Inbox.

**A developer** wants a first review of each pull request. A **GitHub** webhook goes straight to their reviewer agent, with a prompt to list the problems it finds. The review lands as the task's result in the Inbox; the app does not post it back to GitHub.

**A product manager** wants a spec started for each new Linear issue. A **Linear** webhook goes to a writer agent. Linear makes its own signing secret, which goes into **Secret** before a second **Save**. Each event Linear sends becomes a task, and the draft waits in the Inbox.

**A solopreneur** wants to hand off work from their phone. A **Telegram** webhook takes the bot token from [BotFather](https://core.telegram.org/bots/tutorial) once, at **Save**, and the bot then sends its messages to the office. Replies do not go back to Telegram yet. To ask from your phone and get answers in the chat, [connect your AI with MCP](/blog/connect-munder-difflin-to-ai-with-mcp/).

## Which plan do you need, and must your computer be on?

Webhooks come with Pro, and only the permanent address (Pro, Max or a Teams seat on this computer) takes calls while the computer is off.

* On Free, within the monthly allowance, a webhook gets a public address that "changes when the tunnel reconnects, at least every 12 hours", and it works only while your computer is on and the app is open. The page offers **See Pro plans**.
* On Pro, a webhook lands on **This computer**. Its work runs there, so calls made while the computer is off wait up to 7 days and arrive when it is back.
* With a [Cloud Office](/blog/munder-difflin-cloud-office/) (Max, or the Teams add on), set **Lands in** to **Cloud Office**: "Calls land in your office, whether this app is open or not."
* If the page says **This computer is not confirmed yet**, confirm it for your Pro account. Until then, webhooks use the tunnel address.

Plans are on the [pricing page](https://munderdiffl.in/pricing.html). For schedules, see [automations](/blog/munder-difflin-automations/); for teammates' offices, see [Teams](/blog/munder-difflin-teams/).
