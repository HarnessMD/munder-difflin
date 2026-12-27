---
title: "Claude structured outputs on 5.6: JSON can miss your schema, and what to change"
seoTitle: "Claude Structured Outputs on 5.6: Handle schema_enforcement_failed"
description: "Claude structured outputs on Opus 5.6 and Sonnet 5.6 can miss your JSON schema and still return HTTP 200. How to detect it, and the Python handling to add."
date: 2026-12-24
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude structured outputs"
secondaryKeywords: ["schema_enforcement_failed", "claude json schema", "claude opus 5.6 json", "claude sonnet 5.6 structured outputs"]
tags: ["Guides", "Claude API", "Python"]
faq:
  - q: "What does schema_enforcement_failed mean?"
    a: "It is a stop reason on Claude models later than 5.5. Anthropic's docs, read 24 Dec 2026, say that in rare cases a response might not match your schema, and this value can tell you when. The HTTP status is still 200 on the Claude API."
  - q: "Am I billed when Claude misses my schema?"
    a: "Yes. Anthropic's troubleshooting page, read 24 Dec 2026, says you're billed for the response, even though the content can be empty or the JSON cut short."
  - q: "Does this affect Claude Opus 5.5 or Sonnet 5.5?"
    a: "No. Anthropic says models with a version number of 5.5 or lower don't return schema_enforcement_failed. They can still return max_tokens or refusal, so check the stop reason there too."
  - q: "Does the Anthropic SDK retry schema_enforcement_failed for me?"
    a: "No. Anthropic says the SDK doesn't retry the request, so your own code has to send it again and stop after a limited number of tries."
  - q: "Should I raise max_tokens when the schema fails?"
    a: "Raise it when the stop reason is max_tokens. For schema_enforcement_failed, Anthropic's steps are to send the request again, then check that the prompt and the schema ask for the same keys and values."
---

Engineers who parse Claude structured outputs should check the stop reason before the JSON. On Opus 5.6 and Sonnet 5.6, a reply can, in rare cases, miss your schema. It still returns HTTP 200, with `stop_reason: "schema_enforcement_failed"`, and you pay for it. Discard it, retry a few times, then fail loudly. Checked 24 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-structured-outputs-5-6&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What changed in Claude structured outputs on 5.6?

There is a new stop reason that older models never return. This table compares Anthropic's page for [Claude 5.5 and earlier](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/earlier-models) with its [schema rules](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules) and its migration guides for [Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) and [Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide), all read 24 Dec 2026.

| | Claude 5.5 and earlier | Opus 5.6 and Sonnet 5.6 |
| --- | --- | --- |
| Schema miss | Never returns the new stop reason | Can return `schema_enforcement_failed` |
| Enum values | Capitals can differ from your schema | Match exactly |
| `nullable` and most nonstandard keywords | Accepted | 400 error |
| Strict tools per request | 20 | 256 |
| Streaming | Smaller pieces | Larger pieces, up to 30 seconds between events |

The page for older models covers every version number of 5.5 or lower, Haiku 5.5 included. Update your SDK to the latest version before you move. The rest of the move is in our [Opus 5.6 migration guide](/blog/claude-opus-5-6-migration-guide/).

## What does a failed reply look like?

It looks like a success. Anthropic's [troubleshooting page](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting), read 24 Dec 2026, describes it:

* **Status and details:** HTTP 200, and `stop_details` is null.
* **Content:** it can be empty, and the JSON can be cut short or absent.
* **Python SDK:** no automatic retry. `messages.parse()` raises `pydantic.ValidationError` on cut JSON without naming the stop reason. With no text block, `parsed_output` is `None`.
* **Amazon Bedrock:** a 400 error instead, or a stream that ends with an error.
* **Batches:** the result type is still `succeeded`.
* **OpenAI SDK compatibility:** `finish_reason` is `length`, the same as at the token limit.

Outside Bedrock, an alert on HTTP errors won't see it. Count stop reasons, and unless a JSON reply ends with `end_turn`, do not parse it.

<figure class="mg" data-scene="gate"><img src="/blog/assets/media/claude-structured-outputs-5-6/gate.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Three envelopes ride a conveyor belt, each stamped 200. At a gate each one turns to show its stop reason. The end_turn envelope goes on into a box labelled parse, which lights up green. The schema_enforcement_failed and max_tokens envelopes drop into a grey tray labelled do not parse. Tapping the scene plays it again."><figcaption>Every envelope says 200. Only the stop reason says which one to parse. Based on Anthropic's docs, read 24 Dec 2026.</figcaption></figure>

## What should your code do?

Discard the reply, send the same request again a limited number of times, then log it or give it to a person. This is a pattern to adapt, using the parameters in Anthropic's docs:

```python
import anthropic
from pydantic import BaseModel, ConfigDict, ValidationError

class Lead(BaseModel):
    model_config = ConfigDict(extra="forbid")
    name: str
    plan: str | None  # required, but null is allowed

class NoUsableOutput(RuntimeError):
    pass

client = anthropic.Anthropic()

def extract_lead(email: str, tries: int = 3) -> Lead:
    max_tokens = 4096
    reason = "no attempt made"
    for _ in range(tries):
        response = client.messages.create(
            model="claude-opus-5-6",
            max_tokens=max_tokens,
            messages=[{"role": "user", "content":
                "Extract the lead. Use null if no plan is named.\n\n" + email}],
            output_config={"format": {
                "type": "json_schema", "schema": Lead.model_json_schema()}},
        )
        reason = response.stop_reason
        if reason == "end_turn":
            texts = [b.text for b in response.content if b.type == "text"]
            try:
                return Lead.model_validate_json(texts[-1])
            except (IndexError, ValidationError):
                reason = "end_turn, but the JSON failed validation"
        elif reason == "max_tokens":
            max_tokens *= 2
        elif reason != "schema_enforcement_failed":
            break  # a refusal, for example: the same request won't help
    raise NoUsableOutput(reason)
```

Four choices matter here:

* **The failed reply never enters the history.** Each try sends the original request.
* **It reads the last text block.** An earlier one can hold unfinished JSON.
* **More tokens only for `max_tokens`.** Anthropic says to leave room for about twice the output you expect, thinking included.
* **It raises at the end.** Catch `NoUsableOutput`, log the request and send it to a person.

Keep your usual retries for 429 and 529 errors: the API can return them while it compiles a JSON schema. If `schema_enforcement_failed` keeps coming back, check that the prompt and the schema ask for the same keys and values. Anthropic's steps for this stop reason don't include switching model.

<figure class="mg" data-scene="retry"><img src="/blog/assets/media/claude-structured-outputs-5-6/retry.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An office worker sends the same paper plane to Claude three times, labelled try 1, try 2 and try 3. Each comes back blank and drops into a basket labelled discard. After the third, the worker rings a desk bell and the request lands in a colleague's tray labelled log it, ask a person. Tapping the scene plays it again."><figcaption>Try 1, try 2, try 3, then log it, ask a person. The limit of three is our choice; Anthropic says only to limit retries.</figcaption></figure>

## What about strict tools and streaming?

The same rule applies: run a tool call only when the stop reason is `tool_use`. Anthropic's [strict tool use page](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use) and its troubleshooting page, both read 24 Dec 2026, add three details:

* A call that doesn't match is left out, along with the calls after it. You can get fewer calls than you expect, with no error.
* On a stream, the stop reason arrives in `message_delta`. Wait for `message_stop` before you run anything.
* A tool block with no `content_block_stop` event is unfinished. Don't run it or send it back.

Set idle timeouts above 30 seconds, or a slow stream will look dead.

## Can valid JSON still be wrong?

Yes, because a schema checks the shape, not the truth. If a field is required and your input lacks it, Claude might make up a value, Anthropic's troubleshooting page warns. Say the email reads "Sam wants a demo." With null not allowed, `plan` could come back as a made up "Free". Keep the field required and allow null, as the sample does. Asking for null in the prompt isn't enough, says the Sonnet 5.6 migration guide: the schema must allow it. If all you need is one label or a score, a model that returns just that may be simpler, though it can be wrong too: see [what Jev is](/blog/what-is-jev/).

<figure class="mg" data-scene="gap"><img src="/blog/assets/media/claude-structured-outputs-5-6/gap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An email card reads Sam wants a demo. Below it Claude fills in two forms with a field named plan. In the form headed null not allowed, the field fills with Free and a yellow tag pops up that reads made up. In the form headed null allowed, the field fills with null and a green tick appears. Tapping the scene plays it again."><figcaption>An illustration, not model output: null allowed gives Claude an honest answer. Based on Anthropic's docs, read 24 Dec 2026.</figcaption></figure>

## How do you trigger the failure on purpose?

Send a schema that nothing can satisfy. Anthropic's troubleshooting page gives one: an object with `additionalProperties: false` whose required `next` property is `{"$ref": "#"}`. Use `max_tokens` of at least 1,024. You're billed, and it covers only the empty case, not cut JSON or strict tools.

## If a team of agents reads the JSON

One bad reply can feed the next agent. [Munder Difflin](https://harnessmd.com/download?src=claude-structured-outputs-5-6&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. For the wider habit, read [building reliable AI agents](/blog/building-reliable-ai-agents/) or our [guides](/blog/topics/guides/).

## Sources

* Anthropic, [Troubleshooting structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/troubleshooting), read 24 Dec 2026
* Anthropic, [Structured outputs on Claude 5.5 and earlier](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/earlier-models), read 24 Dec 2026
* Anthropic, [Structured outputs schema rules](https://platform.claude.com/docs/en/build-with-claude/structured-outputs/schema-rules), read 24 Dec 2026
* Anthropic, migration guides for [Opus 5.6](https://platform.claude.com/docs/en/models/opus-5-6/migration-guide) and [Sonnet 5.6](https://platform.claude.com/docs/en/models/sonnet-5-6/migration-guide), read 24 Dec 2026
* Anthropic, [Strict tool use](https://platform.claude.com/docs/en/agents-and-tools/tool-use/strict-tool-use), read 24 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-structured-outputs-5-6/motion.css"><script defer src="/blog/assets/media/claude-structured-outputs-5-6/motion.js"></script>
