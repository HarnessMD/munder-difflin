---
title: "How to Connect OpenClaw (Clawdbot) to Claude Code"
description: "Connect OpenClaw to Claude Code through your office, send a policy review from chat, or choose Remote Control to continue a session you already have."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "openclaw claude code"
secondaryKeywords: ["connect openclaw to claude code", "clawdbot claude code", "openclaw mcp", "claude code mcp"]
tags: ["Guides", "MCP", "Integrations", "Claude Code"]
faq:
  - q: "Can Clawdbot resume the Claude Code conversation on my laptop?"
    a: "An office hand off starts work with the agent you name. Use Remote Control from that conversation if you need its history."
  - q: "Does Claude Pro include the office connector?"
    a: "Claude Pro covers eligible Claude Code use. The office needs its own Munder Difflin Pro trial or paid licence."
  - q: "Why did my policy question return an old answer?"
    a: "Look at which copy answered and when it synced. Ask for a new comparison of the files on disk if you need the current wording."
---

To connect OpenClaw to Claude Code, add your office as a Model Context Protocol (MCP) server in OpenClaw. Sign in and send a job to a named agent running Claude Code on your computer. The result comes back to chat. Your open terminal conversation stays separate.

[Munder Difflin](https://harnessmd.com/download?src=connect-openclaw-to-claude-code&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting an AI app requires a Pro licence, paid or on trial. The free monthly allowance excludes this connection.

## How do I give OpenClaw a Claude Code reviewer?

Start with the folder you want reviewed. Say your shop has a returns policy and a set of replies for support. Put copies of both in one folder and leave customer messages out.

1. Sign in to Claude Code on that computer with your own Claude plan. On Pro, [Anthropic counts Claude and Claude Code usage together](https://support.claude.com/en/articles/11145838). A long review draws on the same allowance as your chats.
2. In [your office](/blog/your-first-hour-with-munder-difflin/), open **Agents**, then **Add an agent**. Name the agent **Quinn**, give them the role of policy reviewer and set the goal to finding conflicting promises. Choose the folder, **Claude Code** under **Provider** and a model. Press **Add agent**.
3. Open **Integrations**, then **AI tools**. Under **What AI tools may do**, change **Search and read**, the initial setting, to **Read and hand off work**. Switch on **Ask me before each hand off** if you want to approve the brief in your Inbox. It starts off.

In a terminal on the machine running OpenClaw, save the address under the name `office`. Use the same account that runs the Gateway.

```sh
openclaw mcp add office --url https://mcp.harnessmd.com/mcp --transport streamable-http --auth oauth --no-probe
openclaw mcp login office
```

Choose your office account on the sign in page. OpenClaw used to be called Clawdbot before the [move through Moltbot to OpenClaw](https://docs.openclaw.ai/lore). Use the current command even if your old setup notes say Clawdbot.

If OpenClaw itself uses the Codex runtime, run `openclaw mcp configure office --approval prompt` to confirm each call to this server. Quinn still runs Claude Code.

<figure class="mg" data-scene="setup"><img src="/blog/assets/media/connect-openclaw-to-claude-code/setup.png" width="1600" height="1200" loading="lazy" decoding="async" alt="An OpenClaw request goes through the office to a Claude Code agent."><figcaption>Name the reviewer in the message so the office knows who should read the files.</figcaption></figure>

## How can I tell whether the reviewer has the right files?

Ask for two short quotes and their locations. For example, put “within 14 days of purchase” in `returns.txt` and “within 14 days of delivery” in `replies.txt`. Then send this in OpenClaw.

> Hand this to Quinn in my Munder Difflin office. Read returns.txt and replies.txt. Quote the refund deadline in each with its file name and line number. A parcel bought on 1 June arrived on 6 June. Would a request on 18 June qualify under each rule? Leave both files alone.

June 18 falls 17 days after purchase and 12 after delivery. A useful answer says the policy rules it out and the reply allows it. “Both say 14 days” is how a ticket gets a sequel.

<figure class="mg" data-scene="job"><img src="/blog/assets/media/connect-openclaw-to-claude-code/job.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Two refund clauses start the same fourteen days on different dates."><figcaption>The number matches. The date that starts the clock does all the work.</figcaption></figure>

## Why can OpenClaw search but Quinn gets no task?

Search works on a fresh installation before you allow any work. Check the [office permissions](/blog/connect-munder-difflin-to-ai-with-mcp/) and the Inbox first. Look for the task on your board before you send it again. The relay can read a search and its results in passing, so keep private details out of search questions.

If OpenClaw cannot see the office at all, run `openclaw mcp doctor office`. The [registry guide](https://docs.openclaw.ai/cli/mcp/registry) explains why the add command skips the live check while the Gateway runs. For a live test, stop the Gateway when idle, run `openclaw mcp doctor office --probe`, then start the Gateway again. A tool list proves the server answered. It tells you nothing about which files Quinn can read.

Keep the office computer on for the review. With it off, a hand off waits up to seven days before it expires. Max can route the job to your Cloud Office instead. Put the two documents there first.

## When should I use Claude Code directly?

Use [Remote Control](https://code.claude.com/docs/en/remote-control) to pick up an existing local conversation from your phone. Run `/remote-control` in that session and leave it running. This route needs a supported Claude subscription. An application programming interface (API) key alone cannot start it.

For a fresh Claude Code session in OpenClaw itself, use its [Agent Client Protocol support](https://docs.openclaw.ai/tools/acp-agents) with the acpx plugin configured for Claude. That suits a single conversation where you want to steer the work yourself.

<figure class="mg" data-scene="check"><img src="/blog/assets/media/connect-openclaw-to-claude-code/check.png" width="1600" height="1200" loading="lazy" decoding="async" alt="One path continues an open conversation and another sends a new office task."><figcaption>Keep the conversation with Remote Control or give the office a fresh brief.</figcaption></figure>

Choose Quinn when a teammate needs the same folder, review instructions and board record for the next revision of your returns policy. For more ways to reach that office, compare [MCP connectors](../mcp-connectors/). For commands inside the session, see [how to use Claude Code](/blog/how-to-use-claude-code/).

These instructions follow documentation checked on 19 Dec 2026. Munder Difflin is independent of Anthropic and OpenClaw.

<link rel="stylesheet" href="/blog/assets/media/connect-openclaw-to-claude-code/motion.css"><script defer src="/blog/assets/media/connect-openclaw-to-claude-code/motion.js"></script>
