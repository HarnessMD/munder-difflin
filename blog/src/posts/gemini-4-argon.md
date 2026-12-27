---
title: "Gemini 4 Argon Left the Gemini API: What to Use Instead"
seoTitle: "Gemini 4 Argon (Dec 2026): Off the Gemini API, Price, Scores"
description: "Gemini 4 Argon left the Gemini API on 15 Dec 2026. Calls to it go to Gemini 4 Carbon at $4 and $20 per 1M tokens. Where Argon still runs, and what to use now."
date: 2026-10-13
updated: 2026-12-24
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gemini 4"
secondaryKeywords: ["gemini 4 argon", "gemini 4 release date", "gemini 4 pricing", "gemini 4 api", "gemini-4-argon", "gemini 4 context window", "gemini 4 benchmarks"]
tags: ["Concepts", "AI Agents"]
faq:
  - q: "When was Gemini 4 Argon released?"
    a: "Gemini 4 Argon went on general release on 13 October 2026, two weeks after The Verge reported the first reveal, when access was limited to a set of trusted cyber defenders. The Gemini API changelog of 15 December 2026 lists it as deprecated."
  - q: "How much does Gemini 4 Argon cost?"
    a: "On the Gemini API it no longer has its own price. Since 15 Dec 2026 calls to it from existing projects are billed as Gemini 4 Carbon, at $4.00 input and $20.00 output per 1M tokens. Argon cost $2.00 and $10.00 through 30 November 2026, then $4.00 and $20.00."
  - q: "Is Gemini 4 Argon free?"
    a: "No, and new Gemini API projects can't call it at all. Google's pricing page, read 24 Dec 2026, says Gemini 4 Carbon, which now answers Argon calls, is not available on the Free tier. The same page lists a free tier for Gemini Helium and Gemini 4 Hydrogen."
  - q: "What is the Gemini 4 Argon context window?"
    a: "Google's model card lists a combined input and output context window of up to 1M tokens. Google's models page describes a shared 1M context window and long decodes up to 1M tokens. On the Gemini API, Google says to change the model ID from gemini-4-argon to gemini-4-carbon."
  - q: "Was Gemini 4 Argon better than Claude Opus 5.5 at coding?"
    a: "It depended on the test, on the figures Google published in October 2026. Google's table had Gemini 4 Argon ahead on DeepSWE v1.1 (77.9% against 74.2%) and Vibe Code Bench (91.9% against 90.3%), and Claude Opus 5.5 ahead on Terminal-bench 4.0 (66.4% against 57.4%) and FrontierSWE v2 (62.3% against 55.0%)."
---

Gemini 4 Argon is retired from the Gemini API. Since 15 December 2026, Google sends calls for it to Gemini 4 Carbon at Carbon rates, $4.00 input and $20.00 output per 1M tokens, and new projects can't call it. Use [Gemini 4 Carbon](/blog/gemini-4-carbon/) for hard jobs and [Gemini 4 Neon](/blog/gemini-4-neon/) for faster ones. Checked 24 Dec 2026.

The notice is in Google's [changelog](https://ai.google.dev/gemini-api/docs/changelog), which calls Argon deprecated. If you have code that names it, see [how to move a project to Carbon](/blog/how-to-use-gemini-4-argon/). Most of this page is a record of Argon as it launched.

New models end up inside the agents you run. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. It runs engines such as Claude Code, Codex and Gemini CLI. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and the [Concepts hub](/blog/topics/concepts/) explains the terms.

## What is Gemini 4 Argon?

Gemini 4 Argon was Google's top model on general release in October 2026, built for long jobs in coding, office work and security. Google's [developer post](https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/) of 13 October 2026 called it "our frontier model for complex workflows across real-world software engineering, enterprise knowledge work, and cybersecurity defense".

Others followed, among them these two. [Gemini 4 Carbon](/blog/gemini-4-carbon/), announced on 28 Oct 2026, now answers Argon's Gemini API calls. [Gemini Titanium](/blog/gemini-titanium/), announced on 16 Dec 2026, is a cyber defense model for vetted organizations.

Google's posts do not say why it is called Argon. The element is a noble gas that reacts with almost nothing, which is not the sales pitch here.

The rows come from Google's [model card](https://deepmind.google/models/model-cards/gemini-4-argon/) and [models page](https://ai.google.dev/gemini-api/docs/models), read on 13 Oct 2026.

| | Gemini 4 Argon |
| --- | --- |
| API model ID | gemini-4-argon |
| Input | Text, images, audio and video |
| Output | Text |
| Context window | Up to 1M tokens, input and output combined |
| Knowledge cutoff | March 2026 |

It was the first of a set. Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/) said "We're looking forward to bringing you the rest of the Gemini 4 family", with no names and no dates.

<figure class="mg" data-scene="bookmarks"><img src="/blog/assets/media/gemini-4-argon/bookmarks.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A closed book lies on a white desk with Gemini 4 Argon on its cover. Four paper bookmarks slide out of the pages one after another, each with a label: gemini-4-argon, Up to 1M tokens, Output: Text, and March 2026."><figcaption>Google's model card and models page, read 13 Oct 2026, list the model ID gemini-4-argon, a context window of up to 1M tokens, text output and a March 2026 knowledge cutoff. Tap a bookmark to pull it out.</figcaption></figure>

## When was Gemini 4 Argon released?

Gemini 4 Argon went on general release on 13 October 2026. Google's launch post, dated Oct 13, 2026, said the model "is now globally available today for developers and enterprises".

It was not a surprise. [The Verge](https://www.theverge.com/tech/1002980/google-gemini-4-argon) reported on 30 September 2026 that Google had revealed the model and was holding it for "trusted cyber defenders" at first. The curtain opened in two pulls.

<figure class="mg" data-scene="curtains"><img src="/blog/assets/media/gemini-4-argon/curtains.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A small stage with closed curtains on a white background. The curtains open a crack and a card reading 30 September 2026, trusted cyber defenders shows through the gap. Then the curtains open fully and a second card reads 13 October 2026, globally available."><figcaption>The Verge reported the first reveal on 30 September 2026, and Google's launch post is dated Oct 13, 2026. Tap the stage to replay.</figcaption></figure>

## Where can you use Gemini 4 Argon?

On Google Cloud, and in Antigravity for Enterprise only. Google Cloud's [model page](https://docs.cloud.google.com/gemini/platform/models/gemini/4-argon), read 24 Dec 2026, lists Argon as generally available, with a retirement date of 13 October 2027 or later. Antigravity's [models page](https://antigravity.google/docs/models), read the same day, ticks it for Enterprise and no other plan. New Gemini API projects and Google AI Studio lost it on 15 Dec 2026. The table shows who got it on 13 Oct 2026, from Google's launch post and its [Antigravity post](https://antigravity.google/blog/gemini-4-argon-in-google-antigravity).

| Where, on 13 Oct 2026 | Who got it |
| --- | --- |
| Gemini API | Paid tier |
| Google AI Studio | Paid tier, or Google AI Ultra subscribers |
| Android Studio | Paid tier of the Gemini API |
| Antigravity desktop app and CLI | Google AI Ultra subscribers |
| Gemini app and AI Mode in Search | Google AI Ultra and Pro subscribers |

The free door was shut from the start. On 13 Oct 2026 the pricing page said Argon "is not available on the Free tier or on the Google AI Pro plan", while the launch post listed Pro subscribers for the Gemini app and AI Mode in Search. On 24 Dec 2026 neither the [pricing page](https://ai.google.dev/gemini-api/docs/pricing) nor Google's [plans page](https://one.google.com/about/google-ai-plans/) names Argon.

<figure class="mg" data-scene="doors"><img src="/blog/assets/media/gemini-4-argon/doors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Under the heading Where can you use Gemini 4 Argon now?, six doors stand in two rows of three. Five start open and a sign drops beside each. New API projects and Google AI Studio swing shut with signs reading closed 15 Dec. Three stay open: Google Cloud, still open; Old API projects, Carbon answers; and Antigravity, Enterprise only. The sixth, Free tier, is shut all along beside a sign reading not available. Tap a door to knock."><figcaption>What each route gives you on 24 Dec 2026, from Google's changelog, Google Cloud's model page and Antigravity's models page.</figcaption></figure>

## What does Gemini 4 Argon cost?

On the Gemini API it costs what Gemini 4 Carbon costs, $4.00 input and $20.00 output per 1M tokens, because that is how Google has billed Argon calls since 15 Dec 2026. The output price includes thinking tokens. Argon's own prices, read on 13 Oct 2026, were:

| Paid tier, per 1M tokens | Through 30 Nov 2026 | From 1 Dec 2026 |
| --- | --- | --- |
| Input | $2.00 | $4.00 |
| Output | $10.00 | $20.00 |
| Context caching | $0.10 | $0.20 |

The launch price ended on 30 November 2026. [Gemini 4 Argon pricing](/blog/gemini-4-argon-pricing/) has the batch rates, and [Gemini API pricing](/blog/gemini-api-pricing-2027/) covers what changes in January 2027.

<figure class="mg" data-scene="receipts"><img src="/blog/assets/media/gemini-4-argon/receipts.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A small till on a white counter prints a short paper receipt reading Through 30 Nov 2026, Input $2.00, Output $10.00, per 1M tokens. The till rings, then prints a second, longer receipt reading From 1 Dec 2026, Input $4.00, Output $20.00, per 1M tokens."><figcaption>Google's pricing page, read 13 Oct 2026, listed $2.00 input and $10.00 output per 1M tokens through 30 November 2026, then $4.00 and $20.00. Tap the till to print again.</figcaption></figure>

## How did Gemini 4 Argon score against Claude Opus 5.5 and GPT-6 Astra?

On Google's own table, Gemini 4 Argon had the top score in 13 of 19 rows, shared one and trailed in five. The four coding rows split two and two. These are Google's figures from its [Gemini 4 Argon page](https://deepmind.google/models/gemini/), read on 13 Oct 2026.

| Coding benchmark | Gemini 4 Argon | GPT-6 Astra | Claude Opus 5.5 |
| --- | --- | --- | --- |
| DeepSWE v1.1 | 77.9% | 74.1% | 74.2% |
| Vibe Code Bench | 91.9% | 89.6% | 90.3% |
| FrontierSWE v2 | 55.0% | 65.5% | 62.3% |
| Terminal-bench 4.0 | 57.4% | 58.2% | 66.4% |

A vendor table that prints rows it loses is rarer than it should be.

## How did Google say Gemini 4 Argon behaved as an agent?

Google reported fewer shortcuts and better resistance to planted instructions, and left one security question open. The launch post said that on "coding benchmarks where models have no incentive to hold back, shortcut attempts dropped to just 2%", and that attack success on the Gray Swan Indirect Prompt Injection benchmark fell to 0.7% "across 15 adaptive attempts".

The model card was blunter about one risk: "We cannot rule out that Gemini 4 Argon reaches the cybersecurity CCL". CCL is a risk threshold the model card tests against. It then said "We are therefore applying safeguards that we assess lower risk to below the cybersecurity CCL level".

## What should you use instead of Gemini 4 Argon?

Gemini 4 Carbon is the closest match: Google already sends Gemini API calls for Argon there, at the same rates and with no change to the request format. It can spend more thinking tokens on complex tasks, so watch your output bill.

Google points to Gemini 4 Neon, at $3.00 and $15.00, for faster responses. For everyday work, Gemini Helium and [Gemini 4 Hydrogen](/blog/gemini-4-hydrogen/) cost $1.50 and $7.50 and have a free API tier. Prices read 24 Dec 2026.

More on Argon: [Gemini 4 Argon vs Claude Opus 5.5 vs GPT-6 Astra](/blog/gemini-4-argon-vs-claude-opus-5-5/) and [what it did inside Google](/blog/gemini-4-argon-inside-google/).

For how it sits beside Google's other tools, see [Gemini CLI vs Claude Code](/blog/gemini-cli-vs-claude-code/) and [Claude Code vs Antigravity](/blog/claude-code-vs-antigravity/). For Meta's rival launch of the same week, see [Muse Wonder](/blog/muse-wonder/).

<link rel="stylesheet" href="/blog/assets/media/gemini-4-argon/motion.css"><script defer src="/blog/assets/media/gemini-4-argon/motion.js"></script>
