---
title: "Muse Glimmer 1.5: Will It Run on Your Computer, and for What?"
seoTitle: "Muse Glimmer 1.5: Memory, Install, Licence, Best Jobs"
description: "Muse Glimmer 1.5 on your own computer: the memory it needs, which build to pick, Meta's install steps, the licence, and which jobs to give it."
date: 2026-12-28
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "muse glimmer"
secondaryKeywords: ["muse glimmer 1.5", "best local llm for coding", "local ai agent", "muse inference", "muse glimmer requirements"]
tags: ["Guides", "Models", "Local-First", "AI Agents"]
faq:
  - q: "Can Muse Glimmer 1.5 run on a 16 GB laptop?"
    a: "Not with Meta's llama.cpp files held fully in memory: its Getting Started page, read 27 Dec 2026, lists the 4 bit model with its image part at 17.4 GB, before the optional 1.9 GB drafter. The smallest setup in the support table of Meta's launch post is a 24 GB graphics card."
  - q: "Does Muse Glimmer 1.5 run on Windows?"
    a: "Through Ollama, which has a Windows app and lists the model as a 19 GB download. Ollama's page names a 24 GB graphics card or a 32 GB Mac. Meta's own engine, muse-inference, asks for macOS 26.2 or newer on Apple silicon, or Linux with a supported NVIDIA or AMD graphics card. Read 27 Dec 2026."
  - q: "Can I use Muse Glimmer 1.5 for commercial work?"
    a: "Meta's model card, read 27 Dec 2026, says it is intended for commercial and research use, under Apache 2.0. The card also says it must not be used in ways its Usage Policy prohibits, so read that policy first."
  - q: "Does Muse Glimmer 1.5 work offline?"
    a: "Yes, once it is downloaded. Meta says you can use it with or without an internet connection, and its engine needs no API key for local use. If you connect tools such as web search, those tools still go online."
  - q: "Can Muse Glimmer 1.5 read images, video and audio?"
    a: "Images and video, yes; audio, no, says Meta's model card. Ollama's page lists text and images only. With muse-inference on a Mac or an NVIDIA card, the default download is text only, so choose the text and vision variant if you want images."
---

Muse Glimmer 1.5 is Meta's open weights model for coding and agent work. In 4 bit form it fits a 24 GB graphics card or a 32 GB Mac, Meta says. Give it code and files you can check, not questions that rest on its memory. For one person or a small team. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=muse-glimmer-1-5&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Will Muse Glimmer 1.5 run on my computer?

Yes, if it matches one of these rows. The cards and Macs come from the support table in [Meta's launch post](https://research.meta.ai/blog/muse-glimmer-1-5), the routes from the pages linked, all read 27 Dec 2026.

| Your computer | 4 bit build | Route |
| --- | --- | --- |
| Mac with M4 or M5, 32 GB | INT4 | [muse-inference](https://github.com/meta-models/muse-inference), Meta's engine, on macOS 26.2 or newer |
| Linux PC, RTX 5090, 32 GB | NVFP4 | muse-inference |
| Linux PC, RTX 4090, 24 GB | INT4 | muse-inference |
| Linux PC, RX 7900 XTX, 24 GB | INT4 | llama.cpp or Ollama; Meta's [AMD guide](https://github.com/meta-models/muse-inference/blob/main/docs/rocm.md) calls its own code for this chip untested |
| Windows PC, RTX 4090 or RX 7900 XTX | 4 bit | [Ollama](https://ollama.com/library/muse-glimmer-1.5) |

Why not 16 GB? Meta's [Getting Started page](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/GETTING_STARTED.md) lists the llama.cpp files at 17.4 GB + 1.9 GB. The first includes the part that reads images; the second is an optional helper model that adds speed. Context needs room on top.

<figure class="mg" data-scene="ride"><img src="/blog/assets/media/muse-glimmer-1-5/ride.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A height board at a fairground ride has a yellow line labelled 17.4 GB + 1.9 GB. A small laptop labelled 16 GB stretches, stays under the line and steps aside to a bench. A card labelled 24 GB graphics card passes and gets a tick. A taller laptop labelled 32 GB Mac passes, sits down in the ride car, and the glowing robot lights up. Tapping the scene plays it again."><figcaption>The llama.cpp files alone are 17.4 GB + 1.9 GB: too much for 16 GB, within a 24 GB graphics card or a 32 GB Mac.</figcaption></figure>

Long conversations need memory too. Meta puts the INT4 weights plus a million tokens of context, itself stored in 4 bit, at about 22.1 GiB, plus roughly 2.5 to 3.5 GiB while it runs. A 24 GiB card fits 512K tokens, it says, or a million with the vision encoder moved to the CPU. In muse-inference on a Mac, the [default limit](https://github.com/meta-models/muse-inference/blob/main/default_config.toml) is 131,072 tokens per conversation, not stored in 4 bit unless you set `kv_storage`. On an NVIDIA card the downloaded build [sets the limit](https://github.com/meta-models/muse-inference/blob/main/models.yaml): 1,048,560 for INT4, 876,544 for NVFP4. If memory runs out, lower it with `--context`.

## How do you install Muse Glimmer 1.5?

On a Mac or a Linux PC with an NVIDIA card, use these commands from Meta's README. You need [uv](https://docs.astral.sh/uv/getting-started/installation/) first. On Linux, the README also asks for an x86-64 processor, glibc 2.34 or newer and an NVIDIA driver that supports CUDA 13.2.

```bash
uv venv --python 3.12 .venv
source .venv/bin/activate
uv pip install muse-inference
muse-inference pull glimmer_1_5
muse-inference serve
```

* **Images on a Mac:** use `muse-inference pull glimmer_1_5 --variant metal-int4-text-vision` as the pull line. The default is text only.
* **Chat in a browser:** install Open WebUI, then run `muse-inference serve --launch open-webui`.
* **A coding agent:** install Pi or OpenCode, then run `muse-inference serve pi` or `muse-inference serve opencode` in your project folder.
* **Windows:** install Ollama, then run `ollama run muse-glimmer-1.5`.

For a small team: by default the server accepts connections only from the computer it runs on.

Meta calls its Getting Started page temporary: support in llama.cpp, SGLang and vLLM is still being finished, so don't expect the best speed there yet.

## How fast is Muse Glimmer 1.5?

Epoch AI and Meta report about 38 to 56 tokens a second on two Macs, and far more on an RTX 5090.

| Computer | Build | Tokens written a second | Whose figure |
| --- | --- | --- | --- |
| MacBook Pro, M5 Pro, 48 GB | INT4, muse-inference | 38.3, in one coding task | [Epoch AI](https://epoch.ai/data-insights/laptop-open-models-eci-gap), 22 Dec 2026 |
| Apple M5 Max | Not named in Meta's chart; INT4 is its build for Apple silicon | 55.6 with 128 tokens of input, 45.8 with 128K | Meta |
| RTX 5090 | NVFP4 | 258.6 and 162.1, same inputs | Meta |
| RTX 5090 | INT4 | 271.8 and 182.7, same inputs | Meta |

Meta's figures are for one request at a time, with the helper model on.

## Is Muse Glimmer the best local LLM for coding?

By Epoch AI's overall index it leads its size: the highest score among the open weights models under 40 billion parameters that Epoch tested, as of 21 Dec 2026. It scored 156.3 (Meta's INT4 version, 154.7) and led that group on both coding tests Epoch compared.

Against the best models of any size, small ones trail. Epoch's [data insight](https://epoch.ai/data-insights/laptop-open-models-eci-gap) (CC BY) says that since January 2024 they took 11.2 months on average to catch up, and that the gap between its trend lines had widened to 16.2 months by December 2026. By skill, taking the best small model on each test:

* **Agentic coding and STEM:** roughly five to seven months behind, a lower bound on two of the three tests. On the STEM test the best small model was Qwen4 35B-A3B.
* **Facts from memory, offline:** about 28 months behind. The best small model there was Qwen4 35B-A3B, not this one.

<figure class="mg" data-scene="snail"><img src="/blog/assets/media/muse-glimmer-1-5/snail.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two couriers leave a door labelled best models for a desk where a small glowing robot waits. A bicycle brings a parcel labelled coding and STEM while a few wall calendars flip, and the label five to seven months appears. A snail with a parcel labelled facts from memory crawls along while many more calendars flip, and arrives with the label about 28 months. Tapping the scene plays it again."><figcaption>How far the best small open models trail, by Epoch AI's count of 21 Dec 2026.</figcaption></figure>

## Which jobs should you give it?

Give it work where the answer can be checked against a file or a test. The left column follows the uses in [Meta's model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B); the examples are ours.

| Good fit | Poor fit |
| --- | --- |
| Fix a bug, then run the tests | Names, dates and figures from memory, with no source |
| Pull the terms out of a contract you supply | Legal, medical or financial advice in place of a licensed professional: Meta's [Usage Policy](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/USAGE_POLICY.md) bars unlicensed practice |
| Read a chart or a screenshot, with the vision build | Voice recordings: audio is not supported |
| A local AI agent that sorts a folder, step by step | Deleting, sending or paying without your yes |

Meta recommends that a person confirms actions that cannot be undone.

<figure class="mg" data-scene="openbook"><img src="/blog/assets/media/muse-glimmer-1-5/openbook.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two desks stand side by side. At the desk labelled from memory, a small glowing robot looks at the ceiling and pulls a card with a question mark out of a hat. At the desk labelled from your file, a person lays down an open folder, the robot points to one line that glows yellow, and the person ticks it, with the label you can check it. Tapping the scene plays it again."><figcaption>Not from memory. From your file, so you can check it.</figcaption></figure>

## Is Muse Glimmer 1.5 open source?

Meta calls it an open weights model, so we do too. You can download the weights under [Apache 2.0](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/LICENSE), which grants a "perpetual, worldwide, non-exclusive, no-charge, royalty-free, irrevocable" copyright licence to copy, change and share them, on its conditions. If you pass the model on, include the licence, keep its notices and mark the files you changed.

The model card adds that the Usage Policy applies, and that the model is not intended for people under 18. Meta uses "open source" for muse-inference, the engine.

## For work bigger than one model

[Munder Difflin](https://harnessmd.com/download?src=muse-glimmer-1-5&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. To compare local tools, see [LM Studio vs Ollama](/blog/lm-studio-vs-ollama/) and [Is Ollama good for coding?](/blog/is-ollama-good-for-coding/) More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Meta: [launch post](https://research.meta.ai/blog/muse-glimmer-1-5), [model card](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B), [Getting Started](https://huggingface.co/meta-models/Muse-Glimmer-1.5-30B/blob/main/GETTING_STARTED.md), [muse-inference](https://github.com/meta-models/muse-inference)
* Epoch AI: [laptop models and the frontier](https://epoch.ai/data-insights/laptop-open-models-eci-gap), by Avery Yen, CC BY
* Ollama: [Muse Glimmer 1.5](https://ollama.com/library/muse-glimmer-1.5), [Windows](https://docs.ollama.com/windows)

<link rel="stylesheet" href="/blog/assets/media/muse-glimmer-1-5/motion.css"><script defer src="/blog/assets/media/muse-glimmer-1-5/motion.js"></script>
