---
title: "What is Claude Opus 5.6 really good at? 9 things, with receipts"
seoTitle: "What Is Claude Opus 5.6 Good At? 9 Strengths"
description: "What Claude Opus 5.6 is really good at: checking its own work, reading charts, using a computer, design, long runs and more. Every point from Anthropic."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "what is claude opus 5.6 good at"
secondaryKeywords: ["claude opus 5.6 strengths", "what can claude opus 5.6 do", "claude opus 5.6 best use cases", "is claude opus 5.6 good", "claude opus 5.6 vision"]
tags: ["Concepts", "AI Agents", "Claude"]
faq:
  - q: "What is Claude Opus 5.6 best at?"
    a: "Per Anthropic's launch post of 21 Dec 2026: long jobs where it has to check its own work, reading dense charts and documents, using a computer with a mouse and keyboard, design and visuals, and hard legal reasoning."
  - q: "Is Claude Opus 5.6 better than Opus 5.5?"
    a: "On Anthropic's own figures, yes, at the same price per token ($4 input and $20 output per million tokens on Anthropic's pricing page, 22 Dec 2026). For example it scores 63.0% on AutomationBench 1.5 against 27.0% for Opus 5.5."
  - q: "Can Claude Opus 5.6 make images?"
    a: "Sort of. Anthropic says it is not an image or video model, but it makes images and videos of its own by writing software."
  - q: "When should I not use Claude Opus 5.6?"
    a: "Anthropic's models page points to Fable 5.2 when your evals on Opus 5.6 at higher effort still fall short. For everyday work that does not need Opus 5.6's level of intelligence, the launch post points to Sonnet 5.6, which costs half as much per token ($2 input, $10 output per million tokens on Anthropic's pricing page, 22 Dec 2026)."
---

Claude Opus 5.6 is really good at nine things: checking its own work, reading lots of sources, hard legal reasoning, dense charts, using a computer, design, long runs, finding security bugs, and doing a lot at medium effort. Every point below comes from Anthropic or a customer Anthropic quotes. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-claude-opus-5-6-good-at&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Want the full spec sheet instead? Read [Claude Opus 5.6: what is new, price and model IDs](/blog/claude-opus-5-6/). This page is the short list of where it actually shines.

| Fact | Value | Source (read 22 Dec 2026) |
| --- | --- | --- |
| Released | 21 Dec 2026 | Opus 5.6 model page |
| Price per million tokens | $4 input, $20 output | Pricing page |
| Default effort | medium | Migration guide |
| Anthropic's pitch | "the model to start with for most workloads" | Opus 5.6 model page |

## What is Claude Opus 5.6 actually good at?

It is good at slow, careful work that has to be right. Anthropic's launch post says it is "more conscientious than Opus 5.5, reading sources deeply and doing more to check its work." Here are the nine strengths, with the receipts.

### 1. Checking its own work

Fewer made up claims. Klarna's Igor Slutskii replayed nine past production investigations and said: "At Medium effort it beat Opus 5.5 on all nine cases, with about a third of the false or unsupported claims." That is the whole vibe of this model. For a professor's own test of it, see number 4 in our [AI articles to read](/blog/ai-articles-to-read/).

### 2. Reading a lot of sources

AlphaSense ran 50 finance questions through it. Daniel Campos says "It read 2.6 times as many documents as Opus 5.5 and found more recent sources, with about half the model calls."

### 3. Hard legal reasoning

Legora's Jake Lauritzen: "Claude Opus 5.6 is great at the hardest legal work." On Harvey LAB 2.0, a legal benchmark scored in Elo, Anthropic's figures put Opus 5.6 at 2219 against 2031 for Opus 5.5.

<figure class="mg" data-scene="receipts"><img src="/blog/assets/media/what-is-claude-opus-5-6-good-at/receipts.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three receipts print one after another. The first reads Klarna, about a third of the false or unsupported claims. The second reads AlphaSense, 2.6x the documents. The third reads Legora, the hardest legal work."><figcaption>Customer results quoted in Anthropic's launch post, 21 Dec 2026.</figcaption></figure>

## Can Claude Opus 5.6 read charts and use a computer?

Yes. Anthropic says it shows "particular improvements in vision and spatial awareness", which covers reading pictures and using a screen.

### 4. Dense charts and documents

The launch post lists "reading dense charts and documents" among the things it is much better at than Opus 5.5. Think a 40 page report where half the numbers live in graphs.

### 5. Using a computer like you do

Computer use means Claude drives a mouse and keyboard on screen. In Anthropic's test, both models had to solve the same jigsaw puzzle by pointing and clicking, with no guide image. Opus 5.6 finished all five runs in 13 to 17 minutes. Opus 5.5 did not finish any. Separately, on AutomationBench 1.5, which Anthropic's table files under business workflows, Anthropic's figures give Opus 5.6 63.0% against 27.0% for Opus 5.5.

<figure class="mg" data-scene="jigsaw"><img src="/blog/assets/media/what-is-claude-opus-5-6-good-at/jigsaw.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A pixel cursor drags jigsaw pieces into a frame. A row of five run boxes fills with ticks under Opus 5.6, while the row under Opus 5.5 stays empty. A tag reads 13 to 17 minutes."><figcaption>Anthropic's jigsaw computer use test, from its post of 21 Dec 2026.</figcaption></figure>

## Is Claude Opus 5.6 good at design?

Yes. Per the launch post, it is much better than Opus 5.5 at building simulations and visualizations, front end web work, 3D models, and creating its own images and videos.

### 6. Design and visuals

Jon Nass at Ode: "For UI design, I'd pick Claude Opus 5.6 over Opus 5.5 10 times out of 10." One catch on images: Anthropic says it is not an image or video model. It makes pictures and videos by writing software.

### 7. Long runs

iGent says it kept its momentum for 24 hours from a single prompt on creative work. Anthropic's model page says it is built for long running agentic coding and knowledge work. If you want the coding side in detail, read [Claude Opus 5.6 for coding](/blog/claude-opus-5-6-for-coding/). For reports, research and documents, read [Claude Opus 5.6 for knowledge work](/blog/claude-opus-5-6-for-knowledge-work/).

### 8. Finding security bugs

Mozilla's Christian Holler: "Claude Opus 5.6 found new security bugs in Firefox code we had already extensively scanned."

## Is Claude Opus 5.6 worth it at medium effort?

Yes, which is the low key best part. Medium is the default, and on FrontierCode Anthropic says "Opus 5.6 scores 56% to Opus 5.5's 31% at a lower cost per rollout."

### 9. Doing a lot at medium effort, same price

Opus 5.6 costs $4 per million input tokens and $20 per million output tokens on Anthropic's pricing page, read 22 Dec 2026, the same as Opus 5.5. Effort is a dial from low to max that trades thinking for cost; [Claude Opus 5.6 effort levels](/blog/claude-opus-5-6-effort-levels/) explains each step.

<figure class="mg" data-scene="dial"><img src="/blog/assets/media/what-is-claude-opus-5-6-good-at/dial.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A dial clicks to medium. Two bars grow beside it: Opus 5.6 to 56% and Opus 5.5 to 31%. A price tag reads $4 in, $20 out per million tokens, same as Opus 5.5."><figcaption>FrontierCode at medium effort, Anthropic's figures, 21 Dec 2026. Prices from Anthropic's pricing page, 22 Dec 2026.</figcaption></figure>

## When should you pick something else?

Pick something else when the job is either harder or simpler. Anthropic's models page says to use [Fable 5.2](/blog/claude-fable-5-2/) "when your evals on Claude Opus 5.6 at higher effort still fall short". For everyday work that does not need Opus 5.6's level of intelligence, Anthropic's launch post points to Sonnet 5.6, which costs $2 input and $10 output per million tokens as of 22 Dec 2026, half of Opus. And it is not top of every chart: Gemini 4 Neon scores 71.0% on AutomationBench 1.5 in Anthropic's own table. [Best Claude model for agents](/blog/best-claude-model-for-agents/) sorts the whole lineup by job.

You also do not have to pick one model for everything. In [Munder Difflin](https://harnessmd.com/download?src=what-is-claude-opus-5-6-good-at&cta=end), each agent in your office runs its own engine, such as Claude Code or Codex, on subscriptions you already pay for, so one agent can do the careful reading while another does the quick sorting.

## Sources

* Anthropic, Introducing Claude Opus 5.6 and Claude Sonnet 5.6, 21 Dec 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
* Claude Opus 5.6 model page, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/overview
* Models overview, read 22 Dec 2026: https://platform.claude.com/docs/en/models/overview
* Pricing, read 22 Dec 2026: https://platform.claude.com/docs/en/about-claude/pricing
* Opus 5.6 migration guide, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/migration-guide

<link rel="stylesheet" href="/blog/assets/media/what-is-claude-opus-5-6-good-at/motion.css"><script defer src="/blog/assets/media/what-is-claude-opus-5-6-good-at/motion.js"></script>
