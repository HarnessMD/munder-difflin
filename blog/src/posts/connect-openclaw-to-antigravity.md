---
title: "How to Connect OpenClaw (Clawdbot) to Antigravity"
description: "Connect OpenClaw to Google Antigravity through MCP, check event registrations on your computer and learn when to run Antigravity inside OpenClaw instead."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "openclaw antigravity"
secondaryKeywords: ["connect openclaw to antigravity", "clawdbot antigravity", "openclaw mcp", "antigravity mcp"]
tags: ["Guides", "MCP", "Integrations", "Antigravity"]
faq:
  - q: "Do I put the office URL in Antigravity settings?"
    a: "Add it in OpenClaw. Antigravity runs the agent that receives the job in your office."
  - q: "Can I send just the file name from my phone?"
    a: "Yes, if the file is already in the folder your agent can read. Give the agent the exact file name and say what counts as a match."
  - q: "Will changing Gemini models give me a fresh quota?"
    a: "Models in the same group share limits. Check the group in the Antigravity usage panel before switching."
---

To connect OpenClaw to Google Antigravity, give an office agent access to your working folder and choose Antigravity as their engine. Add the office address to OpenClaw using the Model Context Protocol (MCP). Send a task from chat and get the result there. This leaves your open Antigravity session untouched.

[Munder Difflin](https://harnessmd.com/download?src=connect-openclaw-to-antigravity&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Connecting OpenClaw takes a Pro licence, on trial or paid. The free monthly allowance does not include connections to AI apps.

## Where do I sign in to Antigravity?

Sign in on the computer that holds the files. For an event list, start with a copy of the registration export in a folder of its own.

1. Install [Google Antigravity](/blog/what-is-google-antigravity/) and sign in to its [command line interface](https://antigravity.google/docs/install/?tab=cli) with your own Google account. Check that you can select a model on your plan.
2. In [Munder Difflin](/blog/your-first-hour-with-munder-difflin/), open **Agents** and press **Add an agent**. Call the agent **Rowan**. Set the role to event coordinator and the goal to finding registration mistakes. Select the export folder, set **Provider** to **Antigravity**, choose a model and press **Add agent**.
3. Go to **Integrations**, then **AI tools**. In **What AI tools may do**, switch from the default **Search only** to **Search and hand off work**. For a guest list, turn on **Ask me before each hand off**. It starts off. With it on, you review each job in your Inbox.

<figure class="mg" data-scene="setup"><img src="/blog/assets/media/connect-openclaw-to-antigravity/setup.png" width="1600" height="1200" loading="lazy" decoding="async" alt="A Google account supplies Antigravity to an agent in the office."><figcaption>Sign in to Google where the agent works. OpenClaw signs in to the office separately.</figcaption></figure>

## Where does the MCP address go?

Enter it in the terminal where you run OpenClaw, [formerly Clawdbot](https://docs.openclaw.ai/lore). OpenClaw is the client talking to the office.

```sh
openclaw mcp add office --url https://mcp.harnessmd.com/mcp --transport streamable-http --auth oauth --no-probe
openclaw mcp login office
```

Finish the browser sign in with your Munder Difflin account. The [OpenClaw sign in guide](https://docs.openclaw.ai/cli/mcp/transports) says the default login is shared. If other people use that Gateway, consider who can ask it to call your office before connecting a real guest list.

For OpenClaw chats running on Codex, `openclaw mcp configure office --approval prompt` asks before every call to the office server. Rowan’s Antigravity permissions stay the same.

Ask OpenClaw “What is my Munder Difflin office status?” If the tools are missing, send a new message after sign in. Run `openclaw mcp doctor office` for a local check. A running Gateway requires `--no-probe` when you add the server. For a [live check](https://docs.openclaw.ai/cli/mcp/registry), stop the Gateway, run `openclaw mcp doctor office --probe` and start it again.

## How do I check for duplicate registrations without posting the guest list?

Ask Rowan to return ticket numbers alone. Try a small example first. Save this as `registrations.csv` in the folder you chose.

```csv
ticket_id,email,workshop
108,guest@example.org,Pottery
109,guest@example.org,Printing
110,guest@example.org,Pottery
```

Send this message in OpenClaw.

> Ask Rowan in my Munder Difflin office to review registrations.csv in their folder. Group rows by email and workshop together. Ignore spaces at either end and differences in case. Return only the ticket numbers in each possible duplicate group. Leave the file intact and contact nobody.

<figure class="mg" data-scene="job"><img src="/blog/assets/media/connect-openclaw-to-antigravity/job.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Tickets 108 and 110 match while ticket 109 belongs to another workshop."><figcaption>One person can attend two workshops. Match both columns before flagging a pair.</figcaption></figure>

Expect one pair, 108 and 110. Ticket 109 gets its owner into Printing. Even a very keen potter deserves a second hobby.

For a second check, change the workshop on ticket 110 to Music and save the file. Ask Rowan to read it again. The answer should now be empty. If the old pair comes back, check the folder and file name in the task before you trust a larger export.

Check the pair against the booking record before cancelling anything. A family might use one email address for two seats. The [office relay](/blog/connect-munder-difflin-to-ai-with-mcp/) can read searches and their results in passing. Keep names and addresses out of search requests.

## What if Rowan stops halfway through the list?

Check the computer and the model allowance separately. A local hand off needs the computer on. It can wait up to seven days while the machine is off. On Max you can send the job to a Cloud Office if the export is available there.

In Antigravity, run `/usage`. [Google’s quota panel](https://antigravity.google/docs/cli/commands/usage/) shows limits shared by models in each group over five hours and over a week. Switching within a group draws on the same allowance.

<figure class="mg" data-scene="check"><img src="/blog/assets/media/connect-openclaw-to-antigravity/check.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Antigravity shows a five hour window and a weekly window for a model group."><figcaption>Check both windows for the group your agent uses.</figcaption></figure>

## Can OpenClaw run Antigravity directly?

Yes. For one conversation on the Gateway machine, use [Antigravity in native chat](https://docs.openclaw.ai/tools/acp-agents-setup#google-antigravity-in-native-chat). OpenClaw documents `agy acp` with Antigravity version 1.5 or later. Sign in as the user running the Gateway and choose an `acp-antigravity/` model. That route suits a file already on that machine.

Pick Rowan if the export lives on a different computer and you want someone to approve each job. Compare [MCP connectors](../mcp-connectors/) for other chat apps.

Documentation checked 19 Dec 2026. Google and OpenClaw have no affiliation with Munder Difflin.

<link rel="stylesheet" href="/blog/assets/media/connect-openclaw-to-antigravity/motion.css"><script defer src="/blog/assets/media/connect-openclaw-to-antigravity/motion.js"></script>
