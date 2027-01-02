---
title: "Prompt Chaining: Draft, Review, Refine in Three Prompts"
seoTitle: "Prompt Chaining: Draft, Review, Refine in 3 Prompts"
description: "Prompt chaining splits one job into separate prompts so you can fix the middle. Three prompts to copy, a worked example, and when one prompt is enough."
date: 2027-01-02
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "prompt chaining"
secondaryKeywords: ["prompt chaining examples", "what is prompt chaining", "prompt chain"]
tags: ["Guides", "Content", "Workflow"]
faq:
  - q: "What is prompt chaining?"
    a: "You split one job into steps and send each step as its own prompt. The result of one step goes into the next, and you can read and correct it in between."
  - q: "What is an example of prompt chaining?"
    a: "Draft, review, refine. One prompt writes a draft from your notes, a second lists what is wrong with it, and a third fixes the problems you agree with."
  - q: "Is prompt chaining still needed with newer models?"
    a: "For some jobs, yes. Anthropic's guide, read 27 Dec 2026, says Claude, with adaptive thinking and subagents, handles most multistep reasoning internally. It still calls a chain, there a series of API calls, useful when you need to look at the results in between or enforce a set structure."
  - q: "What is the difference between prompt chaining and chain of thought?"
    a: "Chain of thought asks the model to reason through a problem before it answers. Prompt chaining uses separate prompts, so you see each result and can change it before the next step."
  - q: "Should each step be a new chat?"
    a: "Not each one. We advise a new chat for the review, with your notes and the draft pasted in, so it doesn't start from the chat that wrote the draft. The fixes can stay in the review chat."
---

Prompt chaining means splitting one job into separate prompts, so you can read and fix the middle before the next step uses it. It's for analysts, marketers and managers whose one long prompt gives a middling result. Claude can handle most multistep reasoning itself, says Anthropic, so chain when you want that check. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=prompt-chaining&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## How do you write a prompt chain?

As separate prompts, and you read the result after each one. Draft, review, refine is the most common chain, says Anthropic's [prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices) for Claude, read 27 Dec 2026. We wrote these three for chats. Change the words in square brackets, except [MISSING], and check your company's rules before you paste anything private.

**1. Draft.**

```text
Write [a short note] for [who reads it] from the notes below.
Use only the notes. If a fact is missing, write [MISSING].
<notes>[paste your notes]</notes>
```

Read it against your notes. Correct wrong facts now.

**2. Review, in a new chat.**

```text
Check the draft against my notes and these criteria:
1. [The first line says what the reader must decide.]
2. [Every claim is in the notes.]
3. [It has under 60 words.]
Number each problem, quote the words and name the criterion.
List problems only. Don't rewrite. If you find none, say so.
<notes>[paste your notes]</notes>
<draft>[paste the draft]</draft>
```

Cross out the problems you don't agree with.

**3. Refine, in the review chat.**

```text
Fix only these problems: [numbers]. Leave everything else as it is.
Show the new text, then list each change, old and new.
Text only: don't send, save or publish anything.
```

The tags in angle brackets keep notes, draft and instructions apart. Anthropic's guide recommends them for Claude.

<figure class="mg" data-scene="plaster"><img src="/blog/assets/media/prompt-chaining/plaster.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent builds a white plaster dog with three ears and a tail on its forehead, labelled draft. A second agent plants three yellow flags on it and touches nothing, labelled problems only. The owner pulls out the flag at the nose, labelled fix only these. The first agent moves the tail and takes off the third ear, and the dog wags its tail. Tapping the scene plays it again."><figcaption>The review marks problems only. You pick which ones get fixed.</figcaption></figure>

## What does a prompt chaining example look like?

Like this one, made with Claude Opus 5.6 on 27 Dec 2026 from notes we invented. All three steps ran in one session here. For your own text, use a new chat for the review.

**Notes:** Delivery trial, new firm, four weeks: 212 parcels, 9 late. Old firm: 14 late of 230. New firm costs 0.40 euros more per parcel. Two customers complained about the driver. Contract: sign by 20 January.

**Draft:**

> The four week trial of the new delivery firm went well. Of 212 parcels, 9 arrived late, against 14 of 230 with the old firm. Two customers complained about the driver. The new firm costs 0.40 euros more per parcel. If we go ahead, the contract must be signed by 20 January.

**Review:**

| Words | Problem | Criterion |
| --- | --- | --- |
| The first line | It gives a verdict. The decision comes last. | 1 |
| "went well" | The notes don't say so. | 2 |
| "against 14 of 230" | It reads like the same four weeks. The notes give no period. | 2 |

**Refined:**

> Please decide by 20 January whether to sign with the new delivery firm. In its four week trial, 9 of 212 parcels arrived late. With the old firm it was 14 of 230 [MISSING: over what period]. Two customers complained about the driver. The new firm costs 0.40 euros more per parcel.

The draft reads well, and that is the trap. You'd want to know about the third problem before a manager compares the two firms. The review also missed one: whose driver? The notes don't say, and in the final text it sounds like the old firm's.

## Do you still need prompt chaining?

Yes, when you want to read, check or approve the middle, or when an order must hold. If not, start with one clear prompt. What the makers say, read 27 Dec 2026:

* **Claude.** Anthropic's guide says Claude, with adaptive thinking and subagents, handles most multistep reasoning internally. It still calls a chain useful when you need to inspect the results in between or enforce a set structure. There, each step is an API call. We apply it to chats.
* **ChatGPT.** An [OpenAI Academy page](https://academy.openai.com/public/clubs/work-users-ynjqu/resources/prompting) about GPT-5 says you can put related instructions into one request. Its tips still suggest splitting a request with lots of parts. OpenAI's [guide for ChatGPT Enterprise users](https://developers.openai.com/cookbook/examples/chatgpt/chatgpt_prompt_guide/chatgpt_prompt_guide) warns that more tasks in one prompt mean thinner answers.
* **Gemini.** Google's [Gemini API guide](https://ai.google.dev/gemini-api/docs/prompting-strategies) says to make each step a prompt when a complex task has several steps in sequence.

Our rule of thumb. Short email: one prompt. A report somebody will act on: read the middle.

<figure class="mg" data-scene="station"><img src="/blog/assets/media/prompt-chaining/station.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A tiny train with an envelope goes through a tunnel and straight out again, labelled short email: one prompt. Then a long train with a half built cake stops at a sunny station in the middle of the hill, labelled read the middle. The owner takes a shoe out of the cake, straightens the layer and waves the train on. Tapping the scene plays it again."><figcaption>A stop in the middle is for the jobs you want to check.</figcaption></figure>

## Which jobs are worth a chain?

The ones where a wrong middle spoils the end:

| Job | First prompt | You check | Next prompt |
| --- | --- | --- | --- |
| Report | List the facts in these notes | Numbers and names | Write the report from the list |
| Customer comments | Sort them into groups | Does each group make sense? | Sum up each group, with quotes |
| Campaign | Suggest three angles | Pick one | Draft for that angle |

If you're not sure yet what you want, don't start with a draft. Let the AI ask you first: that is [reverse prompting](/blog/reverse-prompting/).

## What can go wrong in a chain?

An error in step 1 can travel to step 3, because each step builds on the one before. So check here first: the first result, line by line, against your notes.

<figure class="mg" data-scene="button"><img src="/blog/assets/media/prompt-chaining/button.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent closes the first button of a giant blue coat one hole too high, labelled step 1, and climbs up, closing every button after it. At the collar one button is left over, labelled step 3. The coat springs open, the owner moves the first button to the right hole, labelled check here first, and now the collar closes straight. Tapping the scene plays it again."><figcaption>Wrong at the first button, noticed at the last.</figcaption></figure>

* **The review can miss it too.** That's why we advise a new chat. Anthropic's [Claude Code guide](https://code.claude.com/docs/en/best-practices) says a fresh reviewer helps because it hasn't seen your reasoning. That guide is about code.
* **The review can find too much.** The same guide says a reviewer that is asked for problems will always find something. Cross out what doesn't matter.
* **A new chat needs your notes.** Paste them again. See [context rot](/blog/context-rot/) for what gets lost between chats.
* **Step 3 can change too much.** Compare its list of changes with the text.

A chain doesn't check the world outside your notes. Names, numbers and claims are still yours to check. If you build on the API, see [prompting Claude Opus 5.6](/blog/prompting-claude-opus-5-6/).

[Munder Difflin](https://harnessmd.com/download?src=prompt-chaining&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

The pages of Anthropic, OpenAI and Google linked above, all read 27 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/prompt-chaining/motion.css"><script defer src="/blog/assets/media/prompt-chaining/motion.js"></script>
