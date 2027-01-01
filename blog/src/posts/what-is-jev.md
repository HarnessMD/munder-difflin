---
title: "What Is Jev? TypeSafe AI's Model That Picks and Scores Instead of Writing"
seoTitle: "What Is Jev? TypeSafe AI's Model: API, Price, Limits"
description: "What is Jev? TypeSafe AI's model returns a choice, a score or a probability, not text. The API call, the price since 1 Jan 2027, and the limits."
date: 2026-12-28
updated: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "what is jev"
secondaryKeywords: ["jev ai", "typesafe ai", "jev api", "jev pricing", "system one model", "jev vs structured outputs"]
tags: ["Concepts", "AI Agents", "Models"]
faq:
  - q: "Is Jev an LLM?"
    a: "TypeSafe calls it a System One model. Its docs, read 27 Dec 2026, say it understands natural language like an LLM, but returns typed decisions and probabilities instead of generated text."
  - q: "Is Jev free?"
    a: "Output tokens are free, input tokens are not. TypeSafe's pricing page, read 1 Jan 2027, lists $0.042 per million input tokens. Jev 1.16 was half price until the end of 2026."
  - q: "Can I use Jev as the model in Claude Code or Cursor?"
    a: "No. TypeSafe's docs say Jev is not a drop in replacement for the LLM behind tools such as Claude Code and Cursor. TypeSafe has a skill that helps your coding agent write code that calls Jev."
  - q: "Does TypeSafe train Jev on my data?"
    a: "TypeSafe's docs, read 27 Dec 2026, say Jev is not trained on customer requests or responses. Zero data retention is offered to enterprise customers."
  - q: "Is Jev the same as OpenAI's Decisions API?"
    a: "No, but they do a similar job. Jev comes from TypeSafe AI and adds a Box answer for images, off by default. The Decisions API comes from OpenAI and runs gpt-6-luna. Both return choices, scores and probabilities."
---

For engineers who build agents or sorting steps: Jev is TypeSafe AI's model for decisions. You send data and typed questions, and it returns a choice, a score, a probability or a box on an image, not text. It fits routing, scoring and checks. Keep a normal model for writing. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-jev&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Jev, and who makes it?

Jev is the flagship model of TypeSafe AI, reached through a hosted API. TypeSafe calls it the first [System One model](https://docs.typesafe.ai/concepts/system-one). Its docs say to ask for judgments a knowledgeable person could make in a few seconds, given the right context.

It is not a chatbot, and it is [not a drop in replacement](https://docs.typesafe.ai/introduction/coding-agents) for the model behind a coding agent. You call it from your own code.

## What does Jev return?

It returns one typed answer per question, limited to the options you gave it. From TypeSafe's [question types](https://docs.typesafe.ai/primitives), read 27 Dec 2026:

| Type | Example question | What comes back |
| --- | --- | --- |
| [Choice](https://docs.typesafe.ai/primitives/choice) | Which team gets this ticket? | One of your options (up to 255), a probability for each, `confidence` |
| [Score](https://docs.typesafe.ai/primitives/score) | How severe is this bug? | A position on your levels (up to 10), a probability for each, `confidence` |
| [Noul](https://docs.typesafe.ai/primitives/noul) | Does this message ask for a refund? | The probability, 0 to 1, that the answer is yes |
| [Box](https://docs.typesafe.ai/primitives/box) | Where is the damage on this car? | The four edges of a box, `confidence`. Off by default, not yet ready for production |

Noul is not a typo. It is TypeSafe's word for a yes or no question. You can mix types in one request, and each gets its own answer.

<figure class="mg" data-scene="mime"><img src="/blog/assets/media/what-is-jev/mime.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent dressed as a mime answers four questions without speaking. It lights up one of three pigeonholes, labelled choice. It slides a bead along a ruler, labelled score. It tips a pointer with a white glove from no almost to yes on a dial, labelled noul. It holds an empty frame over a dent in a photo of a car, labelled box. The four props end up in a row on a shelf and the mime bows. Tapping the scene plays it again."><figcaption>Four question types, four typed answers: choice, score, noul and box.</figcaption></figure>

## How do you call the Jev API?

You send one POST request with a `state` (your data), a `model` and your questions. This one is trimmed from TypeSafe's [quick start](https://docs.typesafe.ai/introduction/quickstart), with the model version pinned:

```bash
curl https://api.typesafe.ai/v1/systemone \
  -H "Authorization: Bearer $TYPESAFE_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "jev-1.16.0",
    "state": "Our API integration started returning 500 errors.",
    "questions": {
      "department": {
        "type": "choice",
        "instructions": "Which team should handle this",
        "criteria": {
          "billing": "Payment or subscription issues",
          "technical": "Bugs or integration problems"
        }
      },
      "frustration": {
        "type": "score",
        "instructions": "How frustrated the customer appears",
        "criteria": ["Calm", "Frustrated but civil", "Very angry"]
      }
    }
  }'
```

For the full ticket, the docs show a reply from `jev-1.14.0`. The team is `technical`, with a probability of 1.0. The frustration score is 0.59, but it is split: 0.41 on calm, 0.59 on frustrated. So its `confidence` is only 0.38. Your code can act on the first. For the second, ask a person.

<figure class="mg" data-scene="vane"><img src="/blog/assets/media/what-is-jev/vane.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two weather vanes stand on two desks. The left one turns to a sign that reads technical, with the number 1.0 under it, and stays still, and a worker walks off with the ticket, labelled act. The right one keeps swinging between calm, 0.41, and frustrated, 0.59. A mime agent rings a bell and a person takes that ticket, labelled ask a person. Tapping the scene plays it again."><figcaption>A steady answer, and a split one. The numbers are from the example in TypeSafe's quick start.</figcaption></figure>

## What does Jev cost in 2027?

Jev costs $0.042 per million input tokens and output is free, says TypeSafe's [pricing page](https://typesafe.ai/pricing), read 1 Jan 2027. Three details to know:

* **The half price offer is over.** It covered only `jev-1.16.0` and ended on 31 Dec 2026 (UTC), by TypeSafe's [models page](https://docs.typesafe.ai/models). As of 1 Jan 2027, Jev 1.16 costs $0.042 per million input tokens.
* **`jev-latest` is not the newest model.** On 1 Jan 2027 that alias, the default in TypeSafe's SDKs, [pointed to](https://docs.typesafe.ai/models) `jev-1.14.0`. Write `jev-1.16.0` in your request to get the newer one.
* **US only processing costs 1.1 times the rate.** Its address is `api.us.typesafe.ai`. The default address does not guarantee a region, and TypeSafe plans to add the EU and APAC to it in mid January 2027.

For production, pin `jev-1.16.0`. TypeSafe guarantees it through at least 16 Dec 2028. Its [changelog](https://docs.typesafe.ai/changelog) says 1.13 and 1.14 remain available and are not being deprecated with the 1.16 release. Its [launch post](https://typesafe.ai/blog/jev-1-16) of 16 Dec 2026 expects to give deprecation notices for both in the next month, barring serious surprises.

TypeSafe's home page claims 193.6x faster and 444.6x cheaper than LLMs, on workflows for System One tasks. Those come from the maker's own [workflow tests](https://typesafe.ai/blog/introducing-system-one-models-and-jev), and it expects them to be on the higher end of real world gains.

## What are Jev's limits?

It can be too literal, weak with numbers and swayed by hostile text, by TypeSafe's own [list of weak spots](https://docs.typesafe.ai/model-jaggedness), read 27 Dec 2026:

* **Size.** 64k tokens per request, and 32k for your data plus any one question. An opt in header raises both to 262k, but Jev gets slower and may get less accurate as requests grow.
* **Inputs.** Text and JSON. [Images](https://docs.typesafe.ai/images) (PNG and JPEG) and Box questions are off by default: send the header `TypeSafe-Danger-Zone-Images: true`, or you get a 400 error. TypeSafe does not call them ready for production yet. Jev does not natively take audio or video.
* **Counting and comparing dates.** Unreliable, so do both in code. The [changelog](https://docs.typesafe.ai/changelog) says 1.16 handles numbers and date checks more reliably.
* **Option order.** In some cases it leans toward the first option. Reorder yours and compare.
* **No good option.** A Choice picks one anyway. Add a Noul that asks if any option fits.
* **Hostile text.** An injected instruction can move the answer. TypeSafe says 1.16 resists this better, but don't make it your only guard.

## Jev or a normal model with structured outputs?

Use Jev when you can list the possible answers in advance, and a normal model when the answer must be written or reasoned out. Our view:

| Your step | Start with |
| --- | --- |
| Route, score or flag at high volume | Jev, or OpenAI's [Decisions API](/blog/openai-decisions-api/) |
| Extract free text, such as names or addresses | A normal model with structured outputs |
| Explain a decision, or reason in several steps | A normal model |

<figure class="mg" data-scene="typewriter"><img src="/blog/assets/media/what-is-jev/typewriter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A mime agent sits behind a rack of rubber stamps, with the name plate Jev. Next to it a colleague sits at a typewriter, with the name plate a model that writes. A paper plane that reads which team? gets one quick stamp. A second one that reads why? makes the mime shrug and push it across, and the typewriter rolls out a long page. Both sheets hang side by side on a line. Tapping the scene plays it again."><figcaption>"Which team?" has a fixed list of answers. "Why?" needs a model that writes.</figcaption></figure>

OpenAI's [guide](https://developers.openai.com/api/docs/guides/decisions), read 27 Dec 2026, lists $0.10 per million uncached input tokens and no output charge. Cache hits cost less, cache writes are charged, and regional and long context premiums apply. On OpenAI already? Test both.

Structured outputs make a model that writes follow your JSON schema. On Claude, a reply can in rare cases [still miss it](/blog/claude-structured-outputs-5-6/). On models later than 5.5, a stop reason can tell you when. Either way, a clean format is not a correct answer. TypeSafe says calibration does not guarantee that an individual answer is correct.

## How do you find out if it fits?

Run it on past cases where you already know the right answer.

1. Ask one narrow question per judgment.
2. For a Noul, TypeSafe suggests starting at 0.7 for yes and 0.3 for no. Send the middle to a person.
3. Adjust by what a wrong answer costs you.
4. Test again before you change versions.

## For the work that needs writing

[Munder Difflin](https://harnessmd.com/download?src=what-is-jev&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Jev is not one of those engines. More terms in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026:

* TypeSafe AI: [Models](https://docs.typesafe.ai/models), [Pricing](https://typesafe.ai/pricing), [Model jaggedness](https://docs.typesafe.ai/model-jaggedness), [Jev 1.16](https://typesafe.ai/blog/jev-1-16)
* OpenAI: [Decisions guide](https://developers.openai.com/api/docs/guides/decisions)
* Anthropic: [Structured outputs](https://platform.claude.com/docs/en/build-with-claude/structured-outputs)

<link rel="stylesheet" href="/blog/assets/media/what-is-jev/motion.css"><script defer src="/blog/assets/media/what-is-jev/motion.js"></script>
