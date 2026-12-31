---
title: "Gemini Transcribe 1: Google's New Speech to Text Model (Dec 2026)"
seoTitle: "Gemini Transcribe 1 (Dec 2026): Limits, API and Where to Use It"
description: "Gemini Transcribe 1 is Google's new speech to text model: 8 hour audio, 8 speakers, 1,000 custom terms, 93 languages. API names, checked 12 Dec 2026."
date: 2026-12-12
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gemini transcribe 1"
secondaryKeywords: ["gemini transcribe live 1", "gemini-transcribe-1", "gemini speech to text", "gemini transcribe api", "gemini transcription model"]
tags: ["Concepts", "AI Agents", "Models"]
faq:
  - q: "What is Gemini Transcribe 1?"
    a: "Gemini Transcribe 1 is Google's speech to text model for pre recorded audio, launched 10 Dec 2026. Google says it handles recordings up to 8 hours long with word level timestamps, separates up to 8 speakers on recordings under 15 minutes and supports 93 languages."
  - q: "What is the difference between Gemini Transcribe 1 and Gemini Transcribe Live 1?"
    a: "Gemini Transcribe Live 1 is for real time streaming, such as voice agents and 8kHz phone calls, and supports 88 languages. Gemini Transcribe 1 is for batch transcription of recordings up to 8 hours and supports 93 languages. Both take up to 1,000 custom terms."
  - q: "What is the Gemini Transcribe 1 model ID?"
    a: "gemini-transcribe-1 for audio files and gemini-transcribe-live-1 for live streaming, per Google Cloud's Gemini Transcribe 1 docs read 12 Dec 2026."
  - q: "Where can I use Gemini Transcribe 1?"
    a: "Google says developers get it today through the Gemini API and Google AI Studio, businesses in Gemini for business, and consumers in the Gemini app and YouTube automatic captions, with Chrome and Google Antigravity rolling out."
  - q: "How accurate is Gemini Transcribe 1?"
    a: "Google says that on Artificial Analysis, Gemini Transcribe 1 reaches 2.2% non streaming word error rate, down from 2.6% for Gemini 3.5 Transcribe. These are Google's own figures from its 10 Dec 2026 launch post."
---

Gemini Transcribe 1 is Google's new speech to text model for recordings: up to 8 hours of audio in one request, word level timestamps, up to 8 speakers and 1,000 custom terms. Its sibling, Gemini Transcribe Live 1, handles live streams. Google launched both on 10 Dec 2026. Checked 12 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gemini-transcribe-1&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Gemini Transcribe 1 | Gemini Transcribe Live 1 | Source, read 12 Dec 2026 |
| --- | --- | --- | --- |
| Built for | Recorded audio | Live streaming | [Google launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) |
| Model ID | `gemini-transcribe-1` | `gemini-transcribe-live-1` | [Google Cloud docs](https://docs.cloud.google.com/gemini/platform/models/gemini/transcribe-1) |
| Longest audio | 8 hours | 10 minutes per connection | Google Cloud docs |
| Languages | 93 | 88 | Google launch post |
| Custom terms | Up to 1,000 | Up to 1,000 | Google launch post |
| Speakers | Up to 8, under 15 minutes | Not supported | Google Cloud docs |

Google's launch post is dated 10 Dec 2026, and its [Hacker News thread](https://news.ycombinator.com/item?id=50841026) showed 585 points on 12 Dec 2026.

## What is Gemini Transcribe 1?

It is the batch half of a pair of new Google speech to text models. Google's [launch post](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/) says Gemini Transcribe 1 is "Built for batch transcription on audio up to 8 hours long, offering word-level timestamps and recognition of up to 8 speakers on recordings under 15 minutes."

Gemini Transcribe Live 1 is the streaming half: "Built for real-time streaming cascaded voice agents and live phone calls (8kHz telephony)". Google says these are "our first Gemini Audio models to use a new naming system". Google calls Gemini 3.5 Transcribe Live and Gemini 3.5 Transcribe their predecessors. For a voice model that talks back, see [is NVIDIA PersonaPlex free for business calls](/blog/is-nvidia-personaplex-free/).

<figure class="mg" data-scene="tape"><img src="/blog/assets/media/gemini-transcribe-1/tape.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky blue cassette tape spins its two yellow reels, and a long soft white paper strip feeds out of it with lines of text. Three lilac tabs pop up along the strip reading 8 hours, 8 speakers and 93 languages. Tapping the cassette spins the reels again and the strip feeds out once more."><figcaption>Gemini Transcribe 1 limits: 8 hours, 8 speakers, 93 languages, from Google's launch post of 10 Dec 2026.</figcaption></figure>

## What can Gemini Transcribe 1 do?

It turns long recordings into text with timing, speaker labels and the right spelling of your terms. Google lists these features:

- **Long audio.** Up to 8 hours in one request, "~30% faster than Gemini 3.5 Transcribe", in Google's words.
- **Word level timestamps.** For "synced captions, subtitle alignment, and compliance review tools".
- **Speakers.** Up to 8 on recordings under 15 minutes. Google Cloud's docs mark attribution for 3 or more speakers as Experimental.
- **Custom vocabulary.** Teams "can pass up to 1,000 domain-specific terms in a single request", such as drug names or ticker symbols.
- **Language tags.** Both models "automatically identify and return the language tags of the spoken audio".

Google Cloud's [docs](https://docs.cloud.google.com/gemini/platform/models/gemini/transcribe-1) add two modes. VERBATIM, the default, keeps every "um" and false start. SMART removes filler words and resolves spoken corrections, but it "is incompatible with word_timestamp and diarization". In the docs' example, SMART turns a line with "um", "uh" and "wait no" into "For the meeting, I think we should invite Bob and Carol."

<figure class="mg" data-scene="sieve"><img src="/blog/assets/media/gemini-transcribe-1/sieve.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a mint kitchen sieve shakes, and word tiles drop into it. Small yellow tiles reading um and uh fall through the mesh, while blue tiles reading Bob and Carol stay inside. A label beside the sieve switches from VERBATIM to SMART. Tapping the sieve shakes it again."><figcaption>SMART mode drops filler words, and VERBATIM keeps them, per Google Cloud's docs read 12 Dec 2026.</figcaption></figure>

## How accurate is Gemini Transcribe 1?

Google says it is more accurate than its predecessor. In Google's own figures, on Artificial Analysis "Gemini Transcribe 1 achieves 2.2% on non-streaming WER, down from 2.6%", where WER is word error rate. Gemini Transcribe Live 1 "reaches a 2.6% streaming WER (#3 overall)".

On FLEURS, Google says both models "deliver consistently low word error rates across 25 major languages, with 19 below 5% WER/CER". These are the vendor's own figures, read 12 Dec 2026.

## Where can you use Gemini Transcribe 1?

Developers can use it today in the Gemini API and Google AI Studio. Google's launch post lists three groups:

- **Developers:** "Available today via the Gemini API and Google AI Studio."
- **Enterprises:** "Generally available in Gemini for business via API and the console."
- **Consumers:** "Available today in the Gemini app and on YouTube for automatic captions on all videos, including Shorts, and rolling out on Chrome and Google Antigravity."

Google's launch post names no price. Check the Gemini API pricing page before you send hours of audio.

<figure class="mg" data-scene="mailbox"><img src="/blog/assets/media/gemini-transcribe-1/mailbox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow mailbox opens its flap and three envelopes slide out one by one: a blue envelope reading Gemini API, a lilac envelope reading AI Studio, a mint envelope reading Gemini app. A sky blue flag on the mailbox pops up. Tapping the mailbox sends the envelopes out again."><figcaption>Where Gemini Transcribe 1 is available, from Google's launch post of 10 Dec 2026.</figcaption></figure>

## How do you start with the Gemini Transcribe 1 API?

Call `gemini-transcribe-1` for a recorded file, or `gemini-transcribe-live-1` over the Gemini Live API for a stream. Google Cloud's docs say a file up to 8 hours goes through the Interactions API, and that `background=True` avoids "client request timeouts". To try streaming with no code, the docs point to the Gemini Live API page of the studio, where you can record or upload audio.

Our view: use Gemini Transcribe 1 in VERBATIM mode when you need timestamps or speaker labels, and SMART mode for notes you will read, since the two do not mix.

For Google's live voice model, see [Gemini 4 Live: Price, API and Where to Use It (Dec 2026)](/blog/gemini-4-live/). For a free tool that runs on your own computer, see [Buzz: free, offline Whisper transcription for a long recording](/blog/buzz-whisper-transcription/). To try a small model in your browser, see [what TinyASR is](/blog/what-is-tinyasr/). Gemini CLI is one of the engines you can run in Munder Difflin on our Pro, Max and Teams plans; [download it here](https://harnessmd.com/download?src=gemini-transcribe-1&cta=end).

## Sources

- [Google: Accurate, robust transcription for real-world audio](https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/), 10 Dec 2026, read 12 Dec 2026
- [Google Cloud: Gemini Transcribe 1 docs](https://docs.cloud.google.com/gemini/platform/models/gemini/transcribe-1), read 12 Dec 2026
- [Hacker News: Gemini Transcribe 1](https://news.ycombinator.com/item?id=50841026), read 12 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/gemini-transcribe-1/motion.css"><script defer src="/blog/assets/media/gemini-transcribe-1/motion.js"></script>
