---
title: "How to Use Gemini 4 Now: Move From Argon to Gemini 4 Carbon"
seoTitle: "How to Use Gemini 4 Now: Move an API Project to Carbon"
description: "How to use Gemini 4 now that Argon has left the Gemini API: what happens to old calls, how to move a project to Carbon, and when a cheaper model will do."
date: 2026-10-13
updated: 2026-12-24
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "how to use gemini 4"
secondaryKeywords: ["how to use gemini 4 argon", "gemini 4 argon deprecated", "gemini 4 argon to carbon", "gemini-4-argon", "gemini-4-carbon", "gemini 4 api", "gemini 4 antigravity"]
tags: ["Guides", "Getting Started", "Engines"]
faq:
  - q: "Can I still use Gemini 4 Argon?"
    a: "Not in a new Gemini API project. Google's changelog of 15 December 2026 says new projects cannot call gemini-4-argon, and that it can no longer be selected in Google AI Studio. Antigravity's models page, read 24 Dec 2026, still lists Argon, for Enterprise only, and Google Cloud's model page still lists it too."
  - q: "What happens to code that still calls gemini-4-argon?"
    a: "It keeps getting answers, from a different model. Google's changelog says API requests from existing projects have routed to gemini-4-carbon since 15 December 2026, at Gemini Carbon rates."
  - q: "Do I need to change my request format for Gemini 4 Carbon?"
    a: "No. Google's Carbon guide, read 24 Dec 2026, says upgrading from Argon requires no request schema changes. You change the model ID, then check the thinking level, the output token limit and your timeouts."
  - q: "Which Gemini 4 models have a free API tier?"
    a: "Gemini 4 Hydrogen, and its successor Gemini Helium. Google's pricing page, read 24 Dec 2026, lists both as free of charge on the Free tier. Gemini 4 Carbon and Gemini 4 Neon are not available there."
  - q: "Can I use Gemini 4 in Gemini CLI?"
    a: "Google sends you elsewhere. The Gemini CLI README, read 24 Dec 2026, says the tool is not tuned for the Gemini 4 series and points Gemini 4 users to Antigravity CLI."
---

Gemini 4 Argon is retired from the Gemini API, so how to use Gemini 4 now starts with another model. Since 15 December 2026, Google sends calls for Argon to Gemini 4 Carbon, at $4.00 input and $20.00 output per 1M tokens. To move, change the model ID, then check your limits. Checked 24 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. This guide follows Google's own pages, read on 24 Dec 2026. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers our own setup, the [Guides hub](/blog/topics/guides/) has more how to pages, and our [Gemini 4 Argon page](/blog/gemini-4-argon/) keeps the record of the model.

## What changed with Gemini 4 Argon?

Google deprecated it on the Gemini API, and Gemini 4 Carbon now answers its calls there. Google's [changelog](https://ai.google.dev/gemini-api/docs/changelog) entry of 15 December 2026 and its other pages, read 24 Dec 2026, put it this way:

- **Existing API projects:** calls to `gemini-4-argon` "automatically route to `gemini-4-carbon` at Gemini Carbon rates".
- **New API projects:** they "cannot call `gemini-4-argon`".
- **Google AI Studio:** Argon "is no longer available to select".
- **Antigravity:** the [models page](https://antigravity.google/docs/models) lists Argon for Enterprise only.
- **Google Cloud:** the [model page](https://docs.cloud.google.com/gemini/platform/models/gemini/4-argon) still lists Argon as generally available, with a retirement date of 13 October 2027 or later.
- **Google AI plans:** the [plans page](https://one.google.com/about/google-ai-plans/) names Gemini Neon and Gemini Carbon, and doesn't mention Argon.

## How do you move a project from Argon to Gemini 4 Carbon?

Change the model ID, then give Carbon more room to think. Google's [Carbon guide](https://ai.google.dev/gemini-api/docs/whats-new-gemini-4-carbon), read 24 Dec 2026, says the move "requires no request schema changes". Its steps:

1. Change the model string from `gemini-4-argon` to `gemini-4-carbon`, including any `agent_config` model overrides in Managed Agents.
2. Keep `thinking_level` at `medium`, which is the default, or set it to `low` for faster replies.
3. Raise `max_output_tokens` to at least 32,768.
4. Increase your HTTP timeouts, or set `background=True`.

A request then looks like this:

```bash
curl -X POST "https://generativelanguage.googleapis.com/v1beta/interactions" \
  -H "x-goog-api-key: $GEMINI_API_KEY" \
  -H 'Content-Type: application/json' \
  -H "Api-Revision: 2026-05-20" \
  -d '{
    "model": "gemini-4-carbon",
    "input": "Explain how AI works in a few words"
  }'
```

This is the REST call from Google's [quickstart](https://ai.google.dev/gemini-api/docs/quickstart), read 24 Dec 2026, with the model changed from `gemini-helium` to `gemini-4-carbon`. Carbon needs the paid tier, so check that billing is on.

<figure class="mg" data-scene="plane"><img src="/blog/assets/media/how-to-use-gemini-4-argon/plane.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Under the heading How do you call Gemini 4 Carbon from the API?, a laptop screen reads model: gemini-4-carbon. A paper plane carries a slip with the same words in a loop across to a blue post box labelled Gemini API, with a yellow sign reading paid tier. A second paper plane flies back and lands on the laptop with a slip that reads output. Tap the laptop to send another."><figcaption>A request names the model ID gemini-4-carbon, and the paid tier of the Gemini API sends back the output.</figcaption></figure>

## Will the move change your bill?

It may have changed already, on 15 December 2026, even though the price per token is the same. Google's changelog of 1 December 2026 says Carbon "can spend more thinking tokens on complex tasks, which can raise your output token spend and latency per request". Thinking tokens are billed as output. Compare a week of usage before and after 15 December 2026.

## Which Gemini model should you use now?

Our view: Carbon for the hardest long jobs, and a cheaper model for the rest. The descriptions come from Google's [guide to choosing a model](https://aistudio.google.com/docs/choosing-a-model) and the prices from its [pricing page](https://ai.google.dev/gemini-api/docs/pricing), both read 24 Dec 2026.

| Model ID | What Google says it is for | Input and output, per 1M tokens, 24 Dec 2026 | Free API tier |
| --- | --- | --- | --- |
| `gemini-4-carbon` | "long-horizon asynchronous work and deep verification" | $4.00 and $20.00 | No |
| `gemini-4-neon` | "complex, interactive software engineering, dense knowledge work, and science workflows" | $3.00 and $15.00 | No |
| `gemini-helium` | "high-volume workloads, parallel subagents, and complex everyday tasks" | $1.50 and $7.50 | Yes |

For more, see [Gemini 4 Carbon](/blog/gemini-4-carbon/), [Gemini 4 Neon](/blog/gemini-4-neon/) and [Gemini 4 Hydrogen](/blog/gemini-4-hydrogen/), the model Helium succeeds. [Gemini API pricing](/blog/gemini-api-pricing-2027/) covers batch and caching.

## Where can you use Gemini 4 without the API?

In the Gemini app, Google AI Studio and Antigravity, on a plan that includes the model you want. This is what Google's pages list on 24 Dec 2026:

| Route | Gemini 4 Carbon | A lighter choice |
| --- | --- | --- |
| Gemini app | Google AI Ultra | Neon on Pro, Helium on Plus |
| Google AI Studio | Google AI Ultra, or the paid API tier | Helium on every plan, Neon on paid Pro or Ultra |
| Antigravity | Paid Google AI Pro, or Ultra | Helium and Hydrogen on every plan |

<figure class="mg" data-scene="menu"><img src="/blog/assets/media/how-to-use-gemini-4-argon/menu.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Under the heading What do you need before you start?, a white menu titled Gemini 4 Carbon stands in a lilac holder. Four lines write themselves in and a yellow tag slides in beside each: Gemini app, Ultra; Google AI Studio, Paid tier or Ultra; Gemini API, Paid tier; and Antigravity, Paid Pro or Ultra. On the last line, Free tier, a strip of blue tape reads not available. Tap a line to underline it."><figcaption>What four routes to Gemini 4 Carbon need, from Google's pricing and plans pages and Antigravity's models page, read 24 Dec 2026.</figcaption></figure>

Search is a fifth route: Google AI Pro and Ultra get Gemini Carbon in AI Mode, in select countries, says Google's [plans page](https://one.google.com/about/google-ai-plans/).

<figure class="mg" data-scene="floating"><img src="/blog/assets/media/how-to-use-gemini-4-argon/floating.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Under the heading How do you use Gemini 4 Carbon in Antigravity?, a desk carries a name plate reading Antigravity. An apple, a notebook and a pencil lift off the desk and float. Two cards rise after them: desktop app and CLI. A yellow tag tied to the desk by a string reads Paid Pro or Ultra. Tap the desk to drop everything."><figcaption>Antigravity's models page, read 24 Dec 2026, lists Gemini 4 Carbon on paid Google AI Pro and on Ultra.</figcaption></figure>

## Can you use Gemini 4 in Gemini CLI or Munder Difflin?

Google does not recommend Gemini CLI for it; in Munder Difflin you can, through Antigravity. The [Gemini CLI README](https://github.com/google-gemini/gemini-cli), read 24 Dec 2026, says the tool is not tuned for the Gemini 4 series, and its [model list file](https://github.com/google-gemini/gemini-cli/blob/main/packages/core/src/config/models.ts) has no Gemini 4 entry. Our [Gemini CLI install guide](/blog/how-to-install-gemini-cli/) covers what still works there.

In Munder Difflin, the model picker for Antigravity lists Gemini 4 Carbon, Neon and Hydrogen. Our [Claude Code vs Antigravity](/blog/claude-code-vs-antigravity/) page compares the tool itself.

<link rel="stylesheet" href="/blog/assets/media/how-to-use-gemini-4-argon/motion.css"><script defer src="/blog/assets/media/how-to-use-gemini-4-argon/motion.js"></script>
