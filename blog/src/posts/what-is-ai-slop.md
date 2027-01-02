---
title: "What Is AI Slop? How to Spot It in Your Own Draft"
seoTitle: "What Is AI Slop? Meaning, Signs and How to Avoid It"
description: "What is AI slop? The meaning, how to spot it in your own reports, emails and slides, and two prompts that keep your facts and cut the filler."
date: 2026-12-28
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "ai slop"
secondaryKeywords: ["what is ai slop", "ai slop meaning", "how to avoid ai slop", "how to identify ai slop", "workslop"]
tags: ["Guides", "Content", "AI Agents"]
faq:
  - q: "What is AI slop in simple words?"
    a: "Low quality content made in large amounts, most typically with generative AI. That is close to the American Dialect Society's wording, from the release of 9 Jan 2026 that named slop its Word of the Year for 2025."
  - q: "Is all AI writing slop?"
    a: "Not by that definition, which is about low quality and high quantity. Our reading: a short page built on your own facts, checked by you, is not slop because AI helped to write it."
  - q: "What is workslop?"
    a: "AI slop at work. BetterUp Labs and the Stanford Social Media Lab describe it as AI generated content that looks good, but lacks substance, and leaves colleagues to do the real thinking and the clean up."
  - q: "How do I identify AI slop in a report or an email?"
    a: "Put another company's name in the sentence. If it still fits, the sentence says nothing about your work. Then look for claims with no number, no name and no date."
  - q: "Will these prompts get my text past an AI detector?"
    a: "This page makes no such promise. The prompts are there to keep your facts in and take filler out. If your workplace or client has rules on saying when you used AI, follow them."
---

AI slop is low quality content made in bulk, most typically with generative AI. If you use AI to write reports, emails, posts or slides at work, your draft reads like slop when it is polished but says nothing only you could say. Give the model your facts, then make it cut. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-ai-slop&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What does AI slop mean?

Slop means "low-quality, high-quantity content, most typically produced by generative AI", in the words of the [American Dialect Society](https://americandialect.org/2025-word-of-the-year-press-release/). The society, which studies the English language in North America, voted slop its Word of the Year for 2025 on 9 Jan 2026.

The definition is about quality and quantity. Our reading: using AI does not make your page slop. Sending something empty does.

At work it has its own name, workslop: AI content that "looks good, but lacks substance", as [BetterUp Labs](https://www.betterup.com/workslop) puts it. In its online survey with the Stanford Social Media Lab, September 2025, 40% of 1,150 full time US desk workers said they had received some in the last month. That is its own figure.

## How do you avoid AI slop?

Put your own facts in before the model writes, and take out what isn't yours after. We wrote these two prompts. They are plain text, so you can paste them into ChatGPT, Claude or Gemini. Check your company's rules before you paste client data.

**1. The brief, before it writes.**

```text
Write a [150 word update] for [who reads it]. After reading, they should [decide or do what].

My facts:
1. [a number, its date and where it comes from]
2. [what happened, and to whom]
3. [what I think, and why]

Use only these facts. If you need one I have not given, write [MISSING: what you need] and go on. Do not fill the gap with a general statement. Keep my opinion as I wrote it. When the facts run out, stop.
```

**2. The cut, after it writes.**

```text
Below are my notes and a draft. Do not rewrite it. Label each sentence:
KEEP: a fact, decision, reason or request from my notes.
CUT: it would be just as true for any other company.
CHECK: it says something my notes do not.
Then show the draft without the CUT sentences, and list the CHECK sentences. Add nothing new.
```

The first prompt borrows two ideas from Anthropic's page on [reducing hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), read 27 Dec 2026 and written for Claude: tell it to use only what you provide, and let it admit what it doesn't know. The same page says such techniques reduce made up facts but don't remove them entirely. So read the result against your notes.

Not sure yet what belongs in the brief? Have the AI [ask you questions first](/blog/reverse-prompting/).

<figure class="mg" data-scene="facts"><img src="/blog/assets/media/what-is-ai-slop/facts.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person puts three coloured blocks on an agent's workbench, labelled my facts. The agent fits them into a page, pushes a tub of grey foam away, and hangs a yellow flag reading MISSING in the gap that is left. The person brings the right block from a filing cabinet and it clicks in. Tapping the scene plays it again."><figcaption>Build from my facts. A gap gets a MISSING flag, not padding.</figcaption></figure>

## How do you spot AI slop in your own draft?

Put another company's name in the sentence: if it still fits, the sentence says nothing about you. Wikipedia's advice page [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), read 27 Dec 2026, explains why this happens. Models tend to leave out specific, unusual facts and put generic, positive descriptions in their place. The page is written for Wikipedia, so some signs may not carry over to work.

Four places to look. The examples are ours:

| What you see | Ask | Fix |
| --- | --- | --- |
| "A strong quarter with solid momentum" | Which number? | "We shipped 412 orders, up from 389" |
| "Experts agree that onboarding matters" | Who, and where? | Name the source or cut the line |
| "Despite some challenges, we are well placed" | Which challenge? | "The supplier is two weeks late. I need a yes on the backup by Friday" |
| A slide that repeats the title | What does it add? | Delete it |

<figure class="mg" data-scene="swap"><img src="/blog/assets/media/what-is-ai-slop/swap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent on a ladder slides three shop name plates into a sign, a loaf, a dumbbell and a tooth. All three fit, a tag reads fits any company: cut, and the sign is taken down. A new sign with a yellow number piece goes up. The loaf and the dumbbell bounce off, the tooth clicks in, and a tag reads fits only yours: keep. Tapping the scene plays it again."><figcaption>The name test. Fits any company: cut. Fits only yours: keep.</figcaption></figure>

Use these signs on your own draft, not to accuse a colleague. The same Wikipedia page says that not all text with signs of AI writing comes from AI. For habits of style, such as "not just X, but Y", we have a [separate prompt](/blog/make-chatgpt-sound-more-human/). Fix the substance first: a tidy empty page is still empty.

## What should you check before you send it?

Check that your reader can act on the first two lines. BetterUp's page says workslop leaves colleagues "to do the real thinking and clean-up". So open your draft as they would, and look for one thing: what I need from you.

<figure class="mg" data-scene="parcel"><img src="/blog/assets/media/what-is-ai-slop/parcel.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A huge parcel with a blue bow lands on a colleague's desk with the label looks good. They unwrap box after box, the clock spins, the last box is empty and the label changes to lacks substance. Then a small envelope drops. It holds one card with a number, a calendar and an arrow, labelled what I need from you. Tapping the scene plays it again."><figcaption>It looks good but lacks substance, or it says what I need from you.</figcaption></figure>

1. **First two lines.** They hold the answer and the request.
2. **Numbers.** You can open the place each one came from.
3. **Claims about people or customers.** They come from your notes, not from the model.
4. **One thing only you know.** If there is none, does this need sending?
5. **Length.** Take out a paragraph. If nobody would miss it, leave it out.

Don't settle it by telling the same chat "this is good, right?". It may simply agree. Here is [why AI agrees with you](/blog/why-ai-agrees-with-you/) and what to ask instead.

## When does this not help?

It doesn't help when you have no facts yet. The brief should come back full of MISSING marks, and that is your to do list. If it doesn't, check for facts you never gave. Other limits:

* **Standard text.** A legal clause, a safety notice or a policy line is often general on purpose. Don't cut it for that.
* **Wrong facts.** A sentence can be specific and false. The CHECK list finds what is not in your notes, not mistakes in them.
* **AI detectors.** We make no promise about them. If your workplace or client has rules on saying when you used AI, follow them.

## When the job is bigger than one page

[Munder Difflin](https://harnessmd.com/download?src=what-is-ai-slop&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Your brief works there too. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* American Dialect Society, [2025 Word of the Year release](https://americandialect.org/2025-word-of-the-year-press-release/), 9 Jan 2026
* BetterUp Labs, [Workslop](https://www.betterup.com/workslop)
* Anthropic, [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations)
* Wikipedia, [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing), an advice page

<link rel="stylesheet" href="/blog/assets/media/what-is-ai-slop/motion.css"><script defer src="/blog/assets/media/what-is-ai-slop/motion.js"></script>
