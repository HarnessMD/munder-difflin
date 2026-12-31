---
title: "What Is the Anthropic Economic Index? The Dec 2026 Report"
description: "The Anthropic Economic Index tracks what people use Claude for, task by task. What the new report and monthly data show and how to read them (16 Dec 2026)."
date: 2026-12-16
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "anthropic economic index"
secondaryKeywords: ["anthropic economic index report", "anthropic economic index data", "claude economic index", "anthropic economic index survey", "anthropic ai usage index"]
tags: ["Concepts", "AI Research", "Anthropic"]
faq:
  - q: "Is the Anthropic Economic Index data free to download?"
    a: "Yes. The data is on Hugging Face at huggingface.co/datasets/Anthropic/EconomicIndex. The dataset card says the data is released under CC-BY and the code under the MIT License. The newest release, release-2026-10, holds monthly data through October 2026."
  - q: "How often is the Anthropic Economic Index updated?"
    a: "Monthly, from December 2026. Anthropic's data release of 15 Dec 2026 says it will publish monthly data about 45 days after the month ends, and will keep publishing full reports periodically."
  - q: "Does the Anthropic Economic Index show AI is taking jobs?"
    a: "Not so far, by Anthropic's own reading. The 15 Dec 2026 report says AI has not visibly affected unemployment or wages, while productivity grew faster in the industries most exposed to AI, although AI is likely not the only cause."
  - q: "Can I compare the new numbers with older Economic Index reports?"
    a: "No. Anthropic rebuilt its sampling, classifier and filters, and says the December 2026 data should be treated as a fresh baseline. Compare months within the new series instead of against figures from past reports."
  - q: "Which Claude products does the data cover?"
    a: "Three: Claude chat and Cowork on Free, Pro and Max plans from April 2024; user initiated Claude Code sessions on Free, Pro and Max plans from April 2026; and Anthropic's first party API, excluding Claude Code, from April 2026. Only chat and Cowork has country and subregion data."
---

The Anthropic Economic Index is Anthropic's record of what people actually use Claude for, mapped to the work tasks in the US O*NET database. It started in February 2025. A new report and monthly open data came out on 15 Dec 2026, with data through October 2026. Checked 16 Dec 2026.

This explainer is part of our [Concepts hub](/blog/topics/concepts/), which covers the ideas behind AI agents. If you would rather run a team of agents yourself, [Munder Difflin](https://harnessmd.com/download?src=what-is-the-anthropic-economic-index&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. [AI Agent Use Cases From a Real Company](/blog/ai-agent-use-cases-our-office/) lists the tasks our own office hands to agents.

## What is the Anthropic Economic Index?

**It is a series of reports and open datasets on how people use Claude, task by task**. Anthropic's [December 2026 data release](https://www.anthropic.com/research/economic-index-data-release-december-2026) says "We launched the Anthropic Economic Index in February 2025" and that it "tracks how people and businesses use Claude across occupations, industries, and geographies." The [Index home page](https://www.anthropic.com/economic-index) read "Last updated: December 15, 2026" when we checked.

Unlike a survey, it starts from what people do in Claude, not what they say they do. The [15 Dec report](https://www.anthropic.com/research/economic-index-december-2026-report) measures an industry's exposure to AI by "how often Claude is used for tasks typically performed by workers in that industry." A separate monthly Anthropic Economic Index Survey asks Claude users on personal plans what they report; the new report uses both.

## What did the 15 Dec 2026 report find?

**AI shows up in productivity in the most exposed industries, but not yet in unemployment or pay**. These are Anthropic's own figures, with their qualifiers.

| Finding | Anthropic's words and numbers | Source | Date |
| --- | --- | --- | --- |
| Productivity, most exposed quarter of industries | "annual labor productivity growth has sped up by 6 percentage points more than in other industries, although AI is likely not the only cause" | [Report](https://www.anthropic.com/research/economic-index-december-2026-report) | 15 Dec 2026 |
| Overall US estimate | a "cautious estimate" of 0.3 to 1 percentage points per year of extra labor productivity growth due to AI since 2025 | [Report](https://www.anthropic.com/research/economic-index-december-2026-report) | 15 Dec 2026 |
| Jobs and pay | "AI has not visibly affected unemployment or wages." | [Report](https://www.anthropic.com/research/economic-index-december-2026-report) | 15 Dec 2026 |
| AI raises productivity a lot or enormously, more exposed jobs | "from 73% to 84%", workers asked in both April and October | [Report](https://www.anthropic.com/research/economic-index-december-2026-report) | 15 Dec 2026 |
| Work tasks AI could do on its own | "44% of their work tasks entirely on its own, up from 36% in April" | [Report](https://www.anthropic.com/research/economic-index-december-2026-report) | 15 Dec 2026 |
| Most common 1% of tasks | "about 32% of conversations" in October 2024, "only 26%" two years later | [Data release](https://www.anthropic.com/research/economic-index-data-release-december-2026) | 15 Dec 2026 |
| Claude Code sessions fixing, building or configuring software | "fell from 56% in May 2026 to 45% in October" | [Data release](https://www.anthropic.com/research/economic-index-data-release-december-2026) | 15 Dec 2026 |

The 73% and 84% come from about 650 people asked in both months; the report adds "our sample is too small to rule out an equal increase in both groups." The work tasks AI could do are workers' own estimates.

<figure class="mg" data-scene="abacus"><img src="/blog/assets/media/what-is-the-anthropic-economic-index/abacus.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a yellow abacus frame holds two rows of beads. On the top row, labelled work tasks AI could do, blue beads slide from 36% to 44%. On the bottom row, labelled a lot or enormously, mint beads slide from 73% to 84%. Lilac tags at the two ends read April and October. Tap the frame to slide the beads back to April and replay."><figcaption>Survey answers from workers asked in both April and October 2026. Anthropic's report, 15 Dec 2026.</figcaption></figure>

## How is the Anthropic Economic Index data built?

**Anthropic samples conversations every hour, has Claude Sonnet 4.6 classify them against O*NET tasks, and publishes monthly aggregates**. The [v1.0 data documentation](https://huggingface.co/datasets/Anthropic/EconomicIndex/raw/main/v1.0/README.md) on Hugging Face sets out the method:

* **Task taxonomy.** The classifier steps through O*NET 30.2's work activity hierarchy, so data comes at four levels, from task up to generalized work activity. Occupations come from the task, "so they describe what the person was doing, not who was doing it."
* **Privacy.** The report says its analysis "relies on privacy-preserving methods." Only aggregates are published, and a cell appears only if it meets "the aggregation thresholds and a minimum per-geography sample size". Potential usage policy violations are removed first.
* **Location.** Countries and subregions are "inferred from IP addresses".

The release, release-2026-10, covers three products, all through October 2026:

| Product | Scope | Data from | Geography |
| --- | --- | --- | --- |
| Chat and Cowork | Free, Pro and Max plans | April 2024 | Global, country, subregion |
| Claude Code | User initiated sessions, Free, Pro and Max plans | April 2026 | Global only |
| 1P API | First party API, excluding Claude Code | April 2026 | Global only |

New data arrives monthly, "about 45 days after the month ends", under CC-BY per the [dataset card](https://huggingface.co/datasets/Anthropic/EconomicIndex). Yes, it has more acronyms than a tax form.

<figure class="mg" data-scene="sieve"><img src="/blog/assets/media/what-is-the-anthropic-economic-index/sieve.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, soft white conversation cards drop one by one into a yellow sieve that shakes side to side. A blue tag on the sieve reads O*NET tasks. Each card falls through into one of three jars: a sky jar labelled Chat and Cowork, a lilac jar labelled Claude Code and a mint jar labelled 1P API. A soft white card below reads Data through October 2026. Tap the sieve to shake out another card."><figcaption>Sampled conversations are classified into O*NET tasks and published by month for three products. Anthropic's data release, 15 Dec 2026.</figcaption></figure>

## How should you read a share in the Index?

**A share shows how sampled Claude usage is split, not how much AI is used**. The documentation says values "do not measure total usage or its growth." So when the top 1% of tasks falls from about 32% of conversations in October 2024 to 26% in October 2026, all other tasks gained share; the top tasks were not necessarily used less. Read it as a share, not a total.

Two more rules from the documentation: a missing row means a cell "was not published, not necessarily that there were no observations", and fixed hourly samples "give extra weight to low-traffic hours, such as nights and weekends." Our view: chat data from Free, Pro and Max plans leans toward individuals more than company rollouts.

<figure class="mg" data-scene="scales"><img src="/blog/assets/media/what-is-the-anthropic-economic-index/scales.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On white, a lilac balance scale holds a yellow weight labelled top 1% of tasks on the left pan and a pile of small mint weights labelled all other tasks on the right. The yellow weight shrinks from 32% to 26% and the scale tips toward the mint pile. A sky card above reads a share, not a total. Tap the scale to tip it back to October 2024."><figcaption>The most common 1% of tasks fell from about 32% to 26% of conversations between October 2024 and October 2026. Anthropic's data release, 15 Dec 2026.</figcaption></figure>

## Why can't you compare it with older reports?

**Anthropic rebuilt the pipeline, so older figures do not line up**. It says this data "should be treated as a fresh baseline rather than a continuation of earlier reports." Other stated limits: values "for small places and rare tasks may be noisy", subregion values are approximate, past data may be revised with a changelog, and on the rough 1.5 percentage points a year implied by the 6 point gap, the report says "We still suspect that this overstates the contribution of AI so far."

Our view: it is the most detailed public record of AI use by task we know of, but it is one company's traffic. Read it next to our [OpenRouter State of AI 2026: Key Numbers and Top Models](/blog/openrouter-state-of-ai-2026/), and see [AI Agents for Business: A Weekly Loop for a One Person Studio](/blog/ai-agents-for-business/) for tasks handed to agents in practice.

## Frequently asked questions

### Is the Anthropic Economic Index data free to download?

Yes. It is on [Hugging Face](https://huggingface.co/datasets/Anthropic/EconomicIndex), data under CC-BY and code under the MIT License.

### How often is it updated?

Monthly from December 2026, about 45 days after each month ends.

### Does it show AI is taking jobs?

Not so far: the report says AI has not visibly affected unemployment or wages.

## Sources

- [Anthropic Economic Index](https://www.anthropic.com/economic-index), read 16 Dec 2026
- [Anthropic Economic Index report: Undercurrents](https://www.anthropic.com/research/economic-index-december-2026-report), 15 Dec 2026, read 16 Dec 2026
- [Anthropic Economic Index data release: December 2026](https://www.anthropic.com/research/economic-index-data-release-december-2026), 15 Dec 2026, read 16 Dec 2026
- [Hugging Face dataset card](https://huggingface.co/datasets/Anthropic/EconomicIndex), read 16 Dec 2026
- [v1.0 data documentation](https://huggingface.co/datasets/Anthropic/EconomicIndex/raw/main/v1.0/README.md), read 16 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-the-anthropic-economic-index/motion.css"><script defer src="/blog/assets/media/what-is-the-anthropic-economic-index/motion.js"></script>
