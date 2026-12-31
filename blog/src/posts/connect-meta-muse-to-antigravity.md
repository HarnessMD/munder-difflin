---
title: "How to Connect Meta Muse to Antigravity"
description: "Ask Meta Muse to send a writing task to an Antigravity agent. Set up agy, check the office permissions and see where the draft comes back."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "connect meta muse to antigravity"
secondaryKeywords: ["google antigravity agy", "meta muse connectors", "antigravity mcp"]
tags: ["Guides", "Antigravity", "MCP", "Integrations"]
faq:
  - q: "Do I need to keep the Antigravity editor open?"
    a: "The office agent runs through agy, the command line tool. Keep the computer hosting the local office on and the agent signed in."
  - q: "Can Muse send the draft to my editor window?"
    a: "This route returns an answer to chat. Ask for a file in the project folder if you want to open it in your editor."
  - q: "Does disconnecting Muse erase my draft from chat?"
    a: "Don’t count on it. Meta says information from a connector can remain in conversation history and memories after you disconnect."
---

To connect Meta Muse to Antigravity, run an office agent on Google’s Antigravity command line tool, `agy`. Ask Muse for a custom connector to the office’s Model Context Protocol (MCP) address. Meta doesn’t specify whether that address will work. If Muse accepts it and you authorize access, you can request a draft from chat.

[Munder Difflin](https://harnessmd.com/download?src=connect-meta-muse-to-antigravity&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. To connect Muse you’ll need a trial or paid Munder Difflin Pro licence. The free monthly allowance doesn’t include AI connections.

## How do you get Antigravity ready?

Start `agy` once on the computer with your source documents.

1. Follow [Google’s Antigravity CLI instructions](https://github.com/google-antigravity/antigravity-cli) to install the tool. Run `agy` in a terminal. It checks the system keyring for an active session. If it finds none, sign in with your Google account.
2. In Munder Difflin, choose **Add an agent**. Name them Kit, pick Antigravity and give them the folder where you keep approved copy. The [first hour guide](/blog/your-first-hour-with-munder-difflin/) covers adding agents.
3. Ask Muse in chat “Please create a custom connector to Munder Difflin using this MCP address. Can you use it?” Include the following line.

```text
https://mcp.harnessmd.com/mcp
```

If you reach the Munder Difflin sign in, choose the account that owns your office. Google’s login belongs in the engine setup. It doesn’t tell Muse which office to reach.

Give Kit a quick check in the office first. Ask which files they can see and which one contains the newest approved hours. If there are two versions with the same date, choose one yourself. File timestamps can tell you when someone copied a document, but they can’t tell you who signed off on it.

<figure class="mg" data-scene="folder"><img src="/blog/assets/media/connect-meta-muse-to-antigravity/folder.png" width="1600" height="800" loading="lazy" decoding="async" alt="A folder opens to reveal the old notice and the approved hours."><figcaption>The notice supplies the voice. The approved hours supply the facts. Kit needs both documents in reach.</figcaption></figure>

## Why can’t I see an option to add a server?

[Meta’s help page](https://www.meta.com/help/artificial-intelligence/1687253048996149/) describes **Settings** and **Connectors** for services already on the list. For a custom connection, it says Muse walks you through the request in chat. The wording may differ. Meta doesn’t describe an MCP form. Meta doesn’t review custom connectors.

If Muse can’t complete the setup, use `agy` directly in the documents folder. That’s also the shorter route if you want to sit with the draft and edit it. Google supports exporting a terminal session to the Antigravity 2.0 app. A task sent through Muse goes to Kit separately and won’t join your open Antigravity session.

One limit matters for a shared project. Google says preferences and permissions sync both ways between the terminal tool and the graphical app. Check those permissions before changing them for a single job. Both vendor guides were checked 19 Dec 2026.

## What can Kit write from a folder of notes?

Try a short notice about a change in opening hours. Put the old notice and the approved hours in Kit’s folder. Give each file a clear name. A file called `final_final.txt` deserves a quiet retirement.

In the office, go to **Integrations**, **AI tools**, then **What AI tools may do**. Move from the default **Search and read** to **Read and hand off work**. Enable **Ask me before each hand off** if you want to approve the brief in your Inbox. It starts off.

> Muse, send Kit a task through Munder Difflin. Rewrite notice.txt using hours.txt as the authority for dates and times. Keep the notice under 60 words. Quote the supporting lines separately. Flag any missing time zone. Return the draft here without saving or publishing it.

<figure class="mg" data-scene="calendar"><img src="/blog/assets/media/connect-meta-muse-to-antigravity/calendar.png" width="1600" height="800" loading="lazy" decoding="async" alt="A calendar highlights one date while the other Saturdays stay blank."><figcaption>One date in the source should mean one date in the draft. Check the next Saturday before you publish.</figcaption></figure>

Read the lines beside the draft. If the old notice says “every Saturday” and the new hours name just one Saturday, check that Kit kept the date. A temporary change can become a permanent promise in two words.

## What if Muse returns last month’s notice?

Check whether you got an old search result or a new draft. A hand off puts a task on the board. A search can read the cloud copy, if you turned it on, while your computer is off. The relay can read the search and its results in passing.

<figure class="mg" data-scene="proof"><img src="/blog/assets/media/connect-meta-muse-to-antigravity/proof.png" width="1600" height="800" loading="lazy" decoding="async" alt="A magnifying glass passes over matching dates in a sample source and draft."><figcaption>Compare the new wording with the source lines before you reuse the notice.</figcaption></figure>

For a fresh local draft, turn the computer on. Hand offs wait up to seven days. On Max you can choose the Cloud Office instead. It “keeps your agents working while yours is off”, according to the [Max listing](https://harnessmd.com/pricing) on 19 Dec 2026. Check [where the request goes](/blog/connect-munder-difflin-to-ai-with-mcp/) before you send a second copy.

Muse also has approval controls in Settings. It asks before many important actions by default. Review those controls separately from Kit’s permissions. For more on the two ends, see [Google Antigravity](/blog/what-is-google-antigravity/) and [MCP connectors](../mcp-connectors/).

<link rel="stylesheet" href="/blog/assets/media/connect-meta-muse-to-antigravity/motion.css"><script defer src="/blog/assets/media/connect-meta-muse-to-antigravity/motion.js"></script>
