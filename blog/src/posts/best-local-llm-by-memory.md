---
title: "Best Local LLM for Your Computer, by Memory: 8 GB to 64 GB and Up"
seoTitle: "Best Local LLM by Memory: 8, 16, 24, 32, 48, 64 GB"
description: "Best local LLM for 8, 16, 24, 32, 48 and 64 GB of memory: which open weights models fit, which to try first for which job, and the licence of each."
date: 2026-12-29
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "best local llm"
secondaryKeywords: ["best local llm for coding", "best local llm for mac", "best local llm 16gb", "local llm leaderboard", "local llm memory requirements"]
tags: ["Guides", "Models", "Local-First", "Ollama"]
faq:
  - q: "What is the best local LLM for 8 GB of memory?"
    a: "We found no good answer for coding. For short text jobs our first try is Gemma 4 E2B, or E4B on an 8 GB graphics card. Google's page, read 27 Dec 2026, puts the 4 bit versions at about 2.9 GB and 4.5 GB to load, before any context."
  - q: "What is the best local LLM for a 16 GB Mac?"
    a: "Our first try is Gemma 4 12B, at about 6.7 GB to load in 4 bit form by Google's page. Ora Computing's two small Muse Glimmer 1.5 builds need 14.0 and 15.8 GB of Mac memory at full context, more than the 75% or so of 16 GB that macOS gives the graphics part by default. With a shorter context the smaller one may fit: Ora measured 9.5 GB at 65,536 tokens, on a PC card."
  - q: "What is the best local LLM for coding?"
    a: "Muse Glimmer 1.5 is our first try, from 16 GB of graphics memory or a 24 GB Mac. On Hugging Face's preview index, data of 27 Dec 2026, its builds in our table score from 71.2 to 75.65."
  - q: "Can a PC run a local LLM without a big graphics card?"
    a: "Partly. Hugging Face's page says llama.cpp can keep part of a mixture of experts model in ordinary RAM. Its example is a 4 bit Qwen4-35B-A3B: 9.7 GB on the card plus 21.9 GB of RAM, and 11.8 GB more for its tables unless they stay on the SSD. It says that runs several times slower than its own tests, and that it did not measure it."
  - q: "Are these models open source?"
    a: "We call them open weights: you can download the model itself, on the terms of its licence. Muse Glimmer 1.5, Qwen4-35B-A3B and Gemma 4 carry Apache 2.0 on their cards. Mistral 5 Nano Preview has its own licence with a revenue limit."
---

Our pick for the best local LLM to try first is Muse Glimmer 1.5, if you have a 16 GB graphics card, a 24 GB Mac or more. With 8 GB, or a 16 GB Mac, start with a small Gemma 4. For one person or a small team with an ordinary computer. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=best-local-llm-by-memory&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Which open weights models fit your memory?

From 16 GB of graphics memory up, Muse Glimmer 1.5 does. The picks are ours. Each cell gives the memory needed, then the score out of 100 on Hugging Face's [Local LLM Leaderboard](https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard), data of 27 Dec 2026.

| Memory | PC graphics card | Mac |
| --- | --- | --- |
| 8 GB | Gemma 4 E4B: 4.5 GB plus context, no score | Gemma 4 E2B: 2.9 GB plus context, no score |
| 16 GB | Muse Glimmer 1.5, Ora 3.1 bit: 15.3 GB, 75.65 | Gemma 4 12B: 6.7 GB plus context, no score |
| 24 GB | Muse Glimmer 1.5, UD-Q4_K_XL: 20.0 GB, 71.2 | Muse Glimmer 1.5, Ora 3.1 bit: 15.8 GB, 75.65 |
| 32 GB | Muse Glimmer 1.5, UD-Q5_K_XL: 25.4 GB, 74.25 | Muse Glimmer 1.5, UD-Q4_K_XL: 20.8 GB, 71.2 |
| 48 GB | Muse Glimmer 1.5, Q8_0: 33.3 GB, 75.3 | Muse Glimmer 1.5, Q8_0: 34.7 GB, 75.3 |
| 64 GB and up | The same. Also fits: Mistral 5 Nano Preview, UD-Q4_K_XL: 56.7 GB, 75.9 | The same. Also fits: Mistral 5 Nano Preview, IQ3_S: 44.2 GB, 74.6 |

The Gemma figures are [Google's](https://ai.google.dev/gemma/docs/core), for 4 bit weights. For coding on 8 GB we found no good answer: the smallest model on the board, LFM3-1.7B, scores under 6, and [its maker](https://huggingface.co/LiquidAI/LFM3-1.7B) does not recommend it for agentic coding.

The scored builds are third party versions: IQ3_S is by ISTA-DASLab, [3.1 bit](https://huggingface.co/oracomputing/Muse-Glimmer-1.5-30B-Ora-GGUF) by Ora Computing, the rest by Unsloth. IQ3_S, 3.1 bit and UD-Q5_K_XL had one attempt per task, the others three. Meta's own 4 bit files are too big for a 16 GB card, as our [Muse Glimmer 1.5 page](/blog/muse-glimmer-1-5/) explains.

## What does the leaderboard measure?

Two kinds of agent work, in code and in a terminal. By its [methodology page](https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard/blob/main/methodology.html), the index is a "v0.1 preview": the average of DeepSWE (113 coding tasks) and Terminal-Bench 2.1 (88 terminal tasks). So don't read it as a score for writing or translation.

It ran the local builds on H200 and RTX PRO 6000 cards, not on home computers. That changes speed and cost, not scores, it says.

## Why is the file size not the memory you need?

Because the conversation needs memory too. The leaderboard counts the weights, the context and about 1.5 GB of working room, for one request at 262,144 tokens. The Ora 3.1 bit file is 10.7 GB; at that context it needs 15.3 GB. With 65,536 tokens and no speed helper, Ora measured 11.3 GB on a 16 GB RTX 5060 Ti.

<figure class="mg" data-scene="lift"><img src="/blog/assets/media/best-local-llm-by-memory/lift.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An office lift has a plate over its doors that reads memory. A glowing robot labelled model steps in. A person rolls in a tall trolley of paper labelled long context and the doors cannot close. The person takes most of the paper off, the trolley now reads short context, the doors close and a tick appears. Tapping the scene plays it again."><figcaption>The model fits. A long context may not; a short context may.</figcaption></figure>

## How much of a Mac's memory can a model use?

About 75% by default, says the leaderboard page (read 27 Dec 2026): macOS lets the graphics part use that share. Its advice: pick a Mac with about a third more memory than the figure shown. Our Mac column does. On a PC, count the graphics card's own memory.

<figure class="mg" data-scene="fridge"><img src="/blog/assets/media/best-local-llm-by-memory/fridge.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A tall kitchen fridge with four shelves has a plate that reads 32 GB Mac. A robot in an apron fills the three lower shelves, with the label about 75% for the graphics part. It tries the top shelf, labelled the rest, finds a lunch box there, and a person points back at the three shelves. Tapping the scene plays it again."><figcaption>On a 32 GB Mac, about 75% for the graphics part. The rest is not for the model by default.</figcaption></figure>

## Does more memory get you a better model?

Hardly, from a 16 GB graphics card or a 24 GB Mac up to 64 GB, on this index. The leaderboard's own comparison marks the Ora build at 15.3 GB and Mistral 5 Nano Preview at 56.7 GB as "tied". It does put Q8_0 ahead of UD-Q4_K_XL, but the Ora build fits those rows too. More memory still buys longer context and room for other apps. The top score, 81.4, went to a DeepSeek-V4.1-Flash build that needs 201.3 GB of graphics memory.

<figure class="mg" data-scene="seesaw"><img src="/blog/assets/media/best-local-llm-by-memory/seesaw.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small glowing robot labelled 15.3 GB sits on one end of a seesaw. A very large robot labelled 56.7 GB sits down on the other end. The board swings twice and stops level, and a person with a clipboard writes it down, with the label tied on this index. Tapping the scene plays it again."><figcaption>15.3 GB against 56.7 GB: tied on this index.</figcaption></figure>

## What is the best local LLM for coding, and for other jobs?

For coding, Muse Glimmer 1.5. Our picks by job:

* **Coding and agents:** the build of Muse Glimmer 1.5 in your row.
* **Speed:** [Qwen4-35B-A3B](/blog/qwen4-35b-a3b/). In one task on a 48 GB MacBook Pro, [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap) got 157.4 tokens a second from a third party build and 38.3 from Muse Glimmer 1.5, on different engines. [Meta's table](https://research.meta.ai/blog/muse-glimmer-1-5) ticks its 4 bit form for a 32 GB Mac with an M4 or M5, plus memory for context. Unsloth's 4 bit build scores 59.2 on the leaderboard; with its tables on the SSD it needs 31.6 GB at full context, so a 48 GB Mac by the rule above.
* **Short text jobs on a small computer:** Gemma 4. For [Odysseus AI](/blog/what-is-odysseus-ai/), check the memory needs of its Ajax model separately.
* **Facts from memory:** none of them. The best small one got 12.9% on the test Epoch used. Give it the document.

## How far behind the best models are they?

About 11 months on average, and more now. Epoch AI (22 Dec 2026, by Avery Yen, CC BY) looked at the best open weights models under 40 billion parameters:

* **11.2 months:** the average time they took to match the frontier since January 2024.
* **16.2 months:** the gap between its two trend lines in December 2026.
* **About 28 months:** the gap on facts from memory, measured with Qwen4 35B-A3B.

## Which licence comes with each one?

Apache 2.0 for our first picks. Open weights still come with conditions.

* **Muse Glimmer 1.5, Qwen4-35B-A3B, Gemma 4:** Apache 2.0, by their cards. [Meta](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B) adds a Usage Policy.
* **Mistral 5 Nano Preview:** "a modified version of the MIT license for commercial and non-commercial use", says [Mistral](https://huggingface.co/mistralai/NemoChonk-Nano-95B-A7B-Preview). A "Model-as-a-Service" business, or annual revenue above $1B, requires a separate agreement.

## How do you start?

Install [Ollama](https://ollama.com/library/muse-glimmer-1.5), then run one line: the first for a 24 GB card or a 32 GB Mac, the second for a 16 GB Mac, the third for an 8 GB Mac.

```bash
ollama run muse-glimmer-1.5
ollama run gemma4:12b-it-qat
ollama run gemma4:e2b-it-qat
```

Type the full Gemma name: Ollama lists the short `gemma4:e2b` at up to 7.5GB, the full one at 4.3GB. The scores are for the builds in the table, not Ollama's. For a 16 GB card or a 24 GB Mac, Ora's page has a llama.cpp command. Below 24 GiB of graphics memory, Ollama [starts with a 4k context](https://docs.ollama.com/context-length). It asks for at least 64,000 tokens for agents and coding tools.

[Munder Difflin](https://harnessmd.com/download?src=best-local-llm-by-memory&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Hugging Face: [leaderboard](https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard), [results file](https://huggingface.co/spaces/OpenEvals/local-llm-leaderboard/blob/main/results.json)
* Epoch AI: [laptop models and the frontier](https://epoch.ai/data-insights/laptop-open-models-eci-gap)

<link rel="stylesheet" href="/blog/assets/media/best-local-llm-by-memory/motion.css"><script defer src="/blog/assets/media/best-local-llm-by-memory/motion.js"></script>
