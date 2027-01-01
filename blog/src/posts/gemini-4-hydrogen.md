---
title: "Gemini 4 Hydrogen: Price, Where to Use It and When to Pick It (Dec 2026)"
seoTitle: "Gemini 4 Hydrogen (Dec 2026): Price, Access, Pick Rules"
description: "Gemini 4 Hydrogen costs $1.50 in and $7.50 out per 1M tokens (24 Dec 2026). Where you can use it, what Orchestrator does, and Hydrogen, Helium or Carbon."
date: 2026-11-13
updated: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gemini 4 hydrogen"
secondaryKeywords: ["gemini 4 hydrogen price", "gemini 4 hydrogen api", "gemini 4 hydrogen vs argon", "antigravity orchestrator", "gemini-4-hydrogen", "gemini 4 hydrogen context window"]
tags: ["Concepts", "AI Agents", "Models"]
faq:
  - q: "How much does Gemini 4 Hydrogen cost?"
    a: "Google's Gemini API pricing page, read on 24 Dec 2026, lists Gemini 4 Hydrogen on the paid tier at $1.50 per million input tokens and $7.50 per million output tokens, thinking tokens included. The same table lists input and output on the free tier as free of charge. Google's launch post of 12 Nov 2026 says the price is flat across the whole 1 million token context window."
  - q: "What is the Gemini 4 Hydrogen model ID?"
    a: "The model ID is gemini-4-hydrogen. Google's model page, read on 13 Nov 2026, lists it as the stable version, with a context window of 1,048,576 tokens and 65,536 output tokens by default, or up to 1,048,576 with long decode."
  - q: "Is Gemini 4 Hydrogen better than Gemini 4 Argon?"
    a: "Argon is retired from the Gemini API, so the choice there is Hydrogen or Carbon. Google's launch post of 12 Nov 2026 gave Hydrogen 51 on the Artificial Analysis Intelligence Index at its default high thinking level, against 50 for Argon. Since 15 Dec 2026 calls to Argon go to Gemini 4 Carbon at Carbon rates, and new projects can't call it."
  - q: "Can I use Gemini 4 Hydrogen for free?"
    a: "Yes, in some places. On 24 Dec 2026 the Gemini API pricing page lists Hydrogen's free tier input and output as free of charge, and Google's launch post says free Gemini app users get it through auto model selection when it fits the prompt. Google Search uses it for all users, the same post says."
  - q: "What is Orchestrator in Google Antigravity?"
    a: "Orchestrator is a model selector option in Google Antigravity that pairs a planner with a faster model that does the implementation. Antigravity's models page, read 24 Dec 2026, gives Gemini 4 Neon as the default planner and Gemini Helium as the default executor, with Hydrogen as the fallback. It comes with Google AI Ultra, paid Google AI Pro and the business plans."
---

Our view: start everyday agent work on Gemini 4 Hydrogen or its successor, Gemini Helium, and keep Gemini 4 Carbon for jobs that need deeper reasoning. Google's [pricing page](https://ai.google.dev/gemini-api/docs/pricing) lists Hydrogen at $1.50 input and $7.50 output per 1M tokens. Gemini 4 Argon is retired from the Gemini API. Checked 24 Dec 2026.

Since 15 Dec 2026, API calls to `gemini-4-argon` go to `gemini-4-carbon` at Carbon rates, and new projects can't call Argon, says Google's [changelog](https://ai.google.dev/gemini-api/docs/changelog). The entry of 18 Dec 2026 brings Gemini Helium, "Succeeding `gemini-4-hydrogen`", at the same price. Our [Gemini Helium page](/blog/gemini-helium/) has a table of which agent jobs to give it. [Gemini API pricing](/blog/gemini-api-pricing-2027/) covers what changes in January 2027.

Models end up inside the agents you run. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. It runs engines such as Claude Code and Codex, and Gemini CLI on our paid plans. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and [Herdr alternatives](/blog/herdr-alternatives/) compares other ways to run several agents side by side.

## What is Gemini 4 Hydrogen?

Gemini 4 Hydrogen is Google's fast, lower priced Gemini 4 model for everyday coding and agent work, placed under its frontier models. Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/) of 12 Nov 2026 calls it "our daily driver for agentic workflows" in its share text.

The same post drew the line plainly: [Gemini 4 Carbon](/blog/gemini-4-carbon/) and [Gemini 4 Argon](/blog/gemini-4-argon/), since retired from the Gemini API, "excel at deep, long-horizon reasoning on your hardest problems, Hydrogen is built for rapid execution across diverse agentic workflows." The [model card](https://deepmind.google/models/model-cards/gemini-4-hydrogen/), published 12 Nov 2026, says "Gemini 4 Hydrogen is adapted from Gemini 4 Carbon" and gives a knowledge cutoff of March 2026.

Google's [model page](https://ai.google.dev/gemini-api/docs/models/gemini-4-hydrogen), read 13 Nov 2026, lists the model ID `gemini-4-hydrogen` and a context window of 1,048,576 tokens, input and output combined. Output stops at 65,536 tokens by default, or up to 1,048,576 with long decode. It reads text, images, video, audio and PDF, and writes text. It has four thinking levels: low, medium, high (the default) and a new xhigh.

The scores are Google's own. The launch post gave Hydrogen 51 on the Artificial Analysis Intelligence Index at high against Argon's 50, and 54 at xhigh (12 Nov 2026). The model card's table of 12 Nov 2026 also prints rows Hydrogen loses: Claude Sonnet 5.5 leads on Terminal-Bench 4.1 (63.9% against 57.0%) and OSWorld-2.1 (83.9% against 77.6%), while Hydrogen leads on HLE-Diamond (58.8% against 53.3%).

## How much does Gemini 4 Hydrogen cost next to Carbon?

Gemini 4 Hydrogen costs $1.50 per 1M input tokens and $7.50 per 1M output tokens on Google's pricing page, read 24 Dec 2026. The prices below are the Standard, paid tier ones. Argon is no longer on that page.

| Checked 24 Dec 2026 | Gemini 4 Hydrogen | Gemini Helium | Gemini 4 Carbon |
| --- | --- | --- | --- |
| Model ID | `gemini-4-hydrogen` | `gemini-helium` | `gemini-4-carbon` |
| Input, per 1M tokens | $1.50 | $1.50 | $4.00 |
| Output, thinking included | $7.50 | $7.50 | $20.00 |
| Context caching | $0.075 | $0.075 | $0.20 |
| Gemini API free tier | Free of charge | Free of charge | Not available |
| Antigravity plans (models page) | All plans | All plans | Paid Pro, Ultra, Enterprise |

Hydrogen's price stayed put on 1 Dec 2026, when Carbon and Argon doubled from $2.00 and $10.00. Batch halves Hydrogen to $0.75 and $3.75 (24 Dec 2026). Google uses free tier content to improve products unless you're in the European Economic Area, Switzerland or the UK ([terms](https://aistudio.google.com/docs/terms), 1 Jan 2027).

<figure class="mg" data-scene="vendingmachine"><img src="/blog/assets/media/gemini-4-hydrogen/vendingmachine.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a lilac vending machine shows three price buttons that light up: Hydrogen $1.50 in $7.50 out, Helium $1.50 in $7.50 out, and Carbon $4.00 in $20.00 out. A sky blue can drops from the Hydrogen shelf into the tray. A yellow card then slides in, joined by dotted lines to Hydrogen and Helium, reading Also on the Gemini API free tier. Tap a button to drop a can."><figcaption>Paid tier prices per 1M tokens on Google's pricing page, read 24 Dec 2026.</figcaption></figure>

## Where can you use Gemini 4 Hydrogen today?

Google's launch post of 12 Nov 2026 lists:

- **Gemini API and Google AI Studio:** "all tiers", plus Android Studio for building.
- **Gemini app:** in the model drop down. Free users get it through auto model selection "when it's the appropriate model for the prompt".
- **Google Search:** for all users.
- **Gemini in Google Sheets:** starting with Google AI Pro and Ultra subscribers.
- **Gemini for business:** through the API or the model drop down.
- **Google Antigravity:** paid Google AI Pro and Ultra subscribers.

One row differs: Antigravity's [models page](https://antigravity.google/docs/models), read 24 Dec 2026, ticks Hydrogen on every plan, the free one included, while the [Antigravity post](https://antigravity.google/blog/gemini-4-hydrogen-in-google-antigravity/) of 12 Nov 2026 names paid Pro and Ultra only.

The model card names seven channels: Gemini app, Gemini API, Google Sheets, Google AI Studio, Gemini for business, Google Antigravity and Google Search. Gemini CLI and Vertex AI are not on that list.

<figure class="mg" data-scene="keyring"><img src="/blog/assets/media/gemini-4-hydrogen/keyring.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a key ring swings into view and seven keys drop a tag one at a time: Gemini app, Gemini API, Google Sheets, AI Studio, Gemini for business, Antigravity and Google Search. An empty hook below holds a card reading Not listed: Gemini CLI, Vertex AI. Tap a key to swing the ring again."><figcaption>Seven channels on Google's model card of 12 Nov 2026. Gemini CLI and Vertex AI are not among them.</figcaption></figure>

## What is the Antigravity Orchestrator?

Orchestrator is an option in Antigravity's model selector that pairs a planner model with a faster executor inside one conversation. The Antigravity post of 12 Nov 2026 describes "a dynamic, bidirectional approach between Carbon and Gemini 4 Hydrogen within the evolution of a single trajectory."

On 24 Dec 2026 the models page gives Gemini 4 Neon as the default planner, with Carbon and Claude Opus 5.5 as other choices, and Argon only through Gemini Enterprise. Gemini Helium is the default executor, and Hydrogen steps in when Helium isn't available.

In practice, the planner starts in a read only phase, explores the code and writes a plan. The executor then writes the edits and runs the tests. If verification fails twice, for example, it hands control back to the planner, which repairs the plan. It is delegation with a return policy.

<figure class="mg" data-scene="zipline"><img src="/blog/assets/media/gemini-4-hydrogen/zipline.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a small yellow basket rides a zipline from a post labelled Planner: Neon by default, carrying a card reading Plan, to a post labelled Executor: Helium by default. A card reading Test failed twice pops up, the basket rides back to the planner, then sets out again with a card reading New plan. Tap the basket to send it again."><figcaption>Orchestrator's default pair on Antigravity's models page, read 24 Dec 2026: Gemini 4 Neon plans and Gemini Helium does the work.</figcaption></figure>

Google's figure: Orchestrator "reached near-Carbon task success rates while, on average, consuming 24% less quota and completing 19% faster" (12 Nov 2026). The launch post names Terminal-Bench 4.0 for that result and the Antigravity post names Terminal-Bench 4.1. The models page, read 24 Dec 2026, puts Orchestrator on Google AI Ultra, paid Pro and business plans, and lets you set the model and thinking level for each role. If your agents live outside Antigravity, see [Antigravity alternatives](/blog/antigravity-alternatives/).

## How to choose between Hydrogen, Helium and Carbon

We think Hydrogen or Helium should be your default Gemini model, with Carbon kept for the hard parts. Our pick rules, from Google's pages as read on 24 Dec 2026:

- **Pick Hydrogen** for the many small steps of agent work: edits, test runs, search, drafts and summaries. That is the job Google's launch post gives it.
- **Pick Hydrogen or Helium** when you need a free tier. Carbon "is not available on the Free tier".
- **Pick Carbon** for system design and subtle bugs. The launch post says teams use frontier models "for deep architectural judgment when designing systems or untangling subtle bugs".
- **Pick Orchestrator** in Antigravity if you want a planner and a faster executor.
- **Skip Argon on the Gemini API.** Old calls to it are billed as Carbon, and [moving a project](/blog/how-to-use-gemini-4-argon/) needs no change to the request format. Google Cloud [still lists it](https://docs.cloud.google.com/gemini/platform/models/gemini/4-argon), with a retirement date of 13 October 2027 or later (24 Dec 2026).

Every score above is Google's own, from 12 Nov 2026. Run your own jobs on both before you move a team over.

<link rel="stylesheet" href="/blog/assets/media/gemini-4-hydrogen/motion.css"><script defer src="/blog/assets/media/gemini-4-hydrogen/motion.js"></script>
