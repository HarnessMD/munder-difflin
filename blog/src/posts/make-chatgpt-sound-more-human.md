---
title: "How to Make ChatGPT Sound More Human: Wikipedia's AI Signs"
seoTitle: "How to Make ChatGPT Sound More Human: Wikipedia's AI Signs"
description: "Make ChatGPT sound more human by naming the patterns Wikipedia lists as signs of AI writing. The prompt to copy, a real before and after, and its limits."
date: 2026-12-18
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "how to make chatgpt sound more human"
secondaryKeywords: ["make chatgpt sound human", "signs of ai writing", "chatgpt em dash", "wikipedia signs of ai writing", "chatgpt sound less like ai", "remove ai patterns from text"]
tags: ["Guides", "AI Agents"]
faq:
  - q: "How do I make ChatGPT sound more human?"
    a: "Do not ask it to sound human. Name the patterns to remove: claims that something is pivotal or part of a broader trend, not just X but Y contrasts, lists of three, sentences that end in an ing comment, and vague attributions such as experts say. Ask it to keep every fact and list what it removed."
  - q: "Will this get my text past an AI detector?"
    a: "This page makes no such promise. The prompt removes a few known patterns. Wikipedia's own page warns against relying only on AI detection tools, because they have non trivial error rates."
  - q: "Is the em dash still a sign of AI writing?"
    a: "Wikipedia now files overuse of em dashes under historical indicators, dated 2022 to September 2026. The page says newer models are more and more often found to avoid em dashes entirely."
  - q: "Does this make ChatGPT write in my voice?"
    a: "No. It removes tells; it does not add your style. For that, OpenAI's Write in your voice walkthrough shows a setting under Personalization, then Writing, called Reference my writing style."
  - q: "Does the prompt work in Claude or Gemini?"
    a: "It is a plain instruction with no ChatGPT feature in it, so you can paste it into any chat model. The run on this page used GPT-6.3 Astra; results in other models will differ."
---

To make ChatGPT sound more human, stop asking it to "sound human". It has no definition of that. Name the exact patterns that Wikipedia's editors list as signs of AI writing, and ask it to remove those and nothing else. Checked 18 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=make-chatgpt-sound-more-human&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and more how to pages sit in the [Guides hub](/blog/topics/guides/).

Paste this, then your draft under it:

```
Revise this draft. Keep every fact and my level of formality.
Remove these patterns from Wikipedia's "Signs of AI writing" list: claims that something is pivotal, a testament or part of a broader trend; "not just X, but Y" and "not X, but Y" contrasts; lists of three adjectives or three short phrases; sentences that end in an "-ing" comment such as "highlighting..." or "underscoring..."; vague attributions such as "experts say".
Do not add anything. Show me the result, then list what you removed.
```

## Where do the patterns come from?

From [Wikipedia: Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), a field guide that Wikipedia's editors keep for spotting undisclosed AI text in articles. It collects patterns with real examples. The prompt takes five of them:

| Pattern | Wikipedia's section | Example (ours, not Wikipedia's) |
| --- | --- | --- |
| Big claims | Undue emphasis on significance, legacy, and broader trends | "a pivotal moment", "part of a broader trend" |
| Not X but Y | Negative parallelisms | "not just a tool, but a partner" |
| Lists of three | Rule of three | "fast, simple and powerful" |
| ing endings | Superficial analyses | a sentence that ends "highlighting its importance" |
| Vague sources | Vague attributions and overgeneralization of opinions | "experts say", "many believe" |

<figure class="mg" data-scene="checklist"><img src="/blog/assets/media/make-chatgpt-sound-more-human/checklist.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A yellow clipboard on a white background holds five rows that tick in one after another: Big claims, Not X but Y, Lists of three, ing endings and Vague sources. Each row gets a sky check box and a blue tick. Tapping the clipboard clears the ticks and runs them again."><figcaption>The five patterns the prompt names: Big claims, Not X but Y, Lists of three, ing endings and Vague sources.</figcaption></figure>

Why name them? A vague request gets a vague edit. A named pattern is something the model can find and count, and it can tell you what it changed.

## What does the prompt change? One real run

Model: GPT-6.3 Astra, through the OpenAI API with no system prompt or custom instructions. Date: 18 Dec 2026. First request, with no style guidance: "Write a 120 word product update announcing that our project management app now has recurring tasks." It returned exactly 120 words:

> **Recurring Tasks Are Here!**
>
> You can now set any task to repeat, so you only have to create it once. Whether you’re planning a weekly team meeting, sending a monthly client report, or reviewing your goals every quarter, recurring tasks keep the next deadline on your radar.
>
> To get started, open a task, choose how often it should repeat, and save your changes. Your next task will appear automatically, without anyone having to remember to add it. [...]

Then the prompt above, with that draft pasted under it, in the same model. The changed sentences came back like this:

> If you’re planning a weekly team meeting or sending a monthly client report, recurring tasks keep the next deadline on your radar. The same goes for reviewing your goals every quarter.
>
> To get started, open a task. Choose how often it should repeat, then save your changes. Your next task will appear automatically, so no one has to remember to add it.

The last two paragraphs did not change. The count, as the model reported it in its own list. The ing ending is the model's call; see the notes below:

| Pattern | In the draft | After the prompt |
| --- | --- | --- |
| Big claims | 0 | 0 |
| Not X but Y | 0 | 0 |
| Lists of three | 2 | 0 |
| ing endings | 1 | 0 |
| Vague sources | 0 | 0 |

<figure class="mg" data-scene="swap"><img src="/blog/assets/media/make-chatgpt-sound-more-human/swap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white card labelled draft shows grey text lines with two yellow highlights tagged lists of three and one lilac highlight tagged ing endings. The three highlights lift off the card into a sky tray, and the card label changes to after. A tally beside it reads Lists of three 2 to 0, ing endings 1 to 0. Tapping the card puts the highlights back."><figcaption>One real run, GPT-6.3 Astra, 18 Dec 2026: Lists of three 2 to 0, ing endings 1 to 0.</figcaption></figure>

Three honest notes on this run. Every fact stayed. The exclamation mark in the heading stayed too, because it is not on the list. And the "ing" sentence it rewrote ("without anyone having to remember to add it") was plain information, not the empty commentary Wikipedia describes, so the model was stricter than it needed to be. Read the list it gives you before you accept the edit.

The draft also had few patterns to begin with. A newer model, asked for a short update, did not produce a single big claim or vague source here. Longer drafts and older models give the prompt more to do.

## Is the em dash still a sign of AI writing?

Not a current one. Wikipedia now files "Overuse of em dashes" under historical indicators, dated 2022 to September 2026. The five patterns in the prompt all sit in its main sections, not the historical one.

The page says the latest models are more and more often found to avoid em dashes entirely. It adds, under a citation needed tag, that the commas and full stops left behind have become a sign of their own. So a prompt that only bans dashes is fixing yesterday's tell. That is why the prompt here does not mention them.

<figure class="mg" data-scene="shelf"><img src="/blog/assets/media/make-chatgpt-sound-more-human/shelf.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A long ink dash rests on a yellow shelf labelled current signs. It slides off the shelf into a lilac box labelled historical, and a sky tag on the box reads 2022 to September 2026. Tapping the box lifts the dash out and files it again."><figcaption>Wikipedia moved the em dash from current signs to historical: 2022 to September 2026.</figcaption></figure>

## When does it not help?

It does not help when the problem is not the patterns.

* **AI detectors.** This page makes no promise about them. Wikipedia's page tells its own editors not to rely only on AI detection tools, because they have "non-trivial error rates".
* **Your voice.** Removing tells is not the same as sounding like you. OpenAI's [Write in your voice](https://learn.chatgpt.com/training/walkthroughs/write-in-your-voice) walkthrough shows a setting under Personalization, then Writing, called Reference my writing style.
* **Thin content.** Wikipedia says the list is "descriptive, not prescriptive" and that the patterns are signs of a problem, "not the problem itself". A draft with nothing to say stays empty after the edit. For that problem, see [what AI slop is](/blog/what-is-ai-slop/) and how to put your own facts in first.
* **Clean drafts.** As the run shows, a short draft from a newer model may have little to remove.

If you want plainer sentences as well, our [ASD-STE100 prompting](/blog/asd-ste100-prompting/) page has a one line trick for that. If you write in ChatGPT all day, [ChatGPT Work](/blog/chatgpt-work/) explains its newer modes. For a longer rule set of 26 patterns, see [the humanizer skill](/blog/humanizer-skill/) and how to keep your facts when you use it.

Keep the prompt in a note and paste it under your next draft. If you want a team of agents that drafts, checks and edits for you, get [Munder Difflin](https://harnessmd.com/download?src=make-chatgpt-sound-more-human&cta=end).

<link rel="stylesheet" href="/blog/assets/media/make-chatgpt-sound-more-human/motion.css"><script defer src="/blog/assets/media/make-chatgpt-sound-more-human/motion.js"></script>
