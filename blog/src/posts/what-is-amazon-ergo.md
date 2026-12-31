---
title: "What Is Amazon Ergo? Amazon's Open Weights Coding Model"
seoTitle: "Amazon Ergo (2026): Benchmarks, Bedrock Price, Licence"
description: "Amazon Ergo is Amazon's open weights model for coding and agents, released 1 Dec 2026. Its size, scores, Bedrock price, licence and limits."
date: 2026-12-02
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "amazon ergo"
secondaryKeywords: ["what is amazon ergo", "amazon ergo open weights", "amazon ergo bedrock", "amazon ergo hugging face", "amazon ergo benchmarks", "amazon ergo license"]
tags: ["Concepts", "Models", "AI Agents", "Cost"]
faq:
  - q: "What is Amazon Ergo?"
    a: "An open weights model for coding and agents from Amazon Frontier Model Research (FMR), released 1 Dec 2026. The Hugging Face model card lists 1.1T total, 55B active per token, a 1M token context window and a 128K token maximum output. It reads and writes text only. Checked 2 Dec 2026."
  - q: "How much does Amazon Ergo cost on Amazon Bedrock?"
    a: "The Hugging Face model card, read 2 Dec 2026, lists $1 per million input tokens, $0.03 per million cached input tokens and $3 per million output tokens. The Bedrock model card gives those prices for Global CRIS (Standard tier), and $1.10 input and $3.30 output per million tokens for US CRIS (Standard tier), its two \"cross-Region inference\" routes."
  - q: "Is Amazon Ergo better than Kimi K3.1 Pro?"
    a: "Not on DeepSWE. In Amazon's runs, Kimi K3.1 Pro scores 77.9 and Ergo 74.2. Amazon says that on its internal AI SWE tasks Ergo is 50% faster than Kimi K3.1 Pro, at about 10% lower cost. Both are Amazon's own figures from 1 Dec 2026."
  - q: "Can I use Amazon Ergo in a commercial product?"
    a: "Yes, under its terms. The model card says the Amazon Ergo Open-Weights License is free of charge and that you can \"run, fine-tune, modify, and redistribute Ergo, and build it into commercial products, as long as you follow the acceptable use policy.\" If you or an affiliate run a Model as a Service business and your group's gross revenue exceeds US$20,000,000 in any consecutive 12 month period, you need a separate written agreement with Amazon."
  - q: "Can Amazon Ergo read images?"
    a: "No. The model card says: \"Amazon Ergo cannot read images, screenshots, or diagrams in this release.\" Checked 2 Dec 2026."
---

Amazon Ergo is an open weights model for coding and agents from Amazon Frontier Model Research, released 1 Dec 2026. Its weights are on Hugging Face, so you can run it on your own hardware, and Amazon serves it on Amazon Bedrock. Checked 2 Dec 2026.

For a team of agents on your own work, [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. This page sits in our [Concepts hub](/blog/topics/concepts/).

Amazon's [announcement](https://www.aboutamazon.com/amazon-ergo), published December 01, 2026 and "Written by Amazon Frontier Model Research (FMR)", calls Ergo "an agentic reasoning model built for real-world work".

## What is Amazon Ergo?

It is a mixture of experts transformer with 1.1 trillion parameters, of which only 55 billion work on each token, Amazon said on 1 Dec 2026.

The [Hugging Face model card](https://huggingface.co/Amazon-FMR/Ergo), read 2 Dec 2026, gives "1.1T total, 55B active per token" in its Model details table, and "256 routed (8 active per token) + 1 shared" experts per layer. So one token goes through eight of the 256 routed experts plus the shared one.

The context window is 1M tokens and the maximum output is 128K tokens. Ergo is text only: the [Bedrock model card](https://docs.aws.amazon.com/bedrock/latest/userguide/model-card-amazon-ergo-1-0.html) lists text as its only input and output. The cards differ on knowledge cutoff: June 2026 on Hugging Face, May 2026 on Bedrock.

<figure class="mg" data-scene="chocolatebox"><img src="/blog/assets/media/what-is-amazon-ergo/chocolatebox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white chocolate box opens to a grid of small empty lilac cups. A sky card reading one token slides in and eight cups light up yellow one after another. Two tags land below: a mint tag reading 1.1T total and a blue tag reading 55B active. Tap the box to send the next token."><figcaption>One token goes through eight of the 256 routed experts: 1.1T total, 55B active per token, from the Hugging Face model card, read 2 Dec 2026.</figcaption></figure>

## How does Ergo score?

On DeepSWE, pass@1 in Amazon's runs, the scores are Kimi K3.1 Pro 77.9, Ergo 74.2 and Opus 5.5 71.3, on Amazon's chart of 1 Dec 2026.

On 1 Dec 2026 Amazon called that 74.2% "#1 U.S. open-weights" on DeepSWE. Amazon marks each cell: "† (gray italic): result from an independently run public leaderboard. Unmarked cells: our runs." The DeepSWE row is unmarked, so these are Amazon's runs and Amazon's own figures. Three more rows from the same announcement:

- **Terminal-Bench 4.0** (pass@1, Amazon's runs): Kimi K3.1 Pro 63.3, Ergo 46.2.
- **AutomationBench-AA** (AA score, an independently run public leaderboard): Kimi K3.1 Pro 73.3, Ergo 70.0, Opus 5.5 69.5.
- **AI SWE** on FMR-Bench, Amazon's internal benchmark (pass@1, Amazon's runs): Opus 5.5 85.3, Ergo 65.4, Kimi K3.1 Pro 58.6.

On speed and cost, Amazon says, on 1 Dec 2026: "On AI SWE, it averages 14.3 minutes and $1.41 per task: 50% faster than Kimi K3.1 Pro, at about 10% lower cost".

Our view: on Amazon's own numbers, Ergo is a strong open weights model that still trails Kimi K3.1 Pro on DeepSWE and Terminal-Bench 4.0.

<figure class="mg" data-scene="testtubes"><img src="/blog/assets/media/what-is-amazon-ergo/testtubes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three glass test tubes stand in a blue rack and fill with mint one after another to labelled marks: Kimi K3.1 Pro 77.9, Ergo 74.2 and Opus 5.5 71.3. A yellow tag above the rack reads DeepSWE. Tap the rack to empty the tubes and fill them again."><figcaption>DeepSWE, pass@1, Amazon's runs: Kimi K3.1 Pro 77.9, Ergo 74.2, Opus 5.5 71.3. From Amazon's announcement of 1 Dec 2026.</figcaption></figure>

## How do you run Amazon Ergo?

Two ways, says the model card: on Amazon Bedrock, or on your own hardware with the open weights.

**Amazon Bedrock.** On 2 Dec 2026 the Hugging Face model card lists $1 per million input tokens, $0.03 per million cached input tokens and $3 per million output tokens, "at over 400 output tokens per second". In the card's words: "Zero data retention: Amazon does not store your prompts or outputs, and never uses them to train models."

The Bedrock model card, checked on 2 Dec 2026, says Ergo "is available through US Geo and Global cross-Region inference only", and its price table has a row for each: Global CRIS (Standard tier) at those prices, and US CRIS (Standard tier) at $1.10 input and $3.30 output per million tokens. The same card says Ergo is "compatible with harnesses such as Claude Code (requires a LiteLLM proxy), Codex, Kiro, and OpenCode."

**Your own hardware.** The card says SGLang and vLLM "support Ergo from day one". The weights come in three precisions:

| Precision | Repository | Download size |
|---|---|---|
| MXFP4 | Amazon-FMR/Ergo | 626 GB |
| MXFP8 | Amazon-FMR/Ergo-mxfp8 | 1.17 TB |
| BF16 | Amazon-FMR/Ergo-bf16 | 2.22 TB |

The smallest, MXFP4, is a 626 GB download.

<figure class="mg" data-scene="vendingmachine"><img src="/blog/assets/media/what-is-amazon-ergo/vendingmachine.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A soft white vending machine has two buttons, a sky button labelled Amazon Bedrock and a mint button labelled Your own hardware. The Bedrock button presses and a yellow card drops reading $1 input, $3 output; then the other button presses and a lilac card drops reading 626 GB download. Tap a button to drop its card."><figcaption>Amazon Bedrock at $1 per million input tokens and $3 per million output tokens, or a 626 GB download for your own hardware: the Hugging Face model card, read 2 Dec 2026.</figcaption></figure>

## What does the licence allow?

Using, changing, sharing and selling Ergo, free of charge, as long as you follow the Amazon Ergo Open-Weights License and its acceptable use policy.

The [licence](https://huggingface.co/Amazon-FMR/Ergo/blob/main/LICENSE.md), read 2 Dec 2026, grants permission "free of charge" to "use, run, deploy, copy, fine-tune or otherwise modify, merge, publish, distribute, sublicense, and/or sell copies of the Model". The model card's licence paragraph says: "You can run, fine-tune, modify, and redistribute Ergo, and build it into commercial products, as long as you follow the acceptable use policy."

What it asks in return:

- **Follow the policy.** Use must "adhere to the Acceptable Use Policy attached as Exhibit A", which bans uses such as "any illegal or fraudulent activity" and any attempt "to intentionally circumvent safety measures or model alignment".
- **Large hosts sign a deal.** If you or an affiliate run a "Model as a Service business" and "the aggregate gross revenue of Licensee and its affiliates exceeds US$20,000,000 (or the equivalent in other currencies) during any consecutive 12 month period", you "must enter into a separate written agreement with Amazon" before offering Ergo in that business. It does not apply to internal use, research, or Ergo powering features of your own product, outside such a business.
- **Keep the licence.** You "shall include this license in all copies or substantial portions of the Model".
- **No digging for training data.** You "must not use, or facilitate others to use, Amazon Ergo to attempt to reverse engineer or reconstruct the data used to train Amazon Ergo".

Our view: the revenue clause matters only if a large group offers hosted access to Ergo to others. For building it into your own product, the card's summary holds.

## What are its limits?

Six, on the model card's own list, and we think three matter most for agents: text only, fixed reasoning effort and first attempt accuracy.

In the card's words:

- "Text only: Amazon Ergo cannot read images, screenshots, or diagrams in this release."
- "Fixed reasoning effort: Amazon Ergo always reasons, which helps on hard tasks but uses more output tokens on simple ones."
- "First-attempt accuracy: Trails the strongest closed models, so for long-running agentic work we recommend letting the agent test and verify its own changes."

The other three cover a narrower focus, incorrect output and bias. On incorrect output the card says: "Review its changes before you merge them, especially in production systems."

For Kimi K3.1 Pro, which scores 77.9 to Ergo's 74.2 on DeepSWE in Amazon's runs, see [What is Kimi K3.1 Pro?](/blog/what-is-kimi-k3-1-pro/). Our [AWS re:Invent 2026 guide](/blog/aws-reinvent-2026-agent-team/) has the keynote times for the week.

Munder Difflin's README, read 2 Dec 2026, calls it "a desktop app that runs a team of AI agents as an office you can watch." Its paid Cloud Office runs agents in the cloud, always on, so work goes on with your computer off. [How to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) walks through setup, and the [blog](/blog/) has the rest.

<link rel="stylesheet" href="/blog/assets/media/what-is-amazon-ergo/motion.css"><script defer src="/blog/assets/media/what-is-amazon-ergo/motion.js"></script>
