---
title: "How to Connect Meta Muse to Codex"
description: "Give a Codex agent a spreadsheet check from Meta Muse. See where to sign in, how to approve the task and what to do if Muse can’t use the MCP address."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect meta muse to codex"
secondaryKeywords: ["codex from muse", "meta muse custom connector", "codex chatgpt sign in"]
tags: ["Guides", "Codex", "MCP", "Integrations"]
faq:
  - q: "Do my ChatGPT and office email addresses have to match?"
    a: "They can differ. Use the account from your desktop office when the connector asks you to sign in to Munder Difflin."
  - q: "Should I paste my OpenAI key into Muse?"
    a: "Keep it out of chat. Sign in to Codex on your computer and give Muse only the public office address."
  - q: "Can I check a local spreadsheet with Search and read?"
    a: "Search can find an existing office report. Reading a new export in your project folder requires an agent task."
---

To connect Meta Muse to Codex, ask Muse for a custom connector to your office, then name the agent who runs Codex. Meta documents custom connectors but doesn’t say whether Muse accepts this Model Context Protocol (MCP) address. If it does, the agent’s answer comes back to chat.

[Munder Difflin](https://harnessmd.com/download?src=connect-meta-muse-to-codex&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You need a Munder Difflin Pro licence, on trial or paid, to connect an AI app. The free monthly allowance excludes that connection.

## Which account goes where?

Sign in to Codex on the computer that holds your files. Use your office account when you connect Muse.

1. [Install the Codex command line tool](/blog/how-to-install-codex-cli/) and run `codex`. Pick **Sign in with ChatGPT** and use your own account with Codex access.
2. In your [desktop office](/blog/your-first-hour-with-munder-difflin/), press **Add an agent**. Call them Lee, select Codex as the engine and choose the folder with your exports.
3. Send Muse the message below. If it offers the office sign in, use the same Munder Difflin account you used in step two.

```text
Create a custom connector for Munder Difflin.
Can you connect to its MCP server at https://mcp.harnessmd.com/mcp?
```

[Meta’s instructions](https://www.meta.com/help/artificial-intelligence/1687253048996149/), checked 19 Dec 2026, say to ask Muse in chat for a connector missing from the list. The prompts may vary. If Muse wants details about a different kind of service and can’t use MCP, stop there. You can give Lee the same job in Munder Difflin.

Before involving Muse, ask Lee in the office to list just the column names in each file. Check for a spelling change such as `order_number` in place of `order_id`. If the headings differ, give Lee the name from each side. A join on the wrong column can make every shipment appear to be missing.

<figure class="mg" data-scene="accounts"><img src="/blog/assets/media/connect-meta-muse-to-codex/accounts.png" width="1600" height="800" loading="lazy" decoding="async" alt="Two keys align with the ChatGPT sign in for Codex and the office sign in for the connector."><figcaption>Sign in to Codex where the files live. The connector needs the account that selects your office.</figcaption></figure>

[OpenAI’s sign in guide](https://developers.openai.com/codex/auth/), read the same day, explains a surprise if you also use Codex in your editor. The terminal and editor extension share saved login details. Signing out of one means you’ll need to sign in again to use the other. Check that before rebuilding the Muse connector.

## Can you use the Codex thread already on your laptop?

Use [Remote in the ChatGPT mobile app](https://developers.openai.com/blog/mastering-codex-remote-for-engineering) to steer work already running on a connected computer. That makes sense if you want to review a change in the thread where you requested it.

The office route gives Lee a separate task on your board. Muse doesn’t attach to the Codex session you have open. It’s a good fit for a question that starts with two files and ends with a number.

## How do you ask Codex to reconcile two exports?

Give Lee the column that identifies each order and a rule for handling duplicates. Put sample copies of the two files in Lee’s folder. Leave out customer names and addresses.

In **Integrations**, open **AI tools** and find **What AI tools may do**. A new office starts on **Search and read**. Choose **Read and hand off work**. Switch on **Ask me before each hand off**, which starts off, to check the filenames in your Inbox before Lee starts.

> Muse, hand this to Lee through Munder Difflin. Compare orders.csv with shipments.csv using order_id as text. Count distinct orders with no shipment. Report duplicate IDs in each file separately and flag blank IDs. Return the counts here. Leave both files untouched.

<figure class="mg" data-scene="orders"><img src="/blog/assets/media/connect-meta-muse-to-codex/orders.png" width="1600" height="800" loading="lazy" decoding="async" alt="Two copies of 007 match one shipment while 008 has no match."><figcaption>Two rows for order 007 still refer to one order. Only 008 needs a shipment in this sample.</figcaption></figure>

Try a tiny example first. Put 007, 007 and 008 in the orders file and 007 in shipments. You should get one missing order, 008. Counting rows gives you three orders. Somewhere a warehouse just found an extra box.

Now change the shipment ID to 7. If leading zeroes matter in your system, you should see two missing orders. A count of one suggests the comparison treated the IDs as numbers. Ask Lee to show how they read the column.

## Where did the answer go?

Check the board for Lee’s task. If it’s missing, review the approval choices in Muse Settings and your office Inbox. Muse asks for approval before many important actions by default. Meta doesn’t review custom connectors. The office relay can read searches and results in passing.

<figure class="mg" data-scene="counts"><img src="/blog/assets/media/connect-meta-muse-to-codex/counts.png" width="1600" height="800" loading="lazy" decoding="async" alt="A sample report counts one missing order, one repeated order ID and zero blank IDs."><figcaption>Ask for separate counts so a duplicate can’t cancel out a missing shipment.</figcaption></figure>

Local work needs your computer on. While it’s off, tasks wait up to seven days. You can also send them to your Cloud Office on Max. As of 19 Dec 2026, the [Max plan](https://harnessmd.com/pricing) includes “a computer of your own that keeps your agents working while yours is off”. Check that the files are there first. See [how the office handles requests](/blog/connect-munder-difflin-to-ai-with-mcp/) or [compare other MCP connectors](../mcp-connectors/).

<link rel="stylesheet" href="/blog/assets/media/connect-meta-muse-to-codex/motion.css"><script defer src="/blog/assets/media/connect-meta-muse-to-codex/motion.js"></script>
