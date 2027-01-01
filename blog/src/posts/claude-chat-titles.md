---
title: "Did Claude Share Your Chat Titles? What Anthropic Says"
seoTitle: "Did Claude Share Your Chat Titles? What Anthropic Says"
description: "Anthropic says it sent Claude chat titles to Sift, a fraud check company, by mistake. Which products and months are affected, what stayed out, and what to do."
date: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude chat titles"
secondaryKeywords: ["claude privacy", "is claude private", "claude sift", "anthropic sift", "anthropic privacy"]
tags: ["Concepts", "Claude", "Anthropic", "Privacy"]
faq:
  - q: "Did Anthropic share my Claude conversations?"
    a: "Anthropic says full conversations were not shared with Sift. But it adds that a title can quote a prompt word for word, and that a link with a prompt already filled in may have carried that prompt in the page address."
  - q: "Does this affect Claude Team and Enterprise?"
    a: "Yes. Anthropic says chat title sharing affected all plans on the web and in Claude Desktop from June 2024 to December 2026. It says no titles went to Sift from Claude for Government or Claude Desktop in third party mode."
  - q: "Is Claude Code affected?"
    a: "In the terminal, no titles were shared, Anthropic says. Claude Code on the web is affected from January to May 2026, and Claude Code in Claude Desktop from January to December 2026."
  - q: "Did Sift train its models on Claude chat titles?"
    a: "Anthropic says Sift has assured it that it does not use this title data to train its models."
  - q: "Is this the same as Umber Finch?"
    a: "No. Umber Finch was a check of the computer that Anthropic built and tested in Claude Desktop in December 2026. Sift is an outside company whose fraud check runs in Claude."
---

Anthropic says it mistakenly sent the titles of Claude chats, projects and artifacts to Sift, a fraud prevention company. Chat title sharing covered all plans on the web and in Claude Desktop from June 2024 to December 2026, except Claude for Government and Desktop in third party mode. Full conversations were not shared, it says. Checked 1 January 2027.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-chat-titles&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What did Anthropic share with Sift?

Three things, according to [Anthropic's notice](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider):

* **Titles** of chats, projects and artifacts. Most chat titles are short summaries that Claude writes. Some quote a prompt word for word, and you can also write your own.
* **Page addresses.** If you opened Claude from a link with a prompt already filled in, the address may have included that prompt.
* **Location, in limited cases.** If you let the phone app use your location, Sift may have collected it. This concerns app versions released between September 2025 and July 2026.

"Sift doesn't need all this data, and we shouldn't have sent it," the notice says.

A title is short, but it can name an illness, a client or a plan. That is why this matters even if no message went along.

<figure class="mg" data-scene="hatboxes"><img src="/blog/assets/media/claude-chat-titles/hatboxes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A shelf holds five closed round hat boxes, each with a paper label. A small agent walks past and its woolly sleeve picks up the labels, one after another, marked titles. It leaves through an open door without noticing. The boxes, marked full conversations, stay shut on the shelf, and a gray cat sits on one. Tapping the scene plays it again."><figcaption>By Anthropic's account, titles went to Sift and full conversations did not.</figcaption></figure>

## Were your chat titles affected?

Look for the way you used Claude. All periods are Anthropic's:

| Where you used Claude | Product affected by chat title sharing? |
| --- | --- |
| Claude on the web and Claude Desktop, all plans | Yes, June 2024 to December 2026 |
| Claude Code in Claude Desktop | Yes, January to December 2026 |
| Claude Code on the web | Yes, January to May 2026 |
| Claude Duet on the web and in Claude Desktop | Yes, September to December 2026 |
| Claude Code in the terminal | No |
| Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry | No |
| Claude for Government, Claude Desktop in third party mode | No |

A "Yes" means titles could have been shared when you used that product. It cannot tell you whether Sift received yours. For the phone apps, see the location warning above.

**If you use the Claude Console,** the site for developers: page addresses there may have included search text, usage filters or the start of a prompt from a shared Playground link. API requests and responses were not shared, Anthropic says.

<figure class="mg" data-scene="caterpillars"><img src="/blog/assets/media/claude-chat-titles/caterpillars.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Four pastel caterpillars of very different length crawl onto a long garden bench and stop, each with a small flag: web and Desktop: 31 months, Code in Desktop: 12, Code on the web: 5, Duet: 4. The longest one keeps coming and gently pushes a gray cat off the end of the bench. Tapping the scene plays it again."><figcaption>How long titles were shared, in months, first and last month included. Periods from Anthropic's notice.</figcaption></figure>

## Has it stopped?

Anthropic says it is fixing the issue for all users, and asks you to do your part: update, refresh and restart (below). It also says Sift is working with it to delete the data "promptly". That is a promise, not yet a report that it is done.

The notice came after David Bellamy, an AI researcher, published a request from their own Mac on 31 December. It was from 11 September and [held a chat title](https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy), but no messages. The head of engineering, Rahul Patil, then apologized and said Anthropic had been too slow to tell users, [HuggingNews](https://huggingnews.com/ai/anthropic-admits-sending-claude-chat-titles-to-fraud-vendor-sift-since-2-e6b2f6ad) reports.

Anthropic is still investigating. It says it will update the notice if it finds more, and is checking what it shares with all its other suppliers.

## What should you do now?

Steps 1 and 2 are Anthropic's. The others are our suggestions:

1. **Refresh every open Claude or Claude Duet tab** in your browser. If you use Claude Desktop, quit it and open it again.
2. **On iOS or Android,** check that your Claude app is version 1.260709 or later. Update it if needed.
3. **Turn off location access if Claude doesn't need it.** On an iPhone, open Settings, then Privacy & Security, then Location Services. If Location Services is on and Claude is listed, tap Claude and choose **Never**. On Android, press and hold the Claude icon. Tap App info, then Permissions, then Location if listed. Choose **Don't allow**.
4. **Review your chat list** at [claude.ai/recents](https://claude.ai/recents) for titles that reveal names, illnesses or money matters. Chats can be renamed or deleted. The list cannot show what Sift received.
5. **At work, tell the person in charge of privacy or security.** Ask before you rename or delete anything. Your company may have to keep records.
6. **On a personal account, give sensitive chats a dull name.** On the web, hover over the chat, click the three dots, then [Rename](https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation). On an iPhone, touch and hold the chat in your chat list and tap **Rename**. On Android, open the chat, tap the three dots at the top right and tap **Rename**. Enter the new name. Neither renaming nor deleting a chat undoes a past transfer.

<figure class="mg" data-scene="dullsign"><img src="/blog/assets/media/claude-chat-titles/dullsign.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person looks at a sign on a bright office door that reads knee trouble. They turn the sign around, and the back reads notes 4. A curious gray cat walks up, reads the new sign, yawns, walks a few steps away and falls asleep. Tapping the scene plays it again."><figcaption>A dull title gives less away from now on. It doesn't undo what was sent.</figcaption></figure>

For work chats, start with your organization's privacy contact. For a personal account, you can write to privacy@anthropic.com to request a copy of your personal data or ask for deletion. Name Sift and chat titles in the message, as [Sulat](https://news.sulat.com/2026/12/31/claude-chat-titles-sift/), a tech news site, suggests. What you are entitled to depends on [where you live](https://www.anthropic.com/legal/privacy).

## Is Claude private, then?

Other companies can handle your data too. Anthropic's [privacy policy](https://www.anthropic.com/legal/privacy) says it may share personal data with service providers to prevent and investigate fraud. Customer agreements govern the content Anthropic handles for business customers. Anthropic says it sent Sift data that Sift didn't need.

Two habits help with any AI chat:

* **Treat the title like the subject line of an email.** Other systems may see it.
* **Leave out what the task doesn't need:** full names, account numbers, diagnoses.

Training is a separate question. See [does Claude train on your data](/blog/does-claude-train-on-your-data/) for the rules by plan and the switch on personal accounts. The December device check is explained in [what Umber Finch is](/blog/what-is-umber-finch/). More plain answers: our [Concepts hub](/blog/topics/concepts/).

[Munder Difflin](https://harnessmd.com/download?src=claude-chat-titles&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Your text still goes to the engine's maker, so its privacy rules apply there too.

## Sources

* Anthropic, [Chat titles and location data erroneously shared](https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider), read 1 Jan 2027
* Anthropic, [Privacy Policy](https://www.anthropic.com/legal/privacy), [Delete or rename a conversation](https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation) and [Use Claude with iOS apps](https://support.claude.com/en/articles/11869619-use-claude-with-ios-apps), read 1 Jan 2027
* Google, [location permissions on Android](https://support.google.com/android/answer/6179507?hl=en), read 1 Jan 2027
* The Next Web, [the published request](https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy), 31 Dec 2026
* Sulat, [how a title gets to Sift](https://news.sulat.com/2026/12/31/claude-chat-titles-sift/), 31 Dec 2026
* HuggingNews, [the notice and the apology](https://huggingnews.com/ai/anthropic-admits-sending-claude-chat-titles-to-fraud-vendor-sift-since-2-e6b2f6ad), 31 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-chat-titles/motion.css"><script defer src="/blog/assets/media/claude-chat-titles/motion.js"></script>
