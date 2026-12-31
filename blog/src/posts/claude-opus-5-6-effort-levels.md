---
title: "Claude Opus 5.6 effort levels: low to max, and when to change them"
seoTitle: "Claude Opus 5.6 Effort Levels: Low, Medium, High, Xhigh, Max"
description: "Claude Opus 5.6 has five effort levels and defaults to medium. What each changes, Anthropic's medium effort results and example settings. Checked 22 Dec 2026."
date: 2026-12-22
updated: 2026-12-30
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude opus 5.6 effort levels"
secondaryKeywords: ["opus 5.6 default effort", "opus 5.6 medium effort", "opus 5.6 xhigh effort", "opus 5.6 max effort", "output_config effort"]
tags: ["Concepts", "Claude API", "AI Agents"]
faq:
  - q: "What are the effort levels for Claude Opus 5.6?"
    a: "Low, medium, high, xhigh and max, per Anthropic's migration guide read on 22 Dec 2026. On the API you set them with output_config.effort, in Claude Code with /effort."
  - q: "What is the default effort on Claude Opus 5.6?"
    a: "Medium, on the API and in Claude Code, the same as Sonnet 5.6. Fable 5.2 defaults to high on the API, but to medium in the Claude app and Claude Code. Anthropic's pages, read 28 Dec 2026."
  - q: "Can I turn thinking off on Opus 5.6?"
    a: "No. Thinking is adaptive and always on. Anthropic's launch post of 21 Dec 2026 says requests that turn it off will return an error. Use a lower effort level to get less thinking."
  - q: "Is medium effort good enough on Opus 5.6?"
    a: "On Anthropic's figures, medium effort Opus 5.6 scored 56% on FrontierCode 2.0 against 31% for Opus 5.5 at medium, at a lower cost per rollout. Test it on your own tasks before you decide."
  - q: "Do thinking tokens cost money?"
    a: "Yes. Anthropic's migration guide says thinking tokens count toward max_tokens and are billed as output tokens, even when their text is not returned. Opus 5.6 output costs $20 per million tokens as of 22 Dec 2026."
---

Claude Opus 5.6 has five effort levels: low, medium, high, xhigh and max. Medium is the default, on the API and in Claude Code. Thinking is always on, so effort is the one dial for how much the model thinks. Anthropic's advice is to start at medium and test other levels on your own tasks. Checked 28 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-effort-levels&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

The facts below come from Anthropic's [model page](https://platform.claude.com/docs/en/models/opus-5-6/overview), [migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) and [launch post](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6) of 21 Dec 2026. For the model itself, see our [Claude Opus 5.6 overview](/blog/claude-opus-5-6/).

| Fact | Value | Source, read 22 Dec 2026 |
| --- | --- | --- |
| Effort levels | low, medium, high, xhigh, max | Migration guide |
| Default effort on the API | medium (Sonnet 5.6 also medium, Fable 5.2 high) | Model page |
| Default effort in Claude Code | medium, for all three | [Claude Code docs](https://code.claude.com/docs/en/model-config), read 28 Dec 2026 |
| Thinking | "Adaptive (always on)" | Model page |
| Setting on the API | `output_config.effort` | Migration guide |
| Thinking tokens | Count toward `max_tokens`, billed as output | Migration guide |
| Output price, 22 Dec 2026 | $20 per 1M tokens | Model page |

## What does the effort level change?

It sets how much Opus 5.6 thinks. The model page says "Adaptive thinking is always on, and you control its depth with effort." The migration guide adds: "For less thinking, lower the effort level."

That thinking costs tokens. The migration guide says thinking tokens "count toward `max_tokens`" and are billed as output tokens, "even when their text isn't returned. To spend fewer, lower the effort level."

You cannot switch thinking off. The launch post says "requests that turn it off will return an error." One more catch from the guide: "A level doesn't mean the same amount of thinking on every model." Medium on Opus 5.6 is not medium on Fable 5.2, so do not copy a setting across models and expect the same bill.

<figure class="mg" data-scene="dial"><img src="/blog/assets/media/claude-opus-5-6-effort-levels/dial.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A round dial with five marks reads low, medium, high, xhigh and max. The needle sweeps from low to max and back, then rests on medium, where a tag reads default. A line under the dial reads thinking is always on. Tapping a mark moves the needle there."><figcaption>Opus 5.6 effort levels, default medium, thinking always on. Anthropic model page and migration guide, read 22 Dec 2026.</figcaption></figure>

## How good is medium effort on Opus 5.6?

On Anthropic's figures, medium Opus 5.6 beats Opus 5.5 at medium, often for less money. These are Anthropic's figures from its 21 Dec 2026 post, not ours:

* **FrontierCode 2.0:** "At Medium effort, Opus 5.6 scores 56% to Opus 5.5's 31% at a lower cost per rollout."
* **Artificial Analysis Intelligence Index v5.1:** at medium, Opus 5.6 scores 59 to Opus 5.5's 45, "at a lower cost per task".
* **Computational materials science, internal:** at medium, Opus 5.6 scores 46 to Opus 5.5's 33, at about two thirds of the cost per task.

The post also says that "At default effort, Opus 5.6 outperforms Opus 5.5 at a similar or lower cost per task." One customer result points the same way. Igor Slutskii, Director of Engineering at Klarna, replayed nine past production investigations: "At Medium effort it beat Opus 5.5 on all nine cases, with about a third of the false or unsupported claims."

Max is still the top of the chart. On the same index Opus 5.6 scores 65 at max effort, and at high it matches GPT-6.3 Astra's best score of 61 for about a third of the cost, per Anthropic. For a model by model view, see [Opus 5.6 vs Opus 5.5](/blog/claude-opus-5-6-vs-opus-5-5/).

<figure class="mg" data-scene="bars"><img src="/blog/assets/media/claude-opus-5-6-effort-levels/bars.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. Three pairs of bars grow side by side under a heading that reads at medium effort. FrontierCode 2.0: Opus 5.6 56%, Opus 5.5 31%. Intelligence Index v5.1: Opus 5.6 59, Opus 5.5 45. Materials science: Opus 5.6 46, Opus 5.5 33. Tapping the scene plays it again."><figcaption>Medium effort scores, Opus 5.6 against Opus 5.5. Anthropic's figures, launch post of 21 Dec 2026.</figcaption></figure>

## When should you raise the effort?

When medium falls short on your own tests and the job is long or hard. Test the next level up and compare quality, cost and latency on the same tasks, as the guide asks.

Higher effort needs room. The guide says to start `max_tokens` at 128,000 for agentic coding, or 64,000 for other work, at xhigh or max, and to stream the response. If you use compaction, set at least 64,000 at those levels.

If even that is not enough, Anthropic's [models overview](https://platform.claude.com/docs/en/models/overview) says to use Fable 5.2 "when your evals on Claude Opus 5.6 at higher effort still fall short." Our [Claude Fable 5.2 page](/blog/claude-fable-5-2/) covers that model.

## When should you lower it?

When you once turned thinking off to save tokens. The guide's words: "Where you disabled thinking to save tokens, use a lower effort level." The launch post says the same for Sonnet 5.5 users without thinking: "set effort to Low and raise `max_tokens`".

Anthropic's [pricing page](https://platform.claude.com/docs/en/about-claude/pricing) suggests the same order for cost: start with Opus 5.6, then "try a lower effort level" or a cheaper model, and compare the cost per completed task. Our [Opus 5.6 pricing page](/blog/claude-opus-5-6-pricing/) has every rate.

## Example settings to start from

Each row is a starting point drawn from Anthropic's guidance above, not a rule.

| Job | Effort | `max_tokens` |
| --- | --- | --- |
| Calls that used to run with thinking off | low | raise it, for example 16,000 |
| Most work, before you have test results | medium | revisit it; thinking counts toward it |
| API code moving from Sonnet 5.5 that relied on its default | high | revisit it; thinking counts toward it |
| Long agentic coding run | xhigh or max | 128,000, streamed |
| Other long work at the top levels | xhigh or max | 64,000, streamed |

The low row matches the guide's own example request:

```json
{
  "model": "claude-opus-5-6",
  "max_tokens": 16000,
  "output_config": { "effort": "low" },
  "messages": [{ "role": "user", "content": "..." }]
}
```

The high row comes from the guide's note for Sonnet 5.5 code: on the API, the default "drops from `high` to `medium`", so set `output_config.effort` to `high` to keep your current level. Moving code over? Our [Opus 5.6 migration guide](/blog/claude-opus-5-6-migration-guide/) lists the other changes, and our guide to [prompting Claude Opus 5.6](/blog/prompting-claude-opus-5-6/) pairs each common symptom with Anthropic's prompt fix.

<figure class="mg" data-scene="budget"><img src="/blog/assets/media/claude-opus-5-6-effort-levels/budget.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A long bar reads max_tokens. As a slider steps from low to max, a lilac segment that reads thinking grows inside the bar and a green segment that reads answer sits after it. At xhigh and max, the bar stretches and a tag reads 128,000 for agentic coding. A line under the bar reads thinking is billed as output. Tapping the scene plays it again."><figcaption>Thinking counts toward max_tokens and is billed as output. Anthropic migration guide, read 22 Dec 2026.</figcaption></figure>

## Setting effort for a team of agents

Effort is a setting per request, so different jobs can run at different levels. [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-effort-levels&cta=end) runs engines such as Claude Code and Codex on your own computer, with subscriptions you already pay for, and each agent can take a different job. The model and effort an engine uses stay that engine's settings.

## Sources

* Anthropic, [Claude Opus 5.6 model page](https://platform.claude.com/docs/en/models/opus-5-6/overview), read 22 Dec 2026
* Anthropic, [Claude Opus 5.6 migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide), read 22 Dec 2026
* Anthropic, [Introducing Claude Opus 5.6 and Claude Sonnet 5.6](https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6), 21 Dec 2026
* Anthropic, [Models overview](https://platform.claude.com/docs/en/models/overview), read 22 Dec 2026
* Anthropic, [Pricing](https://platform.claude.com/docs/en/about-claude/pricing), read 22 Dec 2026. For defaults by place, [Claude Code docs](https://code.claude.com/docs/en/model-config) and [Fable 5.2 announcement](https://www.anthropic.com/claude-fable-and-mythos-5-2), read 28 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-effort-levels/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-effort-levels/motion.js"></script>
