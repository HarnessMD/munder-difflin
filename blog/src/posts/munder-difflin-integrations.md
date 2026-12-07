---
title: "Munder Difflin Integrations: Agents Use Your Apps, Not Your Passwords"
seoTitle: "Munder Difflin Integrations: Apps Without Your Passwords"
description: "Munder Difflin integrations let agents use Gmail, Google Calendar, Drive and any REST API, while the app keeps your keys and sign ins away from them."
date: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin integrations"
secondaryKeywords: ["munder difflin nango", "connect gmail to ai agents", "google calendar for ai agents", "api keys for ai agents", "munder difflin api connections"]
tags: ["Guides", "Integrations", "Security", "Pro"]
feature: subscriptions
takeaways:
  - title: "Agents never see the key"
    text: "The app keeps your key, Nango keeps your sign in, and the app adds what each call needs, so agents use a service without holding the secret."
    source: "In the app"
  - title: "Off until you turn it on"
    text: "A signed in account is off for every agent until you turn it on for that agent or for All agents."
    source: "In the app"
  - title: "Comes with Pro"
    text: "Integrations with 10K+ tools, APIs and MCPs is on the Pro list, and Max includes everything in Pro."
    source: "Pricing page"
faq:
  - q: "Do Munder Difflin agents see my passwords or API keys?"
    a: "No. A key you paste is encrypted and kept by the app, and a sign in stays with Nango. A broker on your computer adds what each call needs, so agents hold a handle, never the key. Secrets you add under Keys and secrets are the exception: every agent can read those."
  - q: "Which apps can my agents sign in to?"
    a: "The app lists Gmail, Google Calendar, Google Drive, Notion, GitHub, Linear, Jira and Slack, plus every other service switched on in Nango. Any REST API works with a key, through Custom API integration or a preset such as Stripe, HubSpot or Sentry."
  - q: "Can my agents read my Gmail?"
    a: "Not through the app's Gmail connection: it only sends mail, and the app turns away any other Gmail call. To let agents read mail, the app points to the Gmail connector on Claude's web app for Claude Code, or the Gmail plugin in Codex."
  - q: "Which plan do I need for Munder Difflin integrations?"
    a: "Pro. The pricing page lists Integrations with 10K+ tools, APIs and MCPs under Pro, and on Free the sign in screen says \"Connections come with Pro.\" Max includes everything in Pro."
  - q: "Do integrations work while my computer sleeps?"
    a: "In a Cloud Office, yes. Turn on the Cloud Office row of a signed in account and \"Agents in your Cloud Office can use it, also while this computer sleeps.\" A key you paste on your computer stays there and cannot reach a Cloud Office yet."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Your agents work in Gmail, Google Calendar, Drive and any REST API while the app keeps the keys away from them. Connect each service once in Integrations, then switch it on for your agents. The pricing page lists it under Pro.</p></div>

Munder Difflin integrations let your agents work in the apps you already use, such as Gmail, Google Calendar and Google Drive, without seeing your passwords or keys. The app keeps each key, Nango keeps each sign in, and the app adds what a call needs, so agents never hold either. The pricing page lists integrations under Pro.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Integrations are in [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/), and the app's What's new for 0.5.8 says: "Your agents can use 10K+ tools, APIs and MCPs, like Gmail, Google Calendar and Drive. They never see your passwords."

## What do integrations bring to your office?

Integrations bring four things, each one read in the 0.6.0 app.

<figure class="fig"><img src="/blog/assets/media/munder-difflin-integrations/hero.png" width="1600" height="900" loading="lazy" decoding="async" alt="Pixel drawing of a grid of app icons under the words 10K+ tools, joined through a padlock to your office, where agents work at their desks."><figcaption>10K+ tools reach your office through a lock that keeps the keys.</figcaption></figure>

1. **Your own accounts, signed in once.** Gmail, Google Calendar, Google Drive, Notion, GitHub, Linear, Jira and Slack sign in through [Nango](https://nango.dev), "our connection partner", and so does every other service switched on there.
2. **Any REST API with a key.** Presets cover services such as Stripe, HubSpot, Sentry, Confluence and Razorpay. **Custom API integration** points at "any REST API" and sends the key the way it wants.
3. **Keys locked away from agents.** A pasted key is encrypted and tied to the address it was saved for. A sign in stays with Nango; the app asks for short lived access when a call needs it and holds it in memory only. Agents get a handle to a broker on your computer, which adds the key and passes the call to that one service.
4. **A record of each call.** A connection with a key has an **Activity** fold: which agent called, the method and the answer. It never holds a key or a message body.

MCP servers, the last part of that line, sit under **Capabilities**, and the app notes they "reach Claude Code only".

## How do you set up an integration?

You set it up in **Integrations**, in the sidebar; in Classic it is a section of Settings. "Nothing saves on its own. Press Save to apply changes." New to the app? Start with [how to install Munder Difflin](/blog/how-to-install-and-use-munder-difflin/).

### How do you sign in to Gmail, Calendar or Drive?

You sign in once through Nango, then choose the agents.

1. Open **Integrations** and stay on **Apps and services**.
2. Pick **Connect using Nango**, the row that reads "Integrations secured using Nango".
3. Under **All integrations**, pick a card such as Google Calendar, or find it with **Search integrations**.
4. Read what agents may do there, then press **Connect**.
5. If the app asks you to **Confirm this computer**, press **Open the page** and type the code it shows. It is good for 10 minutes.
6. Sign in on the page that opens in your browser. The account "shows here on its own once you are signed in." Press **Open its page**.
7. Under **Where it runs**, leave the **This computer** row on, then turn on **All agents** or only the agents that should use it. Press **Save**.

### How do you add an API with a key?

You paste the key once, and the app tests it.

1. On **Apps and services**, pick a service under **Presets**, or pick **Custom API integration** under **Custom APIs** and fill in **Base URL**.
2. Paste the key into **API token**. The line under it reads "Agents never see the token."
3. Press **Test connection**, then **Connect**.

## What may an agent do with an integration?

An agent gets only what the service allows and you switch on.

* A signed in account is off for every agent until you turn it on. An agent you turn it on for "acts as you there."
* Each service states its reach: Google Calendar "Read and change calendar events", Google Drive "Read and change only files your agents create", Linear and Jira "Read and change issues".
* Gmail is send only: the app passes only Google's [send call](https://developers.google.com/workspace/gmail/api/reference/rest/v1/users.messages/send). To let agents read mail, it points to the Gmail connector on Claude's web app for Claude Code, or the Gmail plugin in Codex.
* A connection with a key, once on, is open to every agent, at its own address only.
* A secret under **Keys and secrets** is different: "Every agent can read it". Put a service's key in its connection instead.

Our view: turn a mail or calendar account on for one or two agents, not **All agents**, and give each service a key with only the rights the job needs.

## How do you see what your agents did?

Open the connection and unfold **Activity**. Each line starts with the agent's name, then reads like "made a GET call, answered 200" or "was turned away: this connection is off or not open to it". As of 0.6.0, an account signed in through Nango has no Activity fold.

For apps that wake your office instead, see [webhooks](/blog/munder-difflin-webhooks/).

## What can different roles set up?

Each role below gets one short setup.

**A founder** wants meetings booked without handing over a Google password. They sign in to Google Calendar and turn it on for one assistant agent, which reads and changes events on their calendar.

**A developer** wants a first read of new errors after a release. They add the **Sentry** preset with a token. Their debugging agent calls Sentry's API through the app, and each call lands in **Activity**.

**A product manager** wants meeting notes turned into tickets. They sign in to Linear and turn it on for their writer agent, which files and updates issues from their own Linear account.

**A consultant** wants a client report filed and sent. They sign in to Google Drive and Gmail for their analyst agent. It saves the report as a new Drive file and mails it from their address, and Drive gives it only the files their agents create.

## Which plan do you need, and must your computer be on?

The [pricing page](https://munderdiffl.in/pricing.html) lists "Integrations with 10K+ tools, APIs and MCPs" under Pro, and Max includes everything in Pro.

* On Free, the cards under **Connect using Nango** show **PRO**, with "Connections come with Pro." and **Get PRO**.
* On your computer, the **This computer** row reads "On. Agents on this computer can use it."
* With a [Cloud Office](/blog/munder-difflin-cloud-office/) on Max, turn on a signed in account's **Cloud Office** row: "Agents in your Cloud Office can use it, also while this computer sleeps."
* A key pasted on your computer stays there: "A connection pasted here cannot reach a Cloud Office yet."

To ask your office from Claude or ChatGPT instead, see [connect your AI with MCP](/blog/connect-munder-difflin-to-ai-with-mcp/).
