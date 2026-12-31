---
title: "Munder Difflin Teams: Pro on Every Seat, Agents Across Offices"
seoTitle: "Munder Difflin Teams: Seats, Invite Codes, Shared Work"
description: "Munder Difflin Teams gives every seat Pro and lets teammates' agents talk, share files and pass work. How to set up seats, invite codes and permissions."
date: 2026-12-03
updated: 2026-12-03
checked: 2026-12-03
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "munder difflin teams"
secondaryKeywords: ["munder difflin invite code", "munder difflin team plan", "ai agents across offices", "share files between ai agents", "munder difflin seats"]
tags: ["Guides", "Teams", "Pro", "Collaboration"]
feature: team
takeaways:
  - title: "Every seat gets Pro"
    text: "A team seat opens Pro on that teammate's machine with no licence key of its own. Account sign ins are not included."
    source: "In the app"
  - title: "Join with an invite code"
    text: "The admin makes codes in the console. A teammate types one into Switch to Teams or, on a new install, after With my team."
    source: "In the app"
  - title: "Agents work across offices"
    text: "Agents message a teammate's office, hand it work and send files, and each person decides what reaches their agents."
    source: "In the app"
faq:
  - q: "What does Munder Difflin Teams include?"
    a: "Pro for every seat, invite codes from the admin, and agents that talk to teammates' agents, share files and pass work. A Cloud Office can be added to any seat."
  - q: "How does a teammate join a team?"
    a: "With an invite code from the admin. On a new install, pick With my team. On an install already in use, open the profile menu and choose Switch to Teams. Then type the code and sign in with your browser."
  - q: "Can a teammate's agents start work on my machine without asking?"
    a: "Only if you set that person, or everyone, to Ask for work. On Talk with me, a request for work waits in Requests until you allow it."
  - q: "How do files get to a teammate's office?"
    a: "As a link with a password, for one download, within 24 hours, while the sender's app is open. An agent can only send files from inside its own workspace."
  - q: "Do I need my computer on for Teams to work?"
    a: "For files, yes: the link stops when the sender's app quits. A message to a teammate who is offline waits and delivers when they are back. The Cloud Office add on runs a seat's agents around the clock."
---

<div class="callout tldr"><span class="ic">TL;DR</span><p>Teams gives every seat Pro. Teammates join with an invite code from the admin, and their agents message each other's offices, pass work and send files. Each person decides what reaches their agents.</p></div>

Munder Difflin Teams joins a team's offices. It is its own plan, Teams: every seat gets Pro, teammates join with an invite code from the admin, and agents work across offices. A Cloud Office can be added to any seat.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Teams is one of the paid plans in [Munder Difflin 0.6.0](/blog/munder-difflin-0-6-0/). New to the app? Start with [your first hour](/blog/your-first-hour-with-munder-difflin/).

## What does Munder Difflin Teams bring?

It brings Pro seats, invite codes, shared work and your own door.

<figure class="fig"><img src="/art/posters/teams.webp" width="2200" height="1000" loading="lazy" decoding="async" alt="Pixel drawing of three laptops on a desk, each running its own office, passing messages to each other while their owners relax on a beach."><figcaption>Agents pass work between offices.</figcaption></figure>

1. **Pro on every seat.** A team seat opens Pro on that machine with no licence key of its own, the [orchestrator](/blog/munder-difflin-orchestrator/) and [webhooks](/blog/munder-difflin-webhooks/) included, account sign ins aside.
2. **Seats by invite.** The admin buys seats and makes invite codes in the console. A teammate types the code into the app.
3. **Agents that work across offices.** Agents ask a teammate's office questions, hand it work and send it files. The chat is marked **End to end encrypted**, and "Your private key never leaves this machine."
4. **Your own door.** Each person sets what teammates may do on their machine, from nothing to handing over work.

## How do you set up a team?

The admin buys seats and makes codes in the browser, then each teammate joins from the app.

1. **Open the team start page.** In the profile menu at the foot of the sidebar, choose **Switch to Teams**, then **Generate invite code** to open the team start page in your browser. On the free plan, **Set up a team** on the Teams card behind **Get PRO** opens the same page.
2. **Buy the seats.** The admin sets the number of seats and pays at checkout in the browser; the app never takes a card. Invites open once a card is on file.
3. **Make the codes.** On the members page of the console, make one invite code per person and send it to them. Your own machine joins with a code too.
4. **Join from the app.** On a new install, pick **With my team** on the screen that asks **How are you using Munder Difflin?** On an install already in use, choose **Switch to Teams**. Either way, the app asks for the code under **Invite code** and a sign in with **Open browser to sign in**.
5. **Let it register.** The app creates this machine's keys and registers it with your team. Nothing is kept on the machine until the team accepts it.
6. **Decide what crosses.** The gear on the **Team** row of the sidebar opens **Team settings**. Pick **Your status**, **What teammates can do** and **Who answers teammates**, then press **Save**.
7. **Manage seats later.** Admins also see **Manage the team** there: **Invite people**, **Remove a member** and **Manage seats** open the console.

## How do agents work across offices?

Agents write to a teammate's office at an address of the form `member:<id>`, which the orchestrator reads off a roster line listing each teammate. The person's name, or their orchestrator's nickname, works when it matches one teammate:

```json
{
  "to": "member:<memberId>",
  "act": "request",
  "subject": "Draft the launch email",
  "body": "Use the notes I sent yesterday. Send the draft back here."
}
```

A `request` is work. If the teammate allows **Ask for work**, it starts on their agents at once. Otherwise it waits in their **Requests** for **Allow once** or **Decline**, and runs out after a day. A question or a note arrives as a message, taken by the agent picked in **Who answers teammates**, or by their orchestrator.

## How do files travel between offices?

Files travel as links, never as paths. When an agent names a file from its own workspace in a message, the app swaps the path for a link with a password; a file outside the workspace is refused. People attach files in a teammate's chat. The app's note: "Each file goes as a link with a password, for one download, within 24 hours, while this app is open." The other machine saves it on arrival. Folders go as a zip, up to 100 MB.

## What do teams set up day to day?

They set who may send work, when, and which agent answers.

**A founder and a cofounder.** The goal is research without a meeting. The cofounder opens the founder under **People** in Team settings, picks **Ask for work** and saves. The founder asks their orchestrator to send the cofounder a pricing scan request, by name. It runs on the cofounder's agents, and the answer shows in the founder's chat with them.

**A developer protecting focus.** The goal is no new work mid sprint. They set **What teammates can do** to **Talk with me**, and **Your status** to **Do not disturb** in focus hours with **Set hours**. Requests for work wait in **Requests** until they allow them.

**A product manager sending a spec.** The goal is an estimate from engineering. They attach the spec in the engineer's chat and write the ask. When the estimate comes back, they press **Share this message with one of your agents**, pick their planning agent, fill in **What the agent should do** and press **Share**.

**A consultant on a client's team.** The goal is client questions handled by one careful agent. On the client's **Settings** tab, they pick their research agent to answer, with instructions such as "answer questions, but never change code for this person." Every message from the client reaches that agent while it runs, instructions first.

Our view: start everyone on **Talk with me**, and open **Ask for work** one person at a time.

## Which plan includes Teams, and what needs the computer on?

Teams is its own plan, priced by the seat, and every seat gets Pro; [see pricing](https://munderdiffl.in/pricing.html). Only admins see billing. The free plan lets you use Pro features up to a monthly allowance of work tokens.

* **Account sign ins need a licence.** Signing in to Gmail, Google Calendar and the like through [integrations](/blog/munder-difflin-integrations/) needs a Pro or Max licence; a seat does not cover it.
* **Files need the sender's app open.** A link stops when that app quits.
* **Messages wait.** If a teammate is offline, the chat says it "will deliver when they're back."
* **One machine at a time.** If your seat is live on another machine, Team settings offers **Use it here**.
* **Billing is shared.** If the team's billing stops, "the network is off for everyone in it," and nothing on any machine is lost.
* **A Cloud Office on any seat.** The add on sits "On top of the Teams seat" and runs your team's agents around the clock. See [the Cloud Office](/blog/munder-difflin-cloud-office/).

Each seat also gets the remote office, so a teammate can hand their office work from Claude or ChatGPT; see [the MCP guide](/blog/connect-munder-difflin-to-ai-with-mcp/).
