---
title: "Is NVIDIA PersonaPlex Free for Business Calls? Licence, Hardware, Limits"
seoTitle: "NVIDIA PersonaPlex: Free for Business Calls?"
description: "Is NVIDIA PersonaPlex free for business calls? What the licence allows, the graphics cards NVIDIA names, what it can't do, and a first test with staff."
date: 2026-12-29
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "personaplex"
secondaryKeywords: ["nvidia personaplex", "personaplex license", "personaplex hardware requirements", "ai phone answering", "ai voice agent for business"]
tags: ["Guides", "Voice", "Models", "founders"]
faq:
  - q: "Is NVIDIA PersonaPlex free for commercial use?"
    a: "NVIDIA charges no licence fee for it. Its model card, read 27 Dec 2026, says the model is ready for commercial use, and the NVIDIA Open Model License grants a no charge, royalty free licence, on conditions. You still pay for the computer, the phone line and the person who sets it up."
  - q: "What GPU does PersonaPlex need?"
    a: "NVIDIA's card lists its A100 and H100 as supported, and says it was tested on an A100 with 80 GB, on Linux. For a card with too little memory, the README offers a flag that moves part of the model to the processor."
  - q: "Which languages does PersonaPlex speak?"
    a: "English. NVIDIA's model card, read 27 Dec 2026, says it can generate an English speech response for English speech input."
  - q: "Can PersonaPlex answer my business phone?"
    a: "Not by itself. NVIDIA's README starts a server with a web page you open in a browser. Joining it to a phone number is work for whoever runs your phone system. Test it in the browser with staff first."
  - q: "Do I have to tell callers they are talking to an AI?"
    a: "It depends on the country. In the EU, Article 50 of the AI Act has applied since 2 August 2026: people must be informed that they are interacting with an AI system, unless it is obvious. Elsewhere, ask your lawyer."
---

Yes, on the licence: NVIDIA PersonaPlex is free for business use, with conditions, and NVIDIA's model card calls it "ready for commercial use". The machine is not free: the card lists A100 and H100, data center hardware. For owners whose business takes customer calls in English. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=is-nvidia-personaplex-free&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is NVIDIA PersonaPlex?

It is a voice model that listens and talks at the same time, so a caller can interrupt it. NVIDIA published it on 15 Jan 2026. You give it a short text, the prompt, with its role and facts, and you choose a voice. It is built on [Moshi](https://huggingface.co/kyutai/moshiko-pytorch-bf16), by the lab Kyutai.

NVIDIA trained it partly on made up customer service calls. The [README](https://github.com/NVIDIA/personaplex) has sample prompts for a waste company, a restaurant and a drone rental firm.

## Is PersonaPlex free for commercial use?

Yes, there is no licence fee. Two licences apply, by the README read 27 Dec 2026: MIT for the code, and the [NVIDIA Open Model License](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/) for the model itself. The second one says models are "commercially usable" and grants a "no-charge, royalty-free" licence. That makes it open weights, on NVIDIA's terms. The conditions an owner should know:

* **You answer for it.** You are responsible for what it says, it comes "as is", and you cover NVIDIA against claims from others over your use.
* **Keep the safety limits.** Your rights end if you bypass a guardrail in the model without a similar one that suits your use.
* **Lawsuits end it.** Your licence ends if you sue anyone claiming the model infringes copyright or patents.
* **Terms can change.** NVIDIA may update the agreement for legal reasons. Then you accept the update or stop.

To download it, you accept the terms with a Hugging Face account and agree to share its information. The [model card](https://huggingface.co/nvidia/personaplex-7b-v1) also points to CC BY 4.0, the licence of Moshi. Have your lawyer read both.

## What does it cost to run?

NVIDIA charges nothing for the model, but you pay for the machine and the setup. From its pages, read 27 Dec 2026:

| Question | NVIDIA's answer |
| --- | --- |
| Supported hardware | Ampere (A100) and Hopper (H100) |
| Tested on | A100 with 80 GB |
| System | Linux |
| Newer Blackwell cards | One extra install step in the README |
| Card with too little memory | Add `--cpu-offload` to move part of the model to the processor |
| Many calls at once | A [benchmark setup](https://github.com/NVIDIA/personaplex/tree/main/examples/vllm-omni_high-concurrency) for 96 live sessions on one RTX Pro 6000; it does not check audio quality |

The model file is 16.7 GB, by the file list on Hugging Face. That is its size on disk, not a memory requirement. Ask the seller to show a live call on it before you pay.

<figure class="mg" data-scene="gift"><img src="/blog/assets/media/is-nvidia-personaplex-free/gift.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An owner opens a gift box on a reception desk and a small robot with a headset pops up, with the label the model: no charge. Then a crane lowers a computer cabinet, taller than the owner, through the window next to the desk, with the label the machine: you pay. The robot plugs itself in and its headset lights up. Tapping the scene plays it again."><figcaption>The model: no charge. The machine: you pay.</figcaption></figure>

## What can PersonaPlex not do on a call?

It can't be relied on to remember a long call. The README says its memory of the talk is a sliding window of about the last 2.5 minutes. Your prompt stays for the whole call by default, up to a length limit, and takes its room from the same window, so keep it short. A name or order number from the first minute can be gone by the fifth.

<figure class="mg" data-scene="conveyor"><img src="/blog/assets/media/is-nvidia-personaplex-free/conveyor.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A robot with a headset sits at a conveyor belt under a sign that reads about the last 2.5 minutes. Everything a caller says becomes a yellow note that rolls past. A card pinned above, labelled your prompt stays, never moves. The first note reaches the end and falls into a basket labelled early words drop out. Tapping the scene plays it again."><figcaption>Your prompt stays. Early words drop out after about 2.5 minutes.</figcaption></figure>

Don't plan on it looking things up, transferring calls or taking payment. Kyutai's card says Moshi "cannot access tools", and NVIDIA's [paper](https://arxiv.org/abs/2602.06053) lists "integration with external tools" as future work. About your business it knows only the facts in the prompt. For anything in your order system you need a person, or a developer who puts each caller's details in the prompt.

<figure class="mg" data-scene="cabinet"><img src="/blog/assets/media/is-nvidia-personaplex-free/cabinet.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A robot with a headset reads a line from a sheet labelled facts in the prompt and a caller nods. A second caller holds up a parcel slip. The robot reaches for a cabinet labelled your order system, but it stands behind glass. The robot rings a bell and a member of staff with a key answers, with the label a person takes over. Tapping the scene plays it again."><figcaption>It has the facts in the prompt, not your order system. Our advice: a person takes over.</figcaption></figure>

Kyutai also says Moshi is for research only, and does not recommend it for advice or professional duties. NVIDIA calls PersonaPlex ready for commercial use, but says a system built on it needs more testing with data from your own use.

## Do you have to tell callers it is an AI?

In the European Union, plan on yes. This is not legal advice: ask a lawyer.

* **EU, talking to an AI:** Article 50 of the AI Act has applied since 2 August 2026. The [European Commission](https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act) says people must be told from the start of the first interaction, unless it is obvious. The duty falls on the provider. That can be you, if you develop the system or have it developed and put it into service under your own name. Providers outside the EU are covered too if the system's output is used there. Providers must also mark synthetic audio in a machine readable way.
* **US, California, recording:** the [Attorney General](https://oag.ca.gov/news/press-releases/attorney-general-kamala-d-harris-district-attorneys-announce-85-million) said in 2016 that each party to a confidential conversation must be told at the outset if a call is being recorded.

The licence also says your use must be consistent with NVIDIA's [Trustworthy AI terms](https://www.nvidia.com/en-us/agreements/trustworthy-ai/terms/). They encourage you to inform users about the nature and limits of your product.

## A first test, with staff and not customers

We wrote this one. Ask your IT person to start the server, then paste this as the text prompt, with your own facts:

```text
You work for [business], which is a [type of business], and your name is [name]. Information: You are an AI assistant. Say so in your first sentence. Opening hours: [hours]. Prices: [three prices]. You cannot see orders, take payment or transfer calls. If asked, give this number for a colleague: [number].
```

1. Two staff members each make five calls of six minutes, in a browser.
2. Check that it says it is an AI at the start.
3. Say your name in the first minute. Ask for it in the last.
4. Ask one thing that is not in the prompt. Note if it makes something up.
5. Interrupt it twice.
6. Count wrong facts. Our rule: one wrong price or promise, and no customer hears it.

If your callers mostly ask about their own order, stop here until someone has built that link. Paperwork may suit better: see [AI for small business](/blog/ai-for-small-business/).

## For the work around the phone

[Munder Difflin](https://harnessmd.com/download?src=is-nvidia-personaplex-free&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. To turn recorded calls into text, see [Gemini Transcribe 1](/blog/gemini-transcribe-1/). More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* NVIDIA: [repository](https://github.com/NVIDIA/personaplex), [model card](https://huggingface.co/nvidia/personaplex-7b-v1), [Open Model License](https://www.nvidia.com/en-us/agreements/enterprise-software/nvidia-open-model-license/)

<link rel="stylesheet" href="/blog/assets/media/is-nvidia-personaplex-free/motion.css"><script defer src="/blog/assets/media/is-nvidia-personaplex-free/motion.js"></script>
