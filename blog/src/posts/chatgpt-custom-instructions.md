---
title: "ChatGPT Custom Instructions: What to Write, With Examples"
seoTitle: "ChatGPT Custom Instructions: What to Write, With Examples"
description: "Write ChatGPT custom instructions in three short blocks: who you are, how to answer, what never to do. Copy the template, see a real before and after."
date: 2026-12-18
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "chatgpt custom instructions"
secondaryKeywords: ["chatgpt custom instructions examples", "best chatgpt custom instructions", "chatgpt custom instructions template", "how to use chatgpt custom instructions", "chatgpt custom instructions character limit"]
tags: ["Guides", "AI Agents"]
faq:
  - q: "Where do I find custom instructions in ChatGPT?"
    a: "On the web and desktop: Settings, Personalization, then Custom instructions, ChatGPT. Type in the ChatGPT instructions field and select Save. On iOS and Android: Settings, Customize ChatGPT, with Enable customization switched on. This is OpenAI's help page as of 18 Dec 2026."
  - q: "How long can ChatGPT custom instructions be?"
    a: "OpenAI's help page says Free and Go users can save up to 1,500 characters, and Plus, Pro, Enterprise, Business and Education users up to 5,000. Checked 18 Dec 2026."
  - q: "Do custom instructions change chats I already have?"
    a: "OpenAI's help page, read 27 Dec 2026, says changes apply \"to new responses in chats that use them, including existing conversations\". Answers you already have stay as they are. So a narrow rule reaches every chat that uses your instructions."
  - q: "What should I not put in custom instructions?"
    a: "Rules that belong to one project, long reference material, and anything you would not want a plugin developer to see. OpenAI's page warns that with third party plugins, the model \"may provide plug-in developers with relevant information\" from your instructions."
  - q: "Should I keep think step by step in my instructions?"
    a: "For Claude Opus 5.5, Anthropic's guide says to remove think step by step and similar lines from saved instructions, because that model always thinks before it replies. That guide covers Opus 5.5 only, and OpenAI's help page says nothing about the line."
---

ChatGPT custom instructions work best as three short blocks you write once: who you are, how to answer, and what never to do. Paste the template below, fill the brackets, and every new chat starts with your context. Checked against [OpenAI's help page](https://help.openai.com/en/articles/8096356-custom-instructions-for-chatgpt) on 18 Dec 2026.

```
About me: [role] at a [size and type of company]. My readers are [who].
How to answer: lead with the answer. Plain words, short paragraphs. No praise and no recap of my question. If you are unsure, say so and say what would settle it.
Never: invent a source, number or quote. Never change parts I did not ask about.
```

Where it goes, on the web and desktop: **Settings, Personalization, Custom instructions, ChatGPT**. Type it in the ChatGPT instructions field and select Save.

<figure class="mg" data-scene="blocks"><img src="/blog/assets/media/chatgpt-custom-instructions/blocks.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three cards labelled About me, How to answer and Never slide into one text box. A character meter under the box fills and stops below two marks: 1,500 for Free and Go, 5,000 for Plus and above."><figcaption>Three blocks, one box. The meter is the character limit for your plan.</figcaption></figure>

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=chatgpt-custom-instructions&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and the [Guides hub](/blog/topics/guides/) has more how to pages.

## What are ChatGPT custom instructions?

They are a standing note ChatGPT reads before it answers you. OpenAI's help page describes them as a way to "share anything you'd like ChatGPT to consider in its response", and says they are available on all plans on web, desktop, iOS and Android.

You stop retyping the same context ("I write for salespeople", "keep it short") at the top of every chat. You write it once and it applies everywhere.

## Where are custom instructions in ChatGPT?

In Settings. The path depends on the device, per OpenAI's page on 18 Dec 2026:

| Device | Path |
| --- | --- |
| Web and desktop | Settings, Personalization, Custom instructions, ChatGPT. Enter text in ChatGPT instructions, then Save. |
| iOS and Android | Settings, Customize ChatGPT. Switch Enable customization on, then type in the Custom Instructions field. |

The page also gives the limits: **1,500 characters** on Free and Go, **5,000 characters** on Plus and above: Plus, Pro, Enterprise, Business and Education. The template above is under 400 characters, so it fits every plan with room to spare.

## What should I write in each block?

Facts in the first block, habits in the second, hard limits in the third.

* **About me.** Your role, the size of your company and who reads your work. This changes word choice more than any style rule. "My readers are salespeople" gets you fewer acronyms with no extra effort.
* **How to answer.** The habits you correct most often. Leading with the answer and dropping the recap of your question remove the two things people skim past. "No praise" is a rule about tone. For a straighter verdict on your own work, see [why AI agrees with you](/blog/why-ai-agrees-with-you/).
* **Never.** Two or three hard limits. "Invent a source, number or quote" is the one that protects you; "change parts I did not ask about" stops a small edit from rewriting your whole draft.

If your old instructions still say "think step by step", consider deleting it. [Anthropic's guide to Claude Opus 5.5](https://claude.dev/blog/getting-the-most-out-of-opus-5-5/) tells Claude users to remove "think carefully", "think step by step" and similar lines from prompts and saved instructions, because Opus 5.5 always thinks before it replies. In Anthropic's testing in a chat product, removing such a line made replies start sooner "with no clear drop in quality". That guide is about Opus 5.5 only; OpenAI's help page says nothing either way.

## Does it change the answer? A before and after

Yes. Here it cut the reply from 51 words to 29. GPT-6.3 Astra answered one work question through the OpenAI API on 18 Dec 2026, once with no instructions and once with the template sent as a system message. OpenAI's help page says there is no API for custom instructions and points to system messages "for a similar effect", so this is the closest API stand in, not the ChatGPT app itself.

The filled template: "About me: product manager at a 40 person software company. My readers are salespeople and engineers." The other two blocks were exactly as above.

The question: "My manager wants a short status update for our sales team: the new invoicing feature slipped one week because the payment provider changed its API. What should I send?"

Before, no instructions, 51 words:

```text
Hi team,

The new invoicing feature is now scheduled to launch one week later than planned due to a change in our payment provider's API. We're updating the integration to accommodate the change.

Please factor the revised timeline into any customer conversations. We'll keep you posted if anything else changes.

Thanks!
```

After, with the template, 29 words:

```text
**Invoicing feature update**

The new invoicing feature will launch one week later than planned due to a change in our payment provider's API.

Please adjust any customer-facing timelines accordingly.
```

<figure class="mg" data-scene="trim"><img src="/blog/assets/media/chatgpt-custom-instructions/trim.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two reply cards side by side. On the first, the greeting Hi team, the sign off Thanks and the line We'll keep you posted are struck out. A counter drops from 51 words to 29 as the second card appears with a bold heading and two sentences."><figcaption>The same question, GPT-6.3 Astra, 18 Dec 2026: 51 words without the template, 29 with it.</figcaption></figure>

The greeting, the sign off and the "we'll keep you posted" line went. The second reply also dropped the sentence saying the team is updating the integration. Whether your salespeople need that line is your call: the template made the answer shorter and more direct, not more informed.

## When do custom instructions not help?

Three cases, all from how OpenAI's page says the feature works.

* **Rules for one project.** OpenAI's page, read 27 Dec 2026, says changes apply "to new responses in chats that use them, including existing conversations". So a rule like "use our Q1 numbers" leaks into your recipe questions. Put project rules in that project's own instructions or in the first message of the chat. Using Claude? See [how to use Claude projects](/blog/how-to-use-claude-projects/).
* **Long reference material.** 1,500 characters is a few short paragraphs. A style guide or a product sheet does not fit, and squeezing it in crowds out the habits that matter.
* **Private details.** OpenAI's page warns that with third party plugins, "the model may provide plug-in developers with relevant information from your instructions." Leave out client names and anything you would not hand a stranger.

<figure class="mg" data-scene="leak"><img src="/blog/assets/media/chatgpt-custom-instructions/leak.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. One yellow instruction card at the top sends a line down into five chat bubbles at once. The bubbles light up together in sky and mint."><figcaption>One saved instruction reaches every new chat.</figcaption></figure>

Long chats have their own problem: rules set early can fade as the chat grows. That is [context rot](/blog/context-rot/), and the fix there is a handoff, not a longer instruction. For other ways to word a request, see [ASD-STE100 prompting](/blog/asd-ste100-prompting/), and for what each plan allows, [ChatGPT usage limits](/blog/chatgpt-usage-limits/).

Write the three blocks today, then read your next five answers and fix the line that did not hold.

<link rel="stylesheet" href="/blog/assets/media/chatgpt-custom-instructions/motion.css"><script defer src="/blog/assets/media/chatgpt-custom-instructions/motion.js"></script>
