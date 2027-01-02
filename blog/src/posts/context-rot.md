---
title: "Context Rot: Why Long AI Chats Get Worse and the Handoff Fix"
seoTitle: "Context Rot: Why Long AI Chats Get Worse and the Handoff Fix"
description: "Context rot is why a long AI chat starts forgetting your rules. Copy the handoff prompt, carry a short note into a fresh chat, and know when it does not help."
date: 2026-12-18
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "context rot"
secondaryKeywords: ["what is context rot", "context rot llm", "chatgpt conversation too long", "ai chat forgets instructions", "context rot fix", "handoff prompt new chat"]
tags: ["Guides", "Context Engineering", "AI Agents"]
faq:
  - q: "What is context rot?"
    a: "Context rot is the drop in an AI model's answers as the text in its context window grows. Anthropic describes it as the model's ability to accurately recall information from that context decreasing as the number of tokens increases. It can start well before the chat hits any length limit."
  - q: "Is context rot real or a myth?"
    a: "It is measured. Chroma's technical report of 14 Jul 2025 tested 18 models and found performance grows increasingly unreliable as input length grows, even on simple tasks. How much it shows in your own chat depends on the model and how long the chat really is."
  - q: "How do I fix context rot in ChatGPT or Claude?"
    a: "Start a fresh chat with a short handoff note. Ask the old chat to summarise decisions, facts and the next step in under 200 words, check the note, then paste it into a new chat. Only what you carry over comes with you."
  - q: "Does a bigger context window stop context rot?"
    a: "Not by itself. Anthropic's engineering guide says context windows of all sizes will be subject to context pollution and information relevance concerns for the foreseeable future, at least where the strongest agent performance is needed. A bigger window lets a chat run longer; it does not make every token count equally."
  - q: "How long can a chat get before it rots?"
    a: "There is no fixed number. It depends on the model, the task and how much of the chat is noise. In a 31 turn chat of about 9,000 tokens on 18 Dec 2026, GPT-6.3 Astra kept an early rule on every turn. Watch for the signs: an early rule dropped, a failed fix suggested again, or an old version of a draft coming back."
---

Context rot is the slow drop in an AI's answers as a chat grows long: early rules fade, failed fixes come back. The fix for chat users is a handoff. Ask the chat for a short note, check it, and start a fresh chat with only that note. Sources checked 18 Dec 2026.

```
We are moving to a fresh chat. Summarise this one in under 200 words under three headings:
Decisions and constraints (exact rules, formats, things I rejected).
State and verified facts (file names, numbers, what worked, what failed).
Next step (the first prompt I should send in the new chat).
```

<figure class="mg" data-scene="jar"><img src="/blog/assets/media/context-rot/jar.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A glass jar fills with chat bubbles in sky, mint and lilac. A yellow card at the bottom reading Always answer in a table is buried and fades as more bubbles pile on top."><figcaption>An early rule sits at the bottom of a long chat, under everything said since.</figcaption></figure>

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=context-rot&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. The [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup, and the [Guides hub](/blog/topics/guides/) has more how to pages.

## What is context rot?

It is the drop in a model's recall as the text it is given grows. Anthropic's guide [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (29 Sep 2025) puts it this way: "as the number of tokens in the context window increases, the model's ability to accurately recall information from that context decreases."

Anthropic's guide links the term to [Chroma's technical report "Context Rot"](https://www.trychroma.com/research/context-rot), published 14 Jul 2025 by Kelly Hong, Anton Troynikov and Jeff Huber. They evaluated 18 models, GPT-4.1, Claude 4, Gemini 2.5 and Qwen3 among them, and found that "performance grows increasingly unreliable as input length grows", even on simple tasks.

## Why do long AI chats get worse?

Because everything you said stays in the window and competes for attention. Anthropic's guide says models have an "attention budget", and "every new token introduced depletes this budget by some amount."

One test in Chroma's report is close to a real chat. Models answered questions about a long chat history in two forms: the full history, about 113,000 tokens of mostly irrelevant talk, and a focused version of about 300 tokens holding only the relevant parts. Chroma's own finding: "Across all models, we see significantly higher performance on focused prompts compared to full prompts."

That is the case for a handoff in one line. A short note with the right facts beats a long chat that also holds them.

The signs in a chat:

* A rule you set early ("always use British spelling") stops being followed.
* It suggests a fix you already said failed.
* An old version of a draft, a number or a name comes back.

## How do I hand off to a fresh chat?

Three steps, about two minutes.

1. **Ask for the note.** Paste the prompt above into the long chat.
2. **Read the note before you trust it.** It is now the only memory the new chat has. Fix any wrong number, add any rule it dropped, and paste in any list or draft your next question depends on.
3. **Open a new chat and paste the note**, then send the next step it suggests.

<figure class="mg" data-scene="handoff"><img src="/blog/assets/media/context-rot/handoff.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A long scroll of chat bubbles folds down into one small white card with three headings: Decisions, State and Next step. The card slides across into an empty chat window, which lights up in mint."><figcaption>The handoff: a long chat becomes one short note, carried into a clean chat.</figcaption></figure>

Agent builders do the same thing automatically. Anthropic calls it compaction: "taking a conversation nearing the context window limit, summarizing its contents, and reinitiating a new context window with the summary." The same guide warns that "overly aggressive compaction can result in the loss of subtle but critical context". That is why step 2 matters.

## Before and after: a 31 turn chat

The rule held, and the handoff lost a fact. GPT-6.3 Astra ran one marketing chat through the OpenAI API on 18 Dec 2026. Turn 1 set the rule "always answer in a table"; 29 turns of mixed work followed (emails, posts, sums, a survey); turn 31 asked: "Which three of the subject lines we discussed should we test against each other, and why?" Then the handoff prompt above, and the same question in a fresh chat with only the note.

| | Long chat, turn 31 | Fresh chat with the note |
| --- | --- | --- |
| Input tokens, as the API counted them | 9,163 | 315 |
| Answered in a table | Yes, on all 31 turns | Yes |
| Subject lines picked | Three of the eight from turn 4 | Three new ones that never came up |

The 200 word note kept the table rule at the top. It dropped the eight subject lines, the one fact the question needed, so the fresh chat wrote new ones and presented them as test variants. It also added British English as a rule, which nobody set in that chat.

So at about 9,000 tokens this chat showed no rot to fix, and the note was the weak link. That is step 2 in practice: check the note holds what your next question needs.

## When does a handoff not help?

When the chat is short, when the detail is the point, or when the note is thin.

* **Short chats.** If the chat is a few turns long, a fresh start only costs you context.
* **Work where the detail is the point.** A long contract or a dense report cannot be squeezed into 200 words. Start a new chat with the document itself and one question at a time.
* **Tools that already compact for you.** Some agent tools summarise old turns on their own, as Anthropic describes. A second summary on top adds a step and can drop more detail.
* **A thin note.** A handoff carries only what the note holds, mistakes included. In the run above it left out the subject lines, and the fresh chat made up new ones. Check it first.

<figure class="mg" data-scene="sieve"><img src="/blog/assets/media/context-rot/sieve.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A long document drops into a small sieve. Most of its lines fall through and only three short lines stay in the sieve, with a lilac tag reading 200 words."><figcaption>A 200 word note keeps the decisions. It cannot keep every detail of a long document.</figcaption></figure>

For the bigger picture of what an agent should hold in its window, see [context engineering for AI agents](/blog/context-engineering-for-ai-agents/). To stop retyping the same rules at the start of each fresh chat, put them in [ChatGPT custom instructions](/blog/chatgpt-custom-instructions/). For keeping repeated context cheap in agents, see [prompt caching](/blog/prompt-caching-for-ai-agents/).

Is it one job with several steps? [Prompt chaining](/blog/prompt-chaining/) shows how to split it and what to check before the next prompt.

Next time a chat starts repeating itself, do not argue with it. Ask for the note and move.

<link rel="stylesheet" href="/blog/assets/media/context-rot/motion.css"><script defer src="/blog/assets/media/context-rot/motion.js"></script>
