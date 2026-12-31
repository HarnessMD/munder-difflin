---
title: "Gemini 4 Carbon: Price, Access, Scores vs Argon (Dec 2026)"
seoTitle: "Gemini 4 Carbon (Dec 2026): Price, Access, Scores vs Argon"
description: "Gemini 4 Carbon costs $4 input and $20 output per 1M tokens and now answers Gemini API calls to Argon. Who can use it, and how the two compared."
date: 2026-10-29
updated: 2026-12-24
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gemini 4 carbon"
secondaryKeywords: ["gemini 4 carbon price", "gemini 4 carbon release date", "gemini 4 carbon vs argon", "gemini 4 carbon api", "fairwind program", "gemini 4 carbon benchmarks"]
tags: ["Concepts", "AI Agents", "Models"]
faq:
  - q: "When was Gemini 4 Carbon released?"
    a: "Google announced Gemini 4 Carbon on 28 October 2026 and gave it first to a subset of cyber defenders through the Fairwind Program. Google's post of 10 Nov 2026 made it available to developers, enterprises, scientists and consumers."
  - q: "How much does Gemini 4 Carbon cost?"
    a: "On 24 Dec 2026 Google's Gemini API pricing page lists Carbon on the paid tier at $4.00 per million input tokens and $20.00 per million output tokens, with cached input at $0.20. The introductory $2 and $10 ended on 30 November 2026. It is not on the Free tier."
  - q: "Can I use Gemini 4 Carbon in the Gemini API today?"
    a: "Yes, on the paid tier, with the model code gemini-4-carbon. Google's pricing page, read 24 Dec 2026, says it is not available on the Free tier."
  - q: "Was Gemini 4 Carbon better than Gemini 4 Argon?"
    a: "On Google's own figures, yes on safety and security tests: Carbon had a 0.0% attack success rate on Gray Swan's indirect prompt injection test against 0.7% for Argon, about 2x fewer unsupported claims, and more than 2x the success rate on secure code in internal tests. These are Google's numbers, published 28 Oct 2026."
  - q: "Should I use Carbon or Argon?"
    a: "Carbon, on the Gemini API. Argon is retired there: since 15 Dec 2026 calls to gemini-4-argon go to gemini-4-carbon at Carbon rates, and new projects can't call Argon. Google Cloud still lists it (24 Dec 2026). If you want faster answers, Google points to Gemini 4 Neon, at $3 input and $15 output per million tokens on 24 Dec 2026."
---

Gemini 4 Carbon is Google's frontier model for long, hard jobs, at $4.00 input and $20.00 output per million tokens on the paid tier of the Gemini API ([pricing page](https://ai.google.dev/gemini-api/docs/pricing)). Since 15 Dec 2026 it also answers calls to Gemini 4 Argon, which Google has retired from that API ([changelog](https://ai.google.dev/gemini-api/docs/changelog)). Checked 24 Dec 2026.

On 12 Nov 2026 Google added [Gemini 4 Hydrogen](/blog/gemini-4-hydrogen/), which it called its daily driver for agentic workflows. On 29 Dec 2026 Google said that an attacker had copied code from versions of Hydrogen and Carbon: [was Gemini hacked?](/blog/was-gemini-hacked/)

On 18 Nov 2026 Google added [Gemini 4 Neon](/blog/gemini-4-neon/), which its [developer guide](https://ai.google.dev/gemini-api/docs/whats-new-gemini-4-neon) places between Hydrogen and Carbon.

New models end up inside the agents you run. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. It runs engines such as Claude Code and Codex. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and the [Concepts hub](/blog/topics/concepts/) explains the terms.

## What is Gemini 4 Carbon?

Gemini 4 Carbon is the model Google placed above [Gemini 4 Argon](/blog/gemini-4-argon/), aimed at long engineering jobs and security work. Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/) of 28 October 2026 calls it "our strongest model with state-of-the-art cybersecurity and long horizon capabilities".

The post says Carbon is "built for sustained agentic workflows" and that Google's teams have seen it "run for days" on multi step engineering tasks, such as finding the root cause of subtle bugs across large codebases. It builds on Argon, which the same post says launched two weeks earlier.

<figure class="mg" data-scene="podium"><img src="/blog/assets/media/gemini-4-carbon/podium.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a two step podium stands empty. A sky blue block labelled Argon drops onto the lower step with a tag reading Off the Gemini API, then a lilac block labelled Carbon drops onto the higher step with a tag reading Open now. Tap the podium to drop them again."><figcaption>Google placed Carbon above Argon in its launch post of 28 Oct 2026, and Argon left the Gemini API on 15 Dec 2026.</figcaption></figure>

## Who can use Gemini 4 Carbon?

Paying Gemini API developers and Google AI Ultra subscribers, since 10 Nov 2026, and paid Google AI Pro subscribers in Antigravity (24 Dec 2026). Google's [post of that day](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-carbon-now-available/) says Carbon "is available via the API in Google AI Studio and Gemini for business for all paying developers and enterprises" and "is also rolling out to all Google AI Ultra subscribers in Google Antigravity, the Gemini app, and AI Mode in Search".

On 14 Nov 2026 the Gemini API [models page](https://ai.google.dev/gemini-api/docs/models) listed it as `gemini-4-carbon`, marked Stable on [its own page](https://ai.google.dev/gemini-api/docs/models/gemini-4-carbon). Antigravity's [models page](https://antigravity.google/docs/models), read 24 Dec 2026, now also lists Carbon on paid Google AI Pro plans, and as a planner model for Orchestrator.

Before that, Google's post of 28 Oct 2026 gave Carbon first to "a subset of cyber defenders" and planned to "gradually phase access to additional trusted partners" through its [Fairwind Program](https://deepmind.google/fairwind-program/). Google says it takes part in the U.S. government's voluntary process for testing models before release. The program gained a stricter tier on 16 Dec 2026, covered in our [Gemini Titanium](/blog/gemini-titanium/) guide.

Argon had opened in the same way on 13 October 2026. Google's [developer post](https://blog.google/innovation-and-ai/technology/developers-tools/build-with-gemini-4-argon/) of that day put it on the paid tier of the Gemini API, and in AI Studio and Google Antigravity for Google AI Ultra subscribers. Since 15 Dec 2026 new Gemini API projects can't call it. Google Cloud's [model page](https://docs.cloud.google.com/gemini/platform/models/gemini/4-argon), read 24 Dec 2026, still lists it, with a retirement date of 13 October 2027 or later.

<figure class="mg" data-scene="ticket"><img src="/blog/assets/media/gemini-4-carbon/ticket.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a row of three ticket stubs is torn off one at a time. They read Cyber defenders, Developers and Ultra subscribers, and each is stamped with a mint tick as it tears off."><figcaption>Carbon went to cyber defenders through Fairwind first, then to paying Gemini API developers and Google AI Ultra subscribers on 10 Nov 2026, per Google's post of that day.</figcaption></figure>

## How much does Gemini 4 Carbon cost?

Gemini 4 Carbon costs $4.00 per 1M input tokens and $20.00 per 1M output tokens on the paid tier, on Google's [pricing page](https://ai.google.dev/gemini-api/docs/pricing) read 24 Dec 2026. The introductory price ended on 30 Nov 2026.

| Gemini 4 Carbon, paid tier | Through 30 Nov 2026 | Since 1 Dec 2026 |
| --- | --- | --- |
| Input, per 1M tokens | $2.00 | $4.00 |
| Output, per 1M tokens, thinking included | $10.00 | $20.00 |
| Context caching, per 1M tokens | $0.10 | $0.20 |

The same page says Carbon "is not available on the Free tier". Argon cost the same, and its API calls are now billed at Carbon rates. [Gemini 4 Argon pricing](/blog/gemini-4-argon-pricing/) has the batch prices, and [Gemini API pricing](/blog/gemini-api-pricing-2027/) covers the cache write charge that starts on 12 Jan 2027.

## How did Gemini 4 Carbon compare to Argon?

On Google's numbers, Carbon was stronger on security work and safer in agent tasks. The test rows come from Google's launch post of 28 October 2026; the access and price rows come from the pricing page and [changelog](https://ai.google.dev/gemini-api/docs/changelog) read on 24 Dec 2026.

| Checked 24 Dec 2026 | Gemini 4 Carbon | Gemini 4 Argon |
| --- | --- | --- |
| Who can use it | Paid tier of the Gemini API | Retired from the Gemini API; calls from existing projects go to Carbon |
| Price per 1M tokens | $4 in, $20 out | Billed at Carbon rates |
| Gray Swan indirect prompt injection, attack success | 0.0% | 0.7% |
| Unsupported claims, internal test | About 2x fewer | Baseline |
| Secure code success, internal test | More than 2x | Baseline |

Google also gives these Carbon results on their own, from external tests it says were "evaluated without guardrails": 88.2% on SEC-bench Pro for finding vulnerabilities, 54.8% on ExploitGym for exploitation, and 71.0% on Collinear's CWE-bench for patching. Google says Carbon ranks first on version 5.0 of the Artificial Analysis Intelligence Index at 59, and fourth on WebDev Arena at 1768, up 89 points.

<figure class="mg" data-scene="scale"><img src="/blog/assets/media/gemini-4-carbon/scale.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a balance scale tips as two weights drop onto its pans. The weight labelled Argon reads 0.7%, the weight labelled Carbon reads 0.0%, and a card below reads Prompt injection."><figcaption>Gray Swan indirect prompt injection attack success: 0.7% for Argon, 0.0% for Carbon, per Google's post of 28 Oct 2026.</figcaption></figure>

## What did Google change in how Carbon behaves?

Google lists these changes in its post of 28 Oct 2026, each from its own testing:

- **Fewer shortcuts.** Successful cheating on Terminal-Bench 4.0 fell to 0.0%, with attempts at 0.4%, and high severity misalignment alerts in live coding with Google's teams dropped "by almost 80%".
- **More honest output.** About 2x fewer unsupported claims than Argon. Carbon puts caveats in the deliverable or lists what is still needed instead of fabricating.
- **Asks when unclear.** It fetches sources and shows the user discrepancies before acting.
- **Stays in scope.** Overreach fell 26% and under service 29%.

Our view: these are vendor numbers from one post, so read them as Google's claims until outside tests appear. If your code still names Argon, [how to move a project to Carbon](/blog/how-to-use-gemini-4-argon/) has the steps.

## Gemini 4 Carbon at a glance, checked 24 Dec 2026

| | Gemini 4 Carbon |
| --- | --- |
| Maker | Google DeepMind |
| Announced | 28 Oct 2026 |
| Access | Cyber defenders through Fairwind first, then paying Gemini API developers and Google AI Ultra subscribers since 10 Nov 2026, and paid Google AI Pro subscribers in Antigravity (24 Dec 2026) |
| Launch price | $2 input and $10 output per 1M tokens through 30 Nov 2026 |
| Price since 1 Dec 2026 | $4 input and $20 output per 1M tokens |
| Cached input | 95% off the input price |
| Public model ID | `gemini-4-carbon`, stable, per the [models page](https://ai.google.dev/gemini-api/docs/models/gemini-4-carbon) on 14 Nov 2026 |
| In the Gemini API pricing page | Yes, [paid tier only](https://ai.google.dev/gemini-api/docs/pricing), 24 Dec 2026 |

<link rel="stylesheet" href="/blog/assets/media/gemini-4-carbon/motion.css"><script defer src="/blog/assets/media/gemini-4-carbon/motion.js"></script>
