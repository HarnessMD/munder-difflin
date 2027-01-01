---
title: "Is ChatGPT Bad for the Environment? Power and Water, With Sources"
seoTitle: "Is ChatGPT Bad for the Environment? Power and Water Figures"
description: "Is ChatGPT bad for the environment? What one question uses in power and water, what all data centers use, and who measured each figure and what it leaves out."
date: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "is chatgpt bad for the environment"
secondaryKeywords: ["why is chatgpt bad for the environment", "how is chatgpt bad for the environment", "is chatgpt using water", "chatgpt energy per question"]
tags: ["Concepts", "OpenAI", "Research"]
faq:
  - q: "Is ChatGPT bad for the environment?"
    a: "It depends on what you count. OpenAI's report of 9 Dec 2026 puts the typical question at 0.33 watt-hours. All US data centers together, not only those for AI, used 4.7% of the country's electricity in 2024, says Berkeley Lab, and its main forecast for 2030 is 11.8%."
  - q: "How much water does one ChatGPT question use?"
    a: "For July 2026, OpenAI reports 0.002 milliliters at the data center for the typical question and 0.97 on average. Making the electricity took 0.91 milliliters for the typical question and 11 on average, at US sites. OpenAI says the two should not be added up."
  - q: "How much electricity does one ChatGPT question use?"
    a: "0.33 watt-hours for the typical question and 2.9 on average, by OpenAI's own measure for July 2026. That counts servers, cooling and idle machines. It leaves out training, making the chips and building the data centers."
  - q: "Do AI pictures and videos use more energy than text?"
    a: "Yes, by the published estimates. TokWatt, a researcher's open database of Oct 2026, gives 0.34 watt-hours for a short answer, 1.2 for a picture and 124 for a short video clip. The picture and video values come from open models, not from ChatGPT, and their ranges are very wide."
  - q: "Do these figures include training the AI?"
    a: "The figures per question on this page don't. For one recent flagship model, OpenAI estimates that the main training step comes to about 2.43 watt-hours per question so far, as of 7 Oct 2026. That number falls the longer the model is in use, and OpenAI advises against adding it to the use per question."
---

Is ChatGPT bad for the environment? It depends on what you count. One typical question uses about 0.33 watt-hours of electricity, by OpenAI's own measure. All data centers together use a great deal, and their use is growing fast. This page keeps the two apart and names who measured what. Checked 28 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=is-chatgpt-bad-for-the-environment&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

It is for people who use ChatGPT and have read very different numbers about it.

## Is ChatGPT bad for the environment, or is one question small?

Both can be true, because they are two different questions.

* **One question.** In July 2026 the typical question to ChatGPT or Codex used 0.33 watt-hours, says [OpenAI's report](https://cdn.openai.com/pdf/inference-energy-and-water-use.pdf) of 9 Dec 2026. The average was 2.9, because a small share of long jobs uses far more.
* **All data centers together.** In the US they used 192 terawatt-hours (trillion watt-hours) in 2024, or 4.7% of the country's electricity, says [Berkeley Lab's report](https://www.energy.gov/documents/united-states-data-center-energy-usage-report-2025-update) of June 2026. Its main forecast for 2030 is 11.8%, within a range of 9.5% to 15.3%. Worldwide, their electricity demand grew 17% in 2025, show [slides of the International Energy Agency](https://asiacleanenergyforum.adb.org/wp-content/uploads/2026/06/Key-questions-on-energy-and-AI.pdf) of 11 June 2026.

The second group covers data centers of every kind, not only those for AI. Berkeley Lab leaves out crypto mining.

<figure class="mg" data-scene="beavers"><img src="/blog/assets/media/is-chatgpt-bad-for-the-environment/beavers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small beaver in office glasses puts down one thin twig, labelled one question. The view pulls back to a dam across a wide sunny river, where a long line of beavers carries logs, a wardrobe and a garden bench, labelled all data centers together. The first beaver pushes its twig in a little more neatly. Tapping the scene plays it again."><figcaption>One twig, one dam. Two different questions.</figcaption></figure>

## How much energy does one ChatGPT question use?

0.33 watt-hours for a typical one, by OpenAI's own measure. Three other published figures come close, at 0.24 to 0.31, but two of them are for other AI models, and they don't all count the same things:

| Who and when | Per question | Counted | Left out |
| --- | --- | --- | --- |
| OpenAI, measured July 2026 | 0.33 typical, 2.9 average | ChatGPT and Codex with text, pictures and sound; servers, cooling, idle machines | Training, API use, building data centers, making chips, your device |
| [Google](https://arxiv.org/html/2508.15734v1), measured May 2025 | 0.24, typical text prompt in the Gemini app | Servers, idle machines, data center overhead | Training, making chips, outside network, your device |
| [Epoch AI](https://epoch.ai/gradient-updates/how-much-energy-does-chatgpt-use), estimated Feb 2025 | About 0.3, typical text question to GPT 4o | Servers, data center overhead | Training, making chips, idle machines, your device |
| [Microsoft researchers](https://arxiv.org/abs/2509.20241), estimated, in the journal Joule, 2026 | 0.31, short answers from three large open models | Servers, data center overhead | Training, making chips, idle machines, your device |

<figure class="mg" data-scene="moose"><img src="/blog/assets/media/is-chatgpt-bad-for-the-environment/moose.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A friendly moose stands against a door frame while a small agent on a stool measures it from the floor to the top of its head, labelled counted. Then the view moves up to antlers as wide as the corridor, with a lamp and two socks caught in them, labelled left out. The agent's tape is too short, and a sock drops on its head. Tapping the scene plays it again."><figcaption>Ask what was counted, then look up.</figcaption></figure>

For OpenAI, "typical" means the median: half used less, half used more. OpenAI measured its own service. The data covers just over a quarter of its answering capacity, and an outside expert reviewed the method, not the data. OpenAI's own comparison is about 15 seconds of TV for the typical question, and a little over two minutes for the average.

Two older numbers still go round:

* **0.34 for the "average" question.** OpenAI's chief executive [wrote that](https://blog.samaltman.com/the-gentle-singularity) in June 2025, without a method. The new report puts the average at 2.9, Codex jobs included.
* **About 3 watt-hours per question.** That rests on models and chips of early 2023 and on very long texts, says Epoch AI. OpenAI's new average is close to it for another reason: a few long jobs.

## Is ChatGPT using water?

Yes, in two places. Some data centers evaporate water to cool their machines, and power plants use water to make the electricity. OpenAI's figures for July 2026:

* **At the data center:** 0.002 milliliters for the typical question, 0.97 on average.
* **At the power plant,** US sites only: 0.91 milliliters typical, 11 on average. If hydropower counts as zero, it's 0.55 and 5.7. OpenAI expects the true value to lie in between.

<figure class="mg" data-scene="birdbath"><img src="/blog/assets/media/is-chatgpt-bad-for-the-environment/birdbath.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A sparrow sits in a stone bird bath in front of a low building, labelled at the data center, and the water goes down a tiny step. An agent on a scooter follows a wire over two green hills to a second bird bath, labelled at the power plant, which goes down a clearly bigger step. The agent wants to pour one into the other, and both sparrows shake their heads. Tapping the scene plays it again."><figcaption>Two places, two waters. Don't pour them together.</figcaption></figure>

Don't add the two, says OpenAI: they may come from entirely different watersheds. Google's figure for May 2025 is 0.26 milliliters, at the data center only.

**Place matters.** Closed loop cooling uses almost no water from day to day, but it can need more electricity, and that takes water somewhere else. **Season matters too.** OpenAI looked at one July, and says a single month may not show the seasons.

## Why is ChatGPT bad for the environment at large scale?

Because demand grows faster than efficiency. That is Berkeley Lab's explanation for US data centers: newer chips do more with each unit of energy, and growth more than cancels it out. OpenAI's average electricity per question fell 27% from March to July 2026, but it says total use can still grow.

Heavy jobs weigh more than chats. [TokWatt](https://arxiv.org/abs/2610.39846), one researcher's open database of Oct 2026, takes 0.34 watt-hours for a short answer. Its values for bigger jobs, all rough:

* **A picture:** 1.2 watt-hours, with a range of 0.63 to 13.
* **A short video clip:** 124, with a range of 4.3 to 944. Both values come from open models, not from ChatGPT.
* **A task for a coding agent:** 150, with a range of 60 to 290. It rests on one analyst's own logs and is among the least certain values.

## What can you do that helps a little?

Ask for less work per answer: OpenAI's report ties energy use to how much text the model reads and writes. None of these sources measures what a habit saves, so we give no number.

1. **Send the pages that matter,** not the whole file. For GPT 4o, Epoch AI estimated about 2.5 watt-hours with a long magazine article attached, and almost 40 with 200 pages.
2. **Keep long agent jobs for work that needs them.** A short question doesn't.
3. **Settle a picture or video in words first.** Then make it once.

## What do we still not know?

OpenAI's total. OpenAI says the study doesn't show the company's whole footprint, or what one data center does to a community's water or grid. Also open:

* **Training.** For one recent flagship model, OpenAI estimates about 2.43 watt-hours per question for the main training step, as of 7 Oct 2026. The number falls with use, and later training steps aren't in it.
* **Emissions outside the US.** OpenAI gives 0.15 grams of CO2 equivalent for the typical question and 1.5 on average, for US sites and their electricity only.
* **Agents alone.** OpenAI's figures put Codex and ChatGPT together.

## Where to go next

Long jobs can also use up your plan faster: see [ChatGPT usage limits](/blog/chatgpt-usage-limits/). For how fast AI use grew at one service, see [OpenRouter's State of AI](/blog/openrouter-state-of-ai-2026/). [Munder Difflin](https://harnessmd.com/download?src=is-chatgpt-bad-for-the-environment&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Agents do long jobs, so the higher figures above apply to that kind of work. More in [concepts](/blog/topics/concepts/).

## Sources

The pages linked above and OpenAI's [summary of its report](https://openai.com/index/how-much-water-and-electricity-does-ai-use/), all read 28 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/is-chatgpt-bad-for-the-environment/motion.css"><script defer src="/blog/assets/media/is-chatgpt-bad-for-the-environment/motion.js"></script>
