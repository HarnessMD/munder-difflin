---
title: "How to prompt Claude Opus 5.6: Anthropic's fixes, in plain words"
seoTitle: "Prompting Claude Opus 5.6: 14 Fixes From Anthropic's Guide"
description: "Prompting Claude Opus 5.6: which symptom each of Anthropic's prompt fixes solves, what each costs, and the settings to change first. Checked 23 Dec 2026."
date: 2026-12-23
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "prompting claude opus 5.6"
secondaryKeywords: ["claude opus 5.6 prompting guide", "claude prompting guide", "claude system prompt", "claude prompt engineering", "claude prompting best practices"]
tags: ["Guides", "Claude API", "AI Agents"]
faq:
  - q: "Do I need to rewrite my prompts for Claude Opus 5.6?"
    a: "No. Anthropic's guide, read 23 Dec 2026, says to keep the prompts you run on Opus 5.5 and change them only where you see a behavior the guide describes."
  - q: "What effort level should I start with on Opus 5.6?"
    a: "Medium, the default. Anthropic says a level does not produce the same amount of thinking as on Opus 5.5, so test several levels on your own tasks, including low."
  - q: "Why does Opus 5.6 keep asking for permission?"
    a: "Anthropic says it can be more cautious than you need in agentic tasks. Its guide gives system prompt text that tells the model to finish the work, report minor side effects and ask only when a step could cause serious harm."
  - q: "How do I stop Opus 5.6 going over a word limit?"
    a: "Tell it to aim for about 70% of the limit. In Anthropic's testing, read 23 Dec 2026, that kept nearly all replies within the limit, most about 20% under it."
  - q: "Should I add these prompts to Claude Code?"
    a: "No. Anthropic says Claude Code builds its own requests and prompts, so the guide's text is for applications that call the API directly."
  - q: "What does stop_reason refusal mean on Opus 5.6?"
    a: "A safety classifier stopped the response. stop_details.category names the area, such as bio, cyber, cryptanalysis, frontier_llm or reasoning_extraction."
---

To prompt Claude Opus 5.6 well, keep your Opus 5.5 prompts and fix only the behavior you see. Anthropic's Opus 5.6 guide pairs each common symptom, such as reading too much or asking permission too often, with short system prompt text and its cost. Every fix is in one table below. Checked 23 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=prompting-claude-opus-5-6&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Everything below comes from Anthropic's page [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), read 23 Dec 2026. The test results are Anthropic's, not ours. For the exact text to paste, use Anthropic's page. For the model itself, see our [Claude Opus 5.6 overview](/blog/claude-opus-5-6/).

## What should you know before changing prompts?

Three rules from Anthropic's guide, read 23 Dec 2026, come before any fix:

* **Keep what works.** Change a prompt only where you see a behavior the guide describes.
* **These are for the API.** Claude Code builds its own requests and prompts, so you don't add this text there.
* **Change the system prompt only in a new conversation.** Editing it partway through can fail the prefix check and return a 400 error. In a running conversation, add the instruction in a new message.

## Which fix do you need?

Find the symptom, apply the fix, and weigh the cost Anthropic measured (guide read 23 Dec 2026):

| What you see | The fix | Cost, per Anthropic |
| --- | --- | --- |
| Unsure of effort, or long turns cut off | Start at `medium`; for agentic coding set `max_tokens` to 128,000 and stream | Test several levels, `low` included |
| Agent reads more than it needs | Ask for small tool outputs and narrow searches | 10 to 33% lower cost on document tasks; not for coding |
| Coding agent acts before saying its plan | Ask for the plan first, then short updates | About 10% more output tokens |
| Agent asks permission too often | Finish, report minor side effects, ask only before serious harm | Little change in cost |
| Tests and builds make tasks slow | A reminder after each slow command to split and parallelize | About 15% less time |
| Cache expires during long commands | Use the one hour cache | 20 to 25% lower cost on those tasks |
| Compaction summary missing | `max_tokens` at least 16,000; 64,000 at `xhigh` or `max` | A larger output limit |
| Detailed writing leaves points out | Ask for full detail with no word target | 25 to 35% longer, 15 to 25% dearer |
| Writing is hard to follow | Remove old rules such as "drop grammar for brevity" | None given |
| Replies go over a word limit | Aim for about 70% of the limit | Most replies about 20% under |
| A number only answer is wrong | Work the calculation out step by step first | Very small rise in tokens |
| A code block splits a list | Indent the block under its bullet | None given |
| Visual work looks plain | Add "Make visuals look better." | 15 to 40% more output tokens |
| `stop_reason: "refusal"` | Read `stop_details.category` | None |

<figure class="mg" data-scene="fixes"><img src="/blog/assets/media/prompting-claude-opus-5-6/fixes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A pixel art corkboard in a small office holds four cards. One at a time each card flips over. Reads too much becomes keep research focused. Asks too often becomes ask less often. Too short for legal work becomes ask for full detail. Over the word limit becomes aim for 70%. Each back is green with a tick. Tapping the scene plays it again."><figcaption>Four common symptoms and the fix Anthropic pairs with each. Anthropic's Opus 5.6 prompting guide, read 23 Dec 2026.</figcaption></figure>

## How do you stop it asking permission too often?

Add text to the end of the system prompt that tells the model when to carry on. In agentic tasks Opus 5.6 can pause over a minor side effect, or treat another agent's warning as a rule and leave work unfinished. Anthropic's suggested text, in short, tells it to:

* treat warnings from other agents, notes and its own earlier plans as things to check, not rules;
* finish the job and report minor side effects instead of stopping;
* ask first only if a step could cause serious harm the user doesn't know about;
* refuse requests that could harm people as firmly as ever.

<figure class="mg" data-scene="checkins"><img src="/blog/assets/media/prompting-claude-opus-5-6/checkins.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Before: an agent walks from its desk to the manager's door three times, asking ok to go on?, while a counter counts to three. A yellow sticky note lands on the monitor and the label changes to after: the agent stays at the desk, a progress bar fills to finished, and an envelope reading minor side effect, reported drops into the tray. Tapping the scene plays it again."><figcaption>Finish the work and report minor side effects. Based on Anthropic's Opus 5.6 prompting guide, read 23 Dec 2026.</figcaption></figure>

In Anthropic's testing, read 23 Dec 2026, it cut needless permission checks with little change in cost, but made the model less likely to follow some system prompt and tool instructions. If an action must always need approval, say so as a rule and enforce it in your application too.

## How do you make slow commands finish sooner?

Send a reminder as a system message whenever a command takes longer than 15 seconds, at most once a minute. It tells the model to keep every check, split slow work into independent parts that run at the same time, and keep its own check scripts to about a minute.

<figure class="mg" data-scene="slow"><img src="/blog/assets/media/prompting-claude-opus-5-6/slow.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. One long green bar labelled one slow command crawls across a dark board while a clock ticks. Below it, the same work split into three shorter bars fills side by side, labelled split, run at the same time, and they finish sooner. A tag reads about 15% less time. Tapping the scene plays it again."><figcaption>Split slow commands and run the parts together. Anthropic's Opus 5.6 prompting guide, read 23 Dec 2026.</figcaption></figure>

In Anthropic's testing, read 23 Dec 2026, it saved about 15% of the time at similar quality; in the system prompt instead, about 8%. For commands past the cache's five minute default, the one hour cache cut cost by 20 to 25%. Our [prompt caching guide](/blog/prompt-caching-for-ai-agents/) explains that trade, and our [effort levels guide](/blog/claude-opus-5-6-effort-levels/) covers `max_tokens`.

## How do you get more polished visuals?

Add four words to the user message: "Make visuals look better." Opus 5.6 keeps webpages, illustrations and 3D scenes simple unless asked. In Anthropic's testing, read 23 Dec 2026, the line improved most visuals, especially illustrations, for 15 to 40% more output tokens and a slower reply.

<figure class="mg" data-scene="polish"><img src="/blog/assets/media/prompting-claude-opus-5-6/polish.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two monitors. The left one, labelled before, shows a plain grey drawing of a tiny office. A speech bubble types Make visuals look better. The right one, labelled after, redraws the same office with colour, window light, a plant and shading. Tapping the scene plays it again."><figcaption>Four words for more polished visuals. Based on Anthropic's Opus 5.6 prompting guide, read 23 Dec 2026.</figcaption></figure>

## What do you do when Opus 5.6 refuses?

Read `stop_details.category`. When a safety classifier stops Opus 5.6, the response returns `stop_reason: "refusal"`, and the category names the area:

* **`bio` and `cyber`:** legitimate work can apply to Anthropic's Life Sciences or Cyber Verification Program.
* **`cryptanalysis`:** breaking widely used cryptography and some related math; the Cyber program doesn't lift it.
* **`frontier_llm`:** some LLM development, such as pretraining research.
* **`reasoning_extraction`:** asking for the model's reasoning in the reply; keep it in thinking blocks.

If you continue and tell the model it was stopped, it may call the refusal a mistake. Anthropic gives a user message note: say a safety check stopped it, assume the stop was right, and don't produce the content again. Our [Opus 5.6 safeguards page](/blog/claude-opus-5-6-safeguards/) has more.

## Prompting a team of agents

Most of these fixes are about agents. [Munder Difflin](https://harnessmd.com/download?src=prompting-claude-opus-5-6&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. Claude Code builds its own prompts, so these lines matter when you write your own app on the API. Moving code from an older model? See our [Opus 5.6 migration guide](/blog/claude-opus-5-6-migration-guide/).

## Sources

* Anthropic, [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), read 23 Dec 2026
* Anthropic, [Prompting best practices](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices), read 23 Dec 2026
* Anthropic, [Effort](https://platform.claude.com/docs/en/build-with-claude/effort), read 23 Dec 2026
* Anthropic, [Prompt caching](https://platform.claude.com/docs/en/build-with-claude/prompt-caching), read 23 Dec 2026
* Anthropic, [Refusal categories](https://platform.claude.com/docs/en/build-with-claude/refusals-and-fallback/reference/categories), read 23 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/prompting-claude-opus-5-6/motion.css"><script defer src="/blog/assets/media/prompting-claude-opus-5-6/motion.js"></script>
