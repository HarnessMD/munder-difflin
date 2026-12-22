---
title: "Claude Opus 5.6 for knowledge work: what it does well and how to use it"
seoTitle: "Claude Opus 5.6 for Knowledge Work: 3 Tasks With Prompts"
description: "Claude Opus 5.6 for knowledge work: what Anthropic and its customers report on documents, legal, finance and reports, plus three tasks with example prompts."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude opus 5.6 for knowledge work"
secondaryKeywords: ["claude opus 5.6 document review", "claude opus 5.6 legal", "claude opus 5.6 finance", "claude opus 5.6 reports", "claude opus 5.6 prompts"]
tags: ["Concepts", "AI Agents", "Knowledge Work"]
faq:
  - q: "Is Claude Opus 5.6 good for knowledge work?"
    a: "Anthropic says Opus 5.6 is built for long running agentic coding and knowledge work, and that it reads sources more deeply and checks its work more than Opus 5.5. Its own figures put it ahead of Opus 5.5 on a legal benchmark and a health benchmark. Checked 22 Dec 2026."
  - q: "Can I use Claude Opus 5.6 without writing code?"
    a: "Yes. Anthropic's post of 21 Dec 2026 says both new models are on all paid plans in the Claude apps. You type a request, attach your files and read the answer. No code is needed."
  - q: "Is Claude Opus 5.6 on the Free plan?"
    a: "The Free plan on claude.ai gets Sonnet 5.6 as its default model, per Anthropic's post of 21 Dec 2026. Opus 5.6 is on the paid plans."
  - q: "What kind of office tasks suit Opus 5.6 best?"
    a: "Long jobs where accuracy matters: checking a set of documents against each other, drafting a report from data, and reading dense charts. Customers in Anthropic's post report gains in finance research, credit reviews, legal work and report drafting."
  - q: "Should I pick Opus 5.6 or Sonnet 5.6 for everyday office work?"
    a: "Anthropic says Sonnet 5.6 is more dependable on high volume work than Sonnet 5.5, and it costs half as much per token as Opus 5.6 on the API. Use Opus 5.6 for the long, hard jobs where a missed detail costs you."
---

Claude Opus 5.6 is Anthropic's model for long running knowledge work as well as coding, released 21 Dec 2026. Anthropic says it reads sources more deeply and checks its work more than Opus 5.5, at the same price. Give it long document jobs, ask it to show its sources, and check the numbers. Checked 22 Dec 2026.

For the short list of everything it does well, see [what Claude Opus 5.6 is really good at](/blog/what-is-claude-opus-5-6-good-at/).

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-for-knowledge-work&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 22 Dec 2026 |
| --- | --- | --- |
| Released | 21 Dec 2026 | Anthropic model page |
| Built for | Long running agentic coding and knowledge work | Anthropic model page |
| In the Claude apps | All paid plans; Free plan default is Sonnet 5.6 | Anthropic post |
| API price | $4 input, $20 output per million tokens, same as Opus 5.5 | Anthropic pricing page |
| Context | 1M tokens, roughly 555k words | Anthropic models page |

## What is Claude Opus 5.6 good at in knowledge work?

It is best at long, careful jobs on many documents, where it has to read closely and check itself. Anthropic's post of 21 Dec 2026 puts it this way: "It's more conscientious than Opus 5.5, reading sources deeply and doing more to check its work."

Anthropic also lists better vision, including "reading dense charts and documents".

Two of Anthropic's figures from the same post fit office work. Both scores below are from Anthropic's benchmark table, at each model's highest effort setting where reported.

* **Harvey LAB 2.0, a legal benchmark scored in Elo:** 2219 for Opus 5.6, against 2031 for Opus 5.5 and 2132 for Fable 5.2.
* **HealthBench Professional:** 76.7% for Opus 5.6, against 71.4% for Opus 5.5, per the 21 Dec 2026 table.

The model page sums it up: Opus 5.6 is "the model to start with for most workloads." Our page on [Claude Opus 5.6](/blog/claude-opus-5-6/) covers the rest of the launch.

<figure class="mg" data-scene="elo"><img src="/blog/assets/media/claude-opus-5-6-for-knowledge-work/elo.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A tall ruler stands on a white page with the heading Harvey LAB 2.0, legal, Elo. Three flat markers slide up it one after another and stop: Opus 5.5 at 2031, Fable 5.2 at 2132, then Opus 5.6 at 2219, the highest. A tag under the ruler reads Anthropic's figures. Clicking restarts it."><figcaption>Harvey LAB 2.0 legal scores in Elo, Anthropic's figures from its post of 21 Dec 2026.</figcaption></figure>

## What do Anthropic's customers report?

They report more thorough reading and fewer made up claims. These are customer results quoted in Anthropic's post of 21 Dec 2026, not independent tests.

* **Klarna:** Igor Slutskii says that on nine past investigations, "At Medium effort it beat Opus 5.5 on all nine cases, with about a third of the false or unsupported claims."
* **AlphaSense:** on 50 finance questions, Opus 5.6 read 2.6 times as many documents as Opus 5.5 and found more recent sources, with about half the model calls.
* **Hebbia:** in a credit committee review, it caught where a company's filings disagreed with the credit agreement, details Opus 5.5 missed.
* **Box:** on drafting reports from data, it scored 90.6% in Box's evaluations, against 86.9% for Opus 5.5 (Dec 2026).
* **Legora:** Jake Lauritzen calls it great at the hardest legal work.

Three of the five, Klarna, AlphaSense and Hebbia, describe the same pattern: more reading, more checking, fewer misses.

<figure class="mg" data-scene="pile"><img src="/blog/assets/media/claude-opus-5-6-for-knowledge-work/pile.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Two stacks of paper sheets grow side by side on a white desk under the heading 50 finance questions, AlphaSense. The left stack, Opus 5.5, stops low at 1x documents. The right stack, Opus 5.6, keeps rising to 2.6x documents. A small tag then appears under it that reads about half the model calls. Clicking restarts it."><figcaption>AlphaSense's result as reported in Anthropic's post of 21 Dec 2026.</figcaption></figure>

## How should a non engineer use Claude Opus 5.6?

Give it one clear job, attach the real files, and tell it how to prove its answer. Here are three tasks that match what Anthropic and its customers describe, with prompts you can copy.

**1. Check a set of documents against each other.** This is the Hebbia and Legora kind of work.

> I have attached a supplier contract, its two amendments and last quarter's invoices. List every place where an invoice or an amendment disagrees with the contract. For each one, quote both passages with page numbers and say how sure you are. If something is unclear, say so instead of guessing.

**2. Draft a report from data.** This is the job Box measured.

> Here is a spreadsheet of monthly sales by region for 2026. Write a one page summary for the leadership team: three findings, a short table, and one sentence on what to watch in January. Before you finish, recheck every number in your text against the spreadsheet and list any you corrected.

**3. Read dense charts and pull out the numbers.** This leans on the vision gains Anthropic lists.

> The attached PDF is a 40 page market report full of charts. For each chart, write its title, what it measures, and the three most important values. Mark any value you had to estimate from the chart rather than read from a label.

Three habits help on every task. Ask for quotes and page numbers, so you can check claims fast. Ask it to recheck its own numbers before it stops. And keep the attachment as the source of truth, not the model's memory, since its reliable knowledge runs to Oct 2026, as of 22 Dec 2026 per the model page.

<figure class="mg" data-scene="report"><img src="/blog/assets/media/claude-opus-5-6-for-knowledge-work/report.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A small spreadsheet grid on the left slides right and folds into a report page with lines of text and a table. Two score stamps then press onto the page one after the other: Opus 5.5 86.9% and Opus 5.6 90.6%. A heading reads drafting reports from data, Box. Clicking restarts it."><figcaption>Box's report drafting scores, as reported in Anthropic's post of 21 Dec 2026.</figcaption></figure>

## Should you use Opus 5.6 or Sonnet 5.6 for office work?

Use Opus 5.6 for the long jobs where a missed detail is expensive, and Sonnet 5.6 for the rest. Anthropic says Sonnet 5.6 is more dependable on high volume work than Sonnet 5.5. In the same post of 21 Dec 2026, an external tester had Sonnet 5.6 audit 540 pages of company documents, and it found 94% of planted errors, against 65% for Sonnet 5.5.

Sonnet 5.6 also costs half as much per token on the API, $2 input and $10 output per million tokens, per the pricing page read 22 Dec 2026. Our [Sonnet 5.6 vs Opus 5.6](/blog/claude-sonnet-5-6-vs-opus-5-6/) page compares the two by job. If you are on the Free plan, see [Sonnet 5.6 on the Free plan](/blog/claude-sonnet-5-6-free-plan/).

If Opus 5.6 still falls short, Anthropic's models page points to [Claude Fable 5.2](/blog/claude-fable-5-2/) for demanding reasoning and long horizon agentic work.

## Where can you use it, and is there a holiday bonus?

You can use it on any paid Claude plan. On eligible Pro, Max, Ultra, Team and seat based Enterprise plans, usage limits are up to 2x until 3 Jan 2027 at 4 p.m. PT. Anthropic's post says it is "increasing usage limits up to 2x for customers on eligible paid plans from December 21 to January 3."

## Running knowledge work with a team of agents

One model answering one prompt is only part of the job. Long work often needs a researcher, a writer and a checker working side by side. [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-for-knowledge-work&cta=end) runs engines such as Claude Code, Codex and Gemini CLI on your own computer, with subscriptions you already pay for, and each agent can take a different job.

## Sources

* Anthropic, "Introducing Claude Opus 5.6 and Claude Sonnet 5.6", 21 Dec 2026: https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6
* Anthropic, Claude Opus 5.6 model page, read 22 Dec 2026: https://platform.claude.com/docs/en/models/opus-5-6/overview
* Anthropic, models overview, read 22 Dec 2026: https://platform.claude.com/docs/en/models/overview
* Anthropic, pricing, read 22 Dec 2026: https://platform.claude.com/docs/en/about-claude/pricing

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-for-knowledge-work/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-for-knowledge-work/motion.js"></script>
