---
title: "Gemini 4 Live: Price, API and Where to Use It (Dec 2026)"
seoTitle: "Gemini 4 Live: Price, API and Where to Use It"
description: "Gemini 4 Live is Google's real time voice model, announced 2 Dec 2026 with Gemini 4 Live Translate. Prices per 1M tokens, model codes and where to use it."
date: 2026-12-03
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gemini 4 live"
secondaryKeywords: ["gemini 4 live translate", "gemini 4 live price", "gemini 4 live api", "gemini-4-live", "gemini live translate languages"]
tags: ["Concepts", "AI Agents", "Models"]
faq:
  - q: "When was Gemini 4 Live released?"
    a: "Google announced Gemini 4 Live and Gemini 4 Live Translate on 2 Dec 2026. The Gemini API changelog for December 2, 2026 lists both as released on the Gemini Live API, with the model codes gemini-4-live and gemini-4-live-translate."
  - q: "How much does Gemini 4 Live cost?"
    a: "On Google's pricing page, read 3 Dec 2026 IST, the Paid Tier charges $3.00 per 1M audio input tokens (or $0.005/min) and $12.00 per 1M audio output tokens (or $0.018/min). Text input is $0.75 and text output $4.50 per 1M tokens. The Free Tier is \"Free of charge\"."
  - q: "How many languages does Gemini 4 Live Translate support?"
    a: "Google says more than 70 languages. The Gemini API changelog of December 2, 2026 adds \"(4,900+ language pairs)\" and says translation starts \"in under two seconds\"."
  - q: "Where can I use Gemini 4 Live?"
    a: "Google says Gemini 4 Live is already available in Antigravity and the Gemini app, and is rolling out in Search, Google AI Studio and the Gemini Live API. Gemini for business and Google's intelligent eyewear, launching 10 Dec 2026, are coming soon. The same post's closing list says \"In preview in Antigravity, Google AI Studio, and the Gemini Live API\" for developers."
  - q: "Is Gemini 4 Live free in the Gemini API?"
    a: "The Free Tier lists it as \"Free of charge\", and the row \"Used to improve our products\" reads Yes there. On the Paid Tier that row reads No. Both per Google's pricing page, read 3 Dec 2026 IST."
---

Gemini 4 Live is Google's real time voice model and Gemini 4 Live Translate its live speech translation model, both [announced by Google](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/) on 2 Dec 2026. Google says Gemini 4 Live is already available in Antigravity and the Gemini app, and both are rolling out in Google AI Studio and the Gemini Live API. Checked 3 Dec 2026.

[Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its agents run on engines such as Claude Code, Codex and Gemini CLI.

## What is Gemini 4 Live?

Gemini 4 Live is Google's real time voice model for spoken conversations and voice agents, and in the Gemini API it replaces Gemini 3.8 Live. Google's launch post of 2 Dec 2026 says both new models build on "the capabilities of Gemini 3.8 Live and Gemini 3.5 Live Translate".

Google's [model page](https://ai.google.dev/gemini-api/docs/models/gemini-4-live), read 3 Dec 2026, says "Gemini 4 Live replaces both Gemini 3.8 Live and Gemini 3.8 Live Extended Thinking with a single `gemini-4-live` endpoint." It lists `gemini-4-live` as stable, with text, images, audio and video in, text and audio out, and an input token limit of 131,072.

In Google's own figures, Gemini 4 Live "is more than 3x faster than Gemini 3.8 Live, cutting initial latency down to 0.39 seconds (from over a second in our previous generation)". The Gemini API [changelog](https://ai.google.dev/gemini-api/docs/changelog) for December 2, 2026 calls this "Time to First Audio", the wait before first audio plays.

Developers can also adjust thinking levels. The model page lists a fast default mode and a deeper mode (`LOW`, `MEDIUM` or `HIGH`) that "Runs background reasoning for multi-step tasks while speaking updates." At high thinking, Google's own figures of 2 Dec 2026 say "It reaches a 79.6% Tau Voice v2 score (up from 65.1% on Gemini 3.8 Live)".

<figure class="mg" data-scene="walkietalkie"><img src="/blog/assets/media/gemini-4-live/walkietalkie.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two soft white walkie talkies stand side by side on a sky shelf. A lilac sound wave leaves the first one, labelled Gemini 3.8 Live, after a long pause marked over a second. A mint wave leaves the second one, labelled Gemini 4 Live, after 0.39 seconds, and a yellow tag reading more than 3x faster lands between them. Tap a walkie talkie to replay its wave."><figcaption>Gemini 4 Live cuts initial latency to 0.39 seconds, from over a second on Gemini 3.8 Live: more than 3x faster, in Google's own figures of 2 Dec 2026.</figcaption></figure>

## What does Gemini 4 Live Translate do?

Gemini 4 Live Translate turns live speech in one language into speech in another, across more than 70 languages, Google says. The changelog of December 2, 2026 adds "(4,900+ language pairs)" for `gemini-4-live-translate`.

Google's own figures put the start time at under two seconds. The launch post says it "cuts initial translation latency nearly in half", "reducing wait times from over three seconds to under two seconds". It also has improved echo handling, which Google says keeps the model "from picking up and re-translating its own speaker audio".

To compare models, Google says "we ran automated benchmarks across 1,500 speech segments spanning 12 language pairs from FLORAS, ACL 60/60, and MCIF." On those, Google says the model has "the fastest start time" among the models it evaluated. These are Google's own runs.

In the Google Translate app on Android and iOS, Google says listeners can "pair any headphones to hear live speech translated across more than 70 languages in nearly half the time". In Google Meet, "eligible Google AI subscribers and eligible Workspace customers get lower-latency, more accurate speech translation" inside calls. Our page on [the Google Translate camera offline](/blog/google-translate-camera-offline/) is about the camera and printed text, not live speech.

<figure class="mg" data-scene="headphones"><img src="/blog/assets/media/gemini-4-live/headphones.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A pair of sky headphones hangs on a soft white stand. A blue dial below them turns from over three seconds down to under two seconds, then a yellow card reading more than 70 languages drops beside the stand and the ear cups glow mint. Tap the headphones to turn the dial again."><figcaption>Gemini 4 Live Translate cuts wait times from over three seconds to under two seconds across more than 70 languages, in Google's own figures of 2 Dec 2026.</figcaption></figure>

## Where can you use Gemini 4 Live?

Google says Gemini 4 Live is already available in Antigravity and the Gemini app, and is rolling out in Search, Google AI Studio and the Gemini Live API. In Google's words from the launch post of 2 Dec 2026:

- **Already available:** Gemini 4 Live "is already available in Antigravity and the Gemini app".
- **Rolling out:** Gemini 4 Live "is rolling out in Search". "Both models are rolling out in Google AI Studio and the Gemini Live API." Gemini 4 Live Translate "is rolling out in Google Translate and Google Meet."
- **Coming soon:** both models "are coming soon to Gemini for business and our newly announced intelligent eyewear with Gemini built-in". Google says the eyewear is "launching December 10", so 10 Dec 2026.

The closing list of the same post words two things differently. For developers it says Gemini 4 Live is "In preview in Antigravity, Google AI Studio, and the Gemini Live API". It also lists Google Meet speech translation "for eligible Workspace subscribers" under "Coming soon".

In [Antigravity](/blog/what-is-google-antigravity/), Google's agent app, Gemini 4 Live "powers native voice mode across the desktop app and CLI". Google adds that "High-impact actions, meanwhile, still require a click."

<figure class="mg" data-scene="bunting"><img src="/blog/assets/media/gemini-4-live/bunting.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A string of bunting stretches across a white wall. Flags pop up one after another in yellow, sky, mint, lilac and blue, reading Gemini app, Google Translate, Google Meet, Google AI Studio and Antigravity. A last soft white flag reading eyewear, 10 Dec hangs folded at the end. Tap the string to wave the flags."><figcaption>Google's launch post of 2 Dec 2026 names the Gemini app, Google Translate, Google Meet, Google AI Studio and Antigravity, with the eyewear launching 10 Dec 2026.</figcaption></figure>

## How much does Gemini 4 Live cost?

On the Paid Tier, Gemini 4 Live costs $3.00 per 1M audio input tokens and $12.00 per 1M audio output tokens, per Google's [pricing page](https://ai.google.dev/gemini-api/docs/pricing), read 3 Dec 2026 IST:

| Paid Tier, per 1M tokens in USD | Gemini 4 Live (`gemini-4-live`) | Gemini 4 Live Translate (`gemini-4-live-translate`), Standard |
| --- | --- | --- |
| Input, text | $0.75 | Not listed |
| Input, audio | $3.00 or $0.005/min | $3.50 or $0.0053/min |
| Input, image or video | $1.00 or $0.002/min | Not listed |
| Output, text | $4.50 | Not listed |
| Output, audio | $12.00 or $0.018/min | $21.00 or $0.0315/min |
| Free Tier | Free of charge. | Free of charge. |
| Used to improve our products | Free Tier Yes, Paid Tier No | Free Tier Yes, Paid Tier No |

For Gemini 4 Live the output row is "Output price (including thinking tokens)". The changelog says token pricing "matches Gemini 3.8 Live" for Gemini 4 Live and "matches Gemini 3.5 Live Translate" for the translation model.

## What can developers build with it?

Developers can build voice agents, live translators and assistants that watch a camera, through Google AI Studio and the Gemini Live API. Google lists these tools in its launch post of 2 Dec 2026:

- **Voices:** "more than 2,000 production-ready voices to both Gemini 4 Live and Gemini 4 Live Translate".
- **Custom voices:** "custom voice replication is also available to Tier 3 projects in the Gemini API, backed by verbal consent verification and safety guardrails." The model page adds "Designed voices are not supported."
- **Proactive video:** Gemini 4 Live "can analyze a live camera or screen feed and speak up when the scene changes", "Available via a toggle in Google AI Studio and in preview in the Gemini Live API".
- **Phone and video:** Google names LiveKit, Agora, and Stream as "real-time voice and telephony platforms" that connect voice agents and live translation "to existing phone lines, web apps, and live video streams".

Our view: 0.39 seconds is Google's own figure, so time your own calls before you promise it to users.

For Google's new image model, see [Nano Banana 3: Price, API and Where to Use It (Dec 2026)](/blog/nano-banana-3/).

Related: [Gemini 4 Neon](/blog/gemini-4-neon/), the [Munder Difflin install guide](/blog/how-to-install-and-use-munder-difflin/), [what is Gemini CLI](/blog/what-is-gemini-cli/) and the [blog](/blog/).

<link rel="stylesheet" href="/blog/assets/media/gemini-4-live/motion.css"><script defer src="/blog/assets/media/gemini-4-live/motion.js"></script>
