---
title: "What Is TinyASR? Telegram's Speech to Text Model That Runs on Your Device"
seoTitle: "What Is TinyASR? Telegram's Speech to Text Model"
description: "TinyASR is Telegram's free speech to text model: packs of about 34 MB, 75 languages, on your own device. How to try it, where it wins and where it loses."
date: 2026-12-28
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "tinyasr"
secondaryKeywords: ["what is tinyasr", "telegram speech to text", "offline speech to text", "on device speech to text"]
tags: ["Concepts", "Voice", "Privacy"]
faq:
  - q: "Is TinyASR free?"
    a: "Yes. The code and models are free under the GNU GPL, version 3 or later. The condition: if you distribute an app that contains them, you release that app's source code too. The makers' model card, read 28 Dec 2026, asks for this as well."
  - q: "Is TinyASR better than Whisper?"
    a: "It depends on the language. In the makers' own benchmark, read 28 Dec 2026, Whisper Large v3 has the lower error rate in five of six English tests, all but meetings. Over all 197 tests both models took, TinyASR has it in 141, by our count of the table."
  - q: "Does TinyASR work offline?"
    a: "The recognition runs on your device. A language pack has to be downloaded first. The makers' demo page, read 28 Dec 2026, says no audio leaves the device."
  - q: "Which languages does TinyASR support?"
    a: "The model card, read 28 Dec 2026, says 75, counting some written variants of one language separately. They come in 38 packs, and you load the pack for the language you need. English shares one with Russian and Ukrainian."
  - q: "Does Telegram use TinyASR?"
    a: "Yes, in its Android app. Telegram's public Android code, read 28 Dec 2026, uses it for dictation, for live captions in group calls (off by default) and to turn voice messages into text on the phone. With Premium, voice messages outside secret chats are transcribed in the cloud unless you switch that to the device. A setting on Telegram's side decides which accounts get speech features, so you may not see them."
---

TinyASR is a free speech to text model published by Telegram. It turns voice notes and recordings into text on your own phone or computer, from language packs of about 34 MB, in 75 languages. If you handle recordings you'd rather not upload, you can try it in a browser. Checked 28 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-tinyasr&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is TinyASR, and what do you get?

It's a small speech recognition library with a set of language packs. ASR is short for automatic speech recognition. Telegram's [Hugging Face page](https://huggingface.co/TelegramMessenger/TinyASR) for it dates from 17 Dec 2026, and the code is on [GitHub](https://github.com/dkaraush/tinyasr), in a developer's own account. From the two pages, read 28 Dec 2026:

* **Size:** about 30 to 38 MiB to download per pack, and roughly 40 to 46 MB of memory for the loaded pack.
* **Speed:** about 39 times faster than real time on a Samsung Galaxy Z Fold7 on one page, 48 times on the other. At those speeds, an hour of sound takes 75 to 92 seconds. Expect a cheaper phone to be slower.
* **Text:** punctuation, capital letters and a time for each word. It can write live while you speak, then go over a finished recording again for a better result.

You may read that one 34 MB file knows all 75 languages. It doesn't. There are 38 packs, most of them for one to three languages. Hindi, for example, shares a pack with Urdu and Marathi. A separate file of about 4 MiB guesses which language it hears.

<figure class="mg" data-scene="sweets"><img src="/blog/assets/media/what-is-tinyasr/sweets.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person stands in a sweet shop in front of a wall of small glass jars, labelled 38 packs. They point at one jar, and an agent on a ladder takes it down and tips one small sweet into the person's phone, labelled Hindi, Urdu, Marathi. The phone licks its lips and starts to write. The other jars stay on the wall. Tapping the scene plays it again."><figcaption>You load the pack you need, not the whole shop.</figcaption></figure>

## How do you try TinyASR without installing anything?

Use the makers' [demo page](https://dkaraush.github.io/tinyasr/web/), which runs the model inside your browser:

1. **Open the page** and wait until the buttons can be pressed.
2. **Pick the language** in the menu, then in the second one if it shares a pack. **Auto-detect language** can't choose seven languages on the list, Arabic, Thai and Cantonese included. A pack downloads the first time you use it.
3. **Press Record** and speak, or choose **Transcribe a file…** for a sound or video file.
4. **Check the text.** Click a word to hear the recording from that point.
5. **Copy the text** into your own document.

The page says "no audio leaves the device". That is the makers' promise for their demo. An app that somebody else builds with TinyASR can still send your sound or text elsewhere, so read that app's own privacy page.

<figure class="mg" data-scene="butterflies"><img src="/blog/assets/media/what-is-tinyasr/butterflies.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person sits at a desk and speaks, and the words fly out of their mouth as small blue butterflies, labelled your voice. They flutter towards an open window. A small agent climbs out of the phone, closes the window, and the butterflies land one by one on an open notebook and turn into lines of text, labelled stays on the device. Tapping the scene plays it again."><figcaption>In the makers' demo, the words land in your notebook, not on a server.</figcaption></figure>

Ask the people in a recording before you make it or turn it into text. The rules differ by country and by employer.

## How accurate is TinyASR?

It's strong for its size, and the gap to its rivals depends on the language. The numbers below are word error rates from the [makers' benchmark](https://dkaraush.github.io/tinyasr/benchmark.html), read 28 Dec 2026: roughly, how many words out of 100 come out wrong. Lower is better.

| Test | TinyASR | Apple Speech | Google ML Kit | Whisper Large v3 |
| --- | --- | --- | --- | --- |
| English, read aloud | 7.8 | 7.4 | 11.6 | 4.1 |
| English, meetings | 27.7 | 20.6 | 38.9 | 38.5 |
| Spanish, read aloud | 5.7 | 4.9 | 7.4 | 2.8 |
| Hindi, read aloud | 10.4 | 26.1 | 26.5 | 27.5 |
| Bengali, read aloud | 14.4 | 71.4 | no result | 75.3 |
| Arabic, read aloud | 5.0 | no result | no result | 9.3 |

The read aloud rows are the FLEURS test. The meetings row is AMI, recorded with headset microphones. For Hindi, Bengali and nine more languages of South Asia, the benchmark notes that Apple's output came in Latin letters and was scored by way of transliteration, so treat that gap with care. Whisper Large v3 is a 3.1 GB download.

### Is it really far ahead of Apple?

Only in the languages of South Asia, if you mean Apple Speech. The benchmark's headline averages are 12.3 for TinyASR and 29.5 for Apple Speech. But TinyASR's covers 209 tests and Apple's only 70, so they can't be set side by side.

We counted the 70 tests both took, from the makers' table. TinyASR averages 14.0 there, against Apple's 29.5, and has the lower error rate in 35 of them. Apple has it in the other 35. But 29 of TinyASR's 35 wins are in those eleven languages of South Asia, Hindi, Urdu, Bengali and Tamil among them, where it wins every shared test. In the other ten languages, Apple wins 35 of 41, with every test in Spanish, French, Italian, Portuguese and Simplified Chinese. Against Apple Dictation, a separate column in the makers' table, TinyASR wins 108 of 114.

<figure class="mg" data-scene="hurdles"><img src="/blog/assets/media/what-is-tinyasr/hurdles.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two small agents run on a sunny track. One jumps a very long row of hurdles, labelled 209 tests, the other a short row, labelled 70 tests. A judge holds up two averages, frowns and tears up the card. Then both agents run the same short row side by side and reach the line together, labelled 35 each. Tapping the scene plays it again."><figcaption>Compare runners on the same hurdles.</figcaption></figure>

These are the makers' own figures, and your recordings will differ. In the English meetings row, more than a quarter of the words are wrong.

## When should you use something else?

Pick another tool, or check twice, in these cases:

* **You use English and want the fewest mistakes.** Whisper Large v3 does better in five of the six English tests. Meetings are the exception: there it gets 38.5 and TinyASR 27.7. [Buzz](/blog/buzz-whisper-transcription/) is a free app that runs Whisper models on your own computer.
* **You want to talk instead of type.** [Handy](/blog/handy-speech-to-text/) puts your words into any text box on a computer.
* **Amounts matter.** An [open report](https://github.com/dkaraush/tinyasr/issues/12) in the project's tracker, read 28 Dec 2026, says that Italian amounts lose a zero: 20,000 is written as 2,000. Whatever the language, listen again to every number, name and date.

## Can your company build TinyASR into an app?

Yes, with a condition. The license is the [GNU GPL](https://github.com/dkaraush/tinyasr/blob/main/LICENSE), version 3 or later. If you distribute an app that contains the library or the models, you release that app's source code too, and the makers' model card asks for the same. The license lets you run and change TinyASR for yourself without that duty, as long as you don't pass it on. If you sell a closed app, ask a lawyer first: on 6 Dec 2026 the developer [turned down](https://github.com/dkaraush/tinyasr/issues/14) a request for a separate license. This isn't legal advice.

Developers get a Rust library, a C interface and a version for the browser. Scripts and model files to train or adapt a pack are published as well, but you bring your own recordings.

Once you have the text, an agent can sort it into decisions and tasks. [Munder Difflin](https://harnessmd.com/download?src=what-is-tinyasr&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 28 Dec 2026: the [model card](https://huggingface.co/TelegramMessenger/TinyASR), the [code and README](https://github.com/dkaraush/tinyasr), the [benchmark](https://dkaraush.github.io/tinyasr/benchmark.html), the [demo](https://dkaraush.github.io/tinyasr/web/) and [Telegram for Android's code](https://github.com/TelegramMessenger/Telegram-Android).

<link rel="stylesheet" href="/blog/assets/media/what-is-tinyasr/motion.css"><script defer src="/blog/assets/media/what-is-tinyasr/motion.js"></script>
