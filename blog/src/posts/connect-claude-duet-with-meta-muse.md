---
title: "How to Connect Claude Duet with Meta Muse"
seoTitle: "Connect Claude Duet with Meta Muse Through One Office"
description: "Claude Duet and Meta Muse don't connect directly. Add one Munder Difflin office to Claude, ask Muse to add it too, and share work if Muse accepts it."
date: 2026-12-22
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect claude duet with meta muse"
secondaryKeywords: ["claude duet meta muse", "claude duet custom connector", "claude duet mcp", "muse connectors"]
tags: ["Guides", "MCP", "Claude Duet", "Meta Muse", "Integrations"]
faq:
  - q: "Can Claude Duet talk to Meta Muse directly?"
    a: "No. Each app connects to the same Munder Difflin office instead, Muse only if it accepts the address. One hands a task to an office agent, and the other searches the office for the result."
  - q: "Where do I add the office for Claude Duet?"
    a: "In Claude, as a custom connector. Anthropic says the connectors you've set up in Claude are there in Duet from your first message."
  - q: "Which Claude plans include Claude Duet?"
    a: "Anthropic lists Pro, Max, Ultra and Team plans in supported countries, with Enterprise by private beta request. It isn't on Free. Checked 22 Dec 2026."
  - q: "What if Muse can't create a connector for the office?"
    a: "Meta doesn't document a field for an MCP address. Let Claude Duet do both halves of the job, or read the card on the board in the office on your computer."
  - q: "Does the office need to stay on?"
    a: "For searches, no, if you turned on the cloud copy: it answers and says when it was synced. A hand off waits up to 7 days for your computer, or on Max can go to your Cloud Office."
---

Claude Duet and Meta Muse don't connect to each other. Add your Munder Difflin office address to Claude as a custom connector, which Duet carries, and ask Muse to create one for the same address. One app hands work to an office agent; the other finds the result there, if Muse accepts the address. Checked 22 Dec 2026.

[Munder Difflin](https://harnessmd.com/download?src=connect-claude-duet-with-meta-muse&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting an AI app needs a Pro licence, on trial or paid, and the free monthly allowance does not cover it.

## Why do Claude Duet and Meta Muse need a middle?

Because they have no link to each other, and your office gives them shared ground.

Your office sits between the two apps with its memory, its board and its agents, and each app adds the same address:

```text
https://mcp.harnessmd.com/mcp
```

Each app that accepts the address signs in once with your Munder Difflin account. The office agents run on their own sign ins too: one can run Codex on your ChatGPT plan, another Claude Code on your Claude plan. A task from either app lands on one board, and the result stays there for the other app.

## How does the office get into Claude Duet?

You add it to Claude, and Duet brings it along.

[Anthropic's Duet help page](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet), read 22 Dec 2026, says "the memory, skills, and connectors you've set up in Claude are there from your first message." It doesn't mention custom MCP connectors by name, so add the office in Claude first:

1. On Pro or Max, open the connectors page in Claude in a browser and click **+ Add**, then **Add custom connector**.
2. Paste the address, click **Continue** and check the name.
3. Click **Add** and sign in with your Munder Difflin account. On Team or Enterprise, an Owner adds it under **Organization settings**, **Connectors**: **Add**, hover **Custom**, select **Web**, then each member connects it.

See [Anthropic's custom connector page](https://support.claude.com/en/articles/11175166) or our [Claude guide](/blog/connect-munder-difflin-to-claude/). Then ask Duet: "What is my Munder Difflin office status?"

As of 22 Dec 2026, Duet runs on Pro, Max, Ultra and Team plans in supported countries, with Enterprise by private beta request, and not on Free. On Team, it also has to be on for your organization, which an owner controls. See [what Claude Duet is](/blog/what-is-claude-duet/).

<figure class="mg" data-scene="carryover"><img src="/blog/assets/media/connect-claude-duet-with-meta-muse/carryover.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A card labelled Munder Difflin slides into a tray labelled Connectors inside a window labelled Claude. The tray lifts out and settles into a second window labelled Claude Duet, with the card still in it."><figcaption>Add the office once in Claude. Anthropic says connectors set up there are in Duet.</figcaption></figure>

## How do you add the office to Meta Muse?

Ask Muse to create a custom connector, then see whether it accepts the address.

Listed services live under **Settings**, then **Connectors**, and Munder Difflin isn't listed. [Meta's help page](https://www.meta.com/help/artificial-intelligence/1687253048996149/), read 22 Dec 2026, says that for a service not on the list "you can ask Muse to create a Custom Connector." So in a Muse chat, paste the address with: "Create a custom connector for my Munder Difflin office at this MCP address." Meta doesn't document a field for an MCP address or confirm this connection. If Muse accepts the address, sign in and ask for office status.

Meta warns it "doesn't review custom connectors or how they use your information, so grant access with caution". You can disconnect it in **Settings** under **Connectors** at any time.

## Which office setting do both apps share?

One setting, **What AI tools may do**, covers Claude Duet and Muse alike.

Find it in Munder Difflin under **Integrations**, then the **AI tools** tab. It starts on **Search and read**, which lets an app search and see status but not start work. Pick **Read and hand off work** so either app can hand a task to the agent it names.

You can stack checks. Turn on **Ask me before each hand off** and each one waits in your Inbox. [Anthropic says](https://claude.com/resources/articles/claude-duet) Duet "checks with you before it acts on your behalf". Meta says that by default Muse won't take many important actions, such as sending an email, without your approval.

## What does a client brief look like end to end?

Here Tomás, a consultant, needs a brief before a Thursday meeting with a regional bakery chain.

Tomás saves the client's last two annual reports and their own call notes in a folder called `bakery`. In Munder Difflin they press **Add an agent**, name the agent Wren, choose **Codex · GPT** as the engine and give Wren the folder. Wren runs on Tomás's ChatGPT plan. On Monday, Tomás writes in Claude Duet:

> Use Munder Difflin to hand this to Wren. Read the two annual reports and my call notes in the bakery folder. Write a one page brief: five changes since last year, three questions for Thursday, and the page number behind every figure. Mark anything you can't find as unknown. Don't email anyone.

Duet may check with Tomás first, the task lands on the board, and Wren works on Tomás's Mac. On Thursday, waiting at the airport, Tomás asks Muse on their phone: "Search my Munder Difflin office for Wren's bakery brief and give me the three questions." If Muse accepted the address and Tomás turned on the cloud copy, that copy answers with the Mac shut and says when it was synced.

If Muse accepts the address, it works in reverse too: start in Muse, read the result in Duet.

<figure class="mg" data-scene="dossier"><img src="/blog/assets/media/connect-claude-duet-with-meta-muse/dossier.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A folder labelled bakery, holding two annual reports and call notes, slides to a desk labelled Wren, Codex. A single sheet labelled Client brief comes out with three lines: Five changes, Three questions, Page numbers. The sheet moves toward a phone labelled Meta Muse and stops at a sign reading If Muse accepts the address."><figcaption>Duet sends the job, Wren writes the brief, and Muse can find it on Thursday if it accepts the address.</figcaption></figure>

## What if Muse can't reach the office?

Then let Claude Duet do both halves, or read the card in the office itself.

The brief lands on the board either way. A hand off sent while the Mac is off waits up to 7 days, then expires. On Max it can go to your [Cloud Office](/blog/munder-difflin-cloud-office/), which the [pricing page](https://harnessmd.com/pricing), checked 22 Dec 2026, calls "a computer of your own that keeps your agents working while yours is off".

The relay reads a search and its results in passing, as plain text, so client figures in the brief pass through it when Muse asks. A hand off is sealed to your computer's key while it waits.

<figure class="mg" data-scene="detour"><img src="/blog/assets/media/connect-claude-duet-with-meta-muse/detour.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A path from a phone labelled Meta Muse reaches a sign reading If Muse accepts the address and waits. A second path from a window labelled Claude Duet runs straight to a board labelled Your office, where a card labelled Client brief lights up."><figcaption>If Muse can't connect, Duet alone still reaches the brief.</figcaption></figure>

Grok Bot can join the same office: see [connect Grok Bot with Meta Muse](/blog/connect-grok-bot-with-meta-muse/) and [all three together](/blog/connect-claude-duet-grok-bot-and-meta-muse/). The [MCP guide](/blog/connect-munder-difflin-to-ai-with-mcp/) covers every app, and the [install guide](/blog/how-to-install-and-use-munder-difflin/) sets the office up.

In [Munder Difflin](https://harnessmd.com/download?src=connect-claude-duet-with-meta-muse&cta=end), the office agents run engines such as Claude Code, Codex or Grok on your own sign ins and subscriptions, so each app you connect reaches a whole team.

## Sources

- [Get started with Claude Duet](https://support.claude.com/en/articles/17631495-get-started-with-claude-duet), Anthropic, read 22 Dec 2026
- [Custom connectors in Claude](https://support.claude.com/en/articles/11175166), Anthropic, read 22 Dec 2026
- [Claude Duet launch post](https://claude.com/resources/articles/claude-duet), Anthropic, read 22 Dec 2026
- [How Muse works with Connectors](https://www.meta.com/help/artificial-intelligence/1687253048996149/), Meta, read 22 Dec 2026
- [Munder Difflin pricing](https://harnessmd.com/pricing), read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/connect-claude-duet-with-meta-muse/motion.css"><script defer src="/blog/assets/media/connect-claude-duet-with-meta-muse/motion.js"></script>
