---
title: "How to Connect Grok Bot to Codex"
description: "Connect Grok Bot to a local Codex agent, check the sign in and compare two exports without sending your customer list through chat."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect grok bot to codex"
secondaryKeywords: ["grok bot codex", "grok bot mcp connector", "codex local files"]
tags: ["Guides", "MCP", "Codex", "Integrations"]
faq:
  - q: "Does signing in with ChatGPT also connect Grok Bot?"
    a: "That signs Codex in on your computer. Grok Bot still needs the office connector and its own permission to send work."
  - q: "Can Codex compare exports I left on my laptop?"
    a: "Yes, if the agent has access to the files and the laptop is on. Choose their folder when you add the agent."
  - q: "Can I ask Grok Bot to add the office by URL?"
    a: "Yes. Give the Bot the server address and ask it to add an MCP server. Complete the account sign in yourself."
---

To connect Grok Bot to Codex, point a custom connector at `https://mcp.harnessmd.com/mcp`. Sign in to [Munder Difflin](https://harnessmd.com/download?src=connect-grok-bot-to-codex&cta=intro), enable hand offs and tell the Bot which Codex agent should take the job. The agent works on your computer and returns an answer to the chat.

Munder Difflin is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You need a trial or paid Pro licence for the connector. The free monthly allowance does not cover it.

## Which sign in does Grok Bot need?

Use your office account when the connector opens the sign in page. Save your ChatGPT login for Codex.

1. In the Grok Bot desktop app open **Connect apps**. Scroll to **Add a custom connector**.
2. Fill in **Name** with **Munder Difflin**. For **Type** pick **Remote HTTPS**. Paste `https://mcp.harnessmd.com/mcp` into **Server URL**.
3. Leave Client ID empty. Click **Add plugin**, complete sign in and ask the Bot for the status of your office in a new message.

If you prefer chat, [xAI’s instructions](https://docs.x.ai/grok-bot/computer-and-apps.md) also let you ask the Bot to add the server by address. A team policy can block either route. If you use Grok in a browser at grok.com/connectors, follow the [Grok guide](/blog/connect-munder-difflin-to-grok/) instead.

<figure class="mg" data-scene="accounts"><img src="/blog/assets/media/connect-grok-bot-to-codex/accounts.png" width="1600" height="900" loading="lazy" decoding="async" alt="Two keys turn beside the office account and the local Codex login."><figcaption>Use the office account in Grok Bot and ChatGPT for Codex.</figcaption></figure>

## How do I give Codex the right files?

Put copies of the two exports in a new folder and assign that folder to the agent. For a first pass, keep just the order number and total in cents. Leave names, addresses and payment details out of both copies.

Install the [Codex command line tool](https://developers.openai.com/codex/cli/) and open the folder in your terminal. Run `codex` and choose **Sign in with ChatGPT** using your own account. [OpenAI’s authentication guide](https://developers.openai.com/codex/auth/) says local clients also accept a key, while Codex cloud requires ChatGPT sign in.

In your [desktop office](/blog/your-first-hour-with-munder-difflin/), select **Agents**, **Add an agent**. Set **Name** to **Tally**, **Provider** to **Codex** and **Folder** to the folder with both copies. Give Tally the role of comparing exports and the goal of explaining every difference in cents. Choose **Add agent**.

The connector puts a new task for Tally on your office board. It cannot join the Codex session you opened to sign in. For a comparison you run every Friday from a script, [OpenAI’s `codex exec`](https://developers.openai.com/codex/noninteractive/) can take a prompt directly. Run the script inside a Git repository. For a quick file count, Grok Bot itself can ask to run a local command. Keep **Ask every time** under **Settings**, **Computer** to inspect it first.

## Can I approve each comparison?

Yes. In the office, go to **Integrations**, **AI tools**, **What AI tools may do**. Change the default **Search and read** to **Read and hand off work**. Turn on **Ask me before each hand off**, which starts off. Review Tally’s name and the file names in the Inbox before approving.

Grok Bot has its own [review settings](https://docs.x.ai/grok-bot/security/approvals-and-auto-review.md). Under **Settings**, **General**, **Auto-review**, you can add rules for risky calls. Automatic review starts on and can approve a call itself. An empty Inbox after you send a request is a reason to look back in chat for a pending approval.

<figure class="mg" data-scene="files"><img src="/blog/assets/media/connect-grok-bot-to-codex/files.png" width="1600" height="900" loading="lazy" decoding="async" alt="Two paper exports settle inside a mint folder labelled Tally."><figcaption>Start with copies that contain just two columns.</figcaption></figure>

## What do I ask Codex to check?

Ask for duplicate order numbers before totals. A spreadsheet can balance beautifully with one sale counted twice and another missing.

> Give Tally in my Munder Difflin office this job. Compare `shop.csv` and `ledger.csv` by `order_id`. Treat order identifiers (IDs) as text. Flag blank or repeated IDs first and stop if you find any. Otherwise count IDs found only in each file and list mismatched totals for shared IDs. Return counts and the difference in cents for each mismatch. Keep both files unchanged.

<figure class="mg" data-scene="delta"><img src="/blog/assets/media/connect-grok-bot-to-codex/delta.png" width="1600" height="900" loading="lazy" decoding="async" alt="Two bars for the same order highlight a difference of fifty cents."><figcaption>Match the ID before you compare the amounts.</figcaption></figure>

Try three invented orders first. Put 001 and 002 in the shop file, 002 and 003 in the ledger. Give 002 a shop total of 950 cents and a ledger total of 900. Expect one order unique to each file and a difference of 50 cents on the shared order. If the reply says two orders matched, ask which column Tally used.

For a second check, copy the row for 002 to the bottom of the ledger. This time the answer should stop at the repeated ID. If you get another total, ask Tally to show the duplicate count before trying a real export. Keep the original files outside the test folder so the agent has only one pair to compare.

The computer must be on. Jobs can wait up to seven days while it is off. Max can route work to a Cloud Office, but check where those copies live first.

The relay can read a search and its results in passing. See [office permissions](/blog/connect-munder-difflin-to-ai-with-mcp/) before searching for real orders. The [MCP connector guide](../mcp-connectors/) compares other ways to bring data into chat. The office sign in settings, checked on 19 Dec 2026, list a registration address that lets Grok Bot register itself.

<link rel="stylesheet" href="/blog/assets/media/connect-grok-bot-to-codex/motion.css"><script defer src="/blog/assets/media/connect-grok-bot-to-codex/motion.js"></script>
