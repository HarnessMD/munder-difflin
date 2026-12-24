---
title: "Migrate to Claude Opus 5.6: the 400 errors to fix first"
seoTitle: "Migrate to Claude Opus 5.6 from Opus 5.5 or Sonnet 5.5"
description: "Moving API code to Claude Opus 5.6 from Opus 5.5 or Sonnet 5.5: the 400 errors, data retention, effort and before and after requests. Checked 22 Dec 2026."
date: 2026-12-22
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "migrate to claude opus 5.6"
secondaryKeywords: ["claude opus 5.6 migration guide", "claude-opus-5-6 400 error", "opus 5.5 to opus 5.6", "sonnet 5.5 to opus 5.6", "between_tools thinking error"]
tags: ["Guides", "Claude API", "Python"]
faq:
  - q: "Can I just change the model ID to claude-opus-5-6?"
    a: "Not safely. Anthropic's migration guide, read 22 Dec 2026, says that if you change only the model ID, requests that work on your current model can return a 400 error on Claude Opus 5.6."
  - q: "What changes when moving from Opus 5.5 to Opus 5.6?"
    a: "The guide says prices are the same and your thinking and tool choice settings carry over. Check the data retention requirement and whether your code edits earlier turns. Also check fast mode, batch output above 128,000 tokens, MCP server names and structured outputs, which can end without matching your schema."
  - q: "Why does my Sonnet 5.5 request fail on Opus 5.6?"
    a: "One cause is the between_tools thinking type, which returns a 400 error on Opus 5.6. Missing 30 day data retention is another. For between_tools, remove it or set the type to adaptive, use a lower effort level for less thinking, and raise max_tokens."
  - q: "Does Opus 5.6 need data retention?"
    a: "Yes. It needs 30 day data retention unless your organization is eligible to use it with zero data retention. Without that, the Claude API returns a 400 error."
---

To migrate to Claude Opus 5.6, change more than the model ID: Anthropic's migration guide warns that a new ID alone can return a 400 error. From Opus 5.5, prices and thinking settings carry over; check data retention and edited earlier turns first. From Sonnet 5.5, also drop the `between_tools` thinking type. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-migration-guide&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Sources: Anthropic's [migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) and [model page](https://platform.claude.com/docs/en/models/opus-5-6/overview), read 22 Dec 2026. For the model itself, see our [Claude Opus 5.6 overview](/blog/claude-opus-5-6/).

| Fact | Value | Source, read 22 Dec 2026 |
| --- | --- | --- |
| Model ID | `claude-opus-5-6`; Bedrock `global.anthropic.claude-opus-5-6` | Migration guide |
| Alias | None; "a fixed model ID with no date suffix" | Migration guide |
| Price, 22 Dec 2026 | $4 input, $20 output per 1M tokens, same as Opus 5.5 | Model page; migration guide |
| Data retention | 30 days, unless eligible for zero data retention | Migration guide |
| Default effort | `medium` | Model page |
| Batch `max_tokens` cap | 128,000 | Migration guide |
| Rate limits | Shared with Opus 5.5 on the Claude API | Migration guide |

## What breaks when you move from Opus 5.5?

The guide asks you to check two things first. The guide says Opus 5.6 "has the same prices as Claude Opus 5.5, and your settings for thinking and tool choice carry over."

**Data retention.** Opus 5.6 needs 30 day data retention unless your organization is eligible to use it with zero data retention (ZDR). On the Claude API, a request that misses this returns a 400 error. Standard retention: nothing changes. Enterprise Frontier Safeguards ZDR: supported. Legacy ZDR: check eligibility, and if it does not cover Opus 5.6, enable 30 day retention for a separate workspace and call the model from there.

**Edited earlier turns.** When you send a thinking block back, the API checks that the system prompt, tools and earlier messages have not changed. If they have, you get a "bound to a different conversation" 400 error. On Opus 5.5 the same request might return no error. The guide's stopgap is to send the `thinking-binding-controls-2026-08-01` beta header and drop the failing blocks:

```json
{
  "thinking": {
    "type": "adaptive",
    "block_binding": { "prefix_mismatch_behavior": "drop_block" }
  }
}
```

Dropping blocks can raise output tokens, so the real fix is append only history.

Six smaller breaks apply to Opus 5.5 code:

* **Fast mode:** `speed: "fast"` returns an error where fast mode is not available. The guide lists Opus 5.6 fast mode on Claude Models on Google Cloud (Anthropic managed and Google managed).
* **Batch output:** `max_tokens` above 128,000 returns an error, even with the `output-300k-2026-03-24` beta header.
* **MCP server names:** names such as `localhost:8080` are rejected. Short names of ASCII letters, digits, hyphens and underscores are fine.
* **Computer use on Amazon Bedrock:** `computer_20251124` returns a 400 error; declare `computer_toolset_20260801`.
* **Structured outputs:** with structured outputs or strict tool use, the response can end without matching your schema. Check the stop reason first and handle `schema_enforcement_failed`. Our page on [Claude structured outputs on 5.6](/blog/claude-structured-outputs-5-6/) has the Python to add.
* **Nonstandard schema keywords:** most keywords outside JSON Schema return a 400 error. Replace `nullable` with an `anyOf` that includes `{"type": "null"}`.

The guide's fast mode fix, before on Opus 5.5:

```json
{ "model": "claude-opus-5-5", "max_tokens": 4096, "speed": "fast",
  "messages": [{ "role": "user", "content": "..." }] }
```

After, on Opus 5.6 at standard speed:

```json
{ "model": "claude-opus-5-6", "max_tokens": 4096,
  "messages": [{ "role": "user", "content": "..." }] }
```

<figure class="mg" data-scene="errors"><img src="/blog/assets/media/claude-opus-5-6-migration-guide/errors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A list of four request lines appears on a white card: data retention, edited earlier turns, speed fast, batch max_tokens over 128,000. A stamp lands beside each line, reading 400 on the first two and error on the last two, then each stamp turns into a green tick as a fix line slides in under it: 30 day retention or eligible ZDR, keep history append only, standard speed, 128,000 or fewer. Tapping the card plays it again."><figcaption>Checks for code moving from Opus 5.5. Anthropic migration guide, read 22 Dec 2026.</figcaption></figure>

## What breaks when you move from Sonnet 5.5?

Everything above except fast mode, plus the `between_tools` thinking type, which returns a 400 error. The guide says to set the type to adaptive or omit `thinking`, use a lower effort level for less thinking, and raise `max_tokens`. Before, on Sonnet 5.5:

```json
{
  "model": "claude-sonnet-5-5",
  "max_tokens": 4096,
  "thinking": { "type": "between_tools" },
  "messages": [{ "role": "user", "content": "..." }]
}
```

After, on Opus 5.6:

```json
{
  "model": "claude-opus-5-6",
  "max_tokens": 16000,
  "output_config": { "effort": "low" },
  "messages": [{ "role": "user", "content": "..." }]
}
```

Five more Sonnet 5.5 items:

* **Default effort:** it "drops from `high` to `medium`". To keep your old level, set `output_config.effort` to `high`.
* **Advisors and fallbacks:** replace any Sonnet model that you name as an advisor or a fallback.
* **Refusal categories:** if your code branches on them, add `cryptanalysis` and review the rest.
* **Thinking blocks:** any response can start with `thinking` blocks, so read blocks by `type`, not position, and send thinking blocks back unchanged.
* **Progress summaries:** your interface might stop showing progress updates, with no error. Set `thinking.display` to `"summarized"`, or to `"updates"` (beta, needs the `thinking-display-updates-2026-08-18` header).

Opus 5.6 also costs more per token than Sonnet 5.5. Our [Opus 5.6 pricing page](/blog/claude-opus-5-6-pricing/) has the numbers.

<figure class="mg" data-scene="swap"><img src="/blog/assets/media/claude-opus-5-6-migration-guide/swap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A JSON request card reads model claude-sonnet-5-5, max_tokens 4096, thinking between_tools. The thinking line slides out, a new line that reads output_config effort low slides in, max_tokens counts up to 16000, and the model line changes to claude-opus-5-6. A tag under the card reads between_tools returns a 400 error. Tapping the card plays it again."><figcaption>The Sonnet 5.5 to Opus 5.6 request change shown in Anthropic's migration guide, read 22 Dec 2026.</figcaption></figure>

## Which request settings return a 400 on Opus 5.6?

The guide lists rules that apply whichever model you start from:

* Omit `thinking` or set its type to `"adaptive"`.
* Use `tool_choice` type `auto` or `none`.
* Omit `temperature`, `top_p` and `top_k`.
* Do not end `messages` with a prefilled assistant turn.
* For computer use, declare `computer_toolset_20260801`.
* In a `fallbacks` list, name only permitted models: `claude-opus-5-5`, `claude-opus-5` or `claude-opus-4-8`.

Update to the latest SDK for the model constant. If that is a new major version, the guide says to move to API version 2026-10-21, which our [API version 2026-10-21 page](/blog/claude-api-version-2026-10-21/) covers.

<figure class="mg" data-scene="rules"><img src="/blog/assets/media/claude-opus-5-6-migration-guide/rules.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A panel of five switches lights up one by one. Thinking clicks to adaptive, tool_choice clicks to auto or none, temperature, top_p and top_k click to omit, prefill clicks to off, and computer use clicks to computer_toolset_20260801. A line under the panel reads otherwise a 400 error. Tapping the panel plays it again."><figcaption>Request rules that apply whichever model you start from, per Anthropic's Claude Opus 5.6 migration guide, read 22 Dec 2026.</figcaption></figure>

## What should you tune once it runs?

Effort, `max_tokens`, your tool loop and your prompts.

* **Effort:** start at `medium` and compare quality, cost and latency. See our [Opus 5.6 effort levels guide](/blog/claude-opus-5-6-effort-levels/).
* **`max_tokens`:** thinking counts toward it. At `xhigh` or `max`, start at 128,000 for agentic coding or 64,000 for other work, and stream.
* **Tool loop:** Opus 5.6 calls server and client tools together more often than Opus 5.5. Reply with only `tool_result` blocks.
* **Responses:** read blocks by `type`, because thinking blocks can come first.
* **Refusals:** the guide says Opus 5.6 can decline more requests than Opus 5.5 in LLM development and in cryptography and math research. Our [Opus 5.6 safeguards page](/blog/claude-opus-5-6-safeguards/) has Anthropic's wording.
* **Traffic:** it has its own ramp limit, so move heavy traffic gradually.

Once it runs, our guide to [prompting Claude Opus 5.6](/blog/prompting-claude-opus-5-6/) lists the prompt fixes Anthropic pairs with each behavior you might see.


## Testing a switch without breaking live work

The guide's last checklist item is to test in a development environment before you switch production traffic. [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-migration-guide&cta=end) runs engines such as Claude Code, Codex and Gemini CLI on your own computer, with subscriptions you already pay for, and each agent can take a different job, so one agent can work through a checklist like this while others carry on.

## Sources

* Anthropic, [Claude Opus 5.6 migration guide](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide), read 22 Dec 2026
* Anthropic, [Claude Opus 5.6 model page](https://platform.claude.com/docs/en/models/opus-5-6/overview), read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-migration-guide/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-migration-guide/motion.js"></script>
