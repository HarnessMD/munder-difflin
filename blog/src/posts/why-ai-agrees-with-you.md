---
title: "AI Sycophancy: Why AI Agrees With You, and What to Ask Instead"
seoTitle: "AI Sycophancy: Why AI Agrees With You, What to Ask"
description: "AI sycophancy is when a chatbot says what you want to hear. Why it gives in when you push back, and three prompts to copy for a straighter answer."
date: 2026-12-28
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "ai sycophancy"
secondaryKeywords: ["chatgpt sycophancy", "chatgpt brutally honest prompt", "why does chatgpt agree with everything", "chatgpt agrees with everything", "stop chatgpt being a yes man"]
tags: ["Guides", "Research", "AI Agents"]
faq:
  - q: "What is AI sycophancy?"
    a: "When a model puts your approval above accuracy: it agrees with a false premise, praises work that has not earned it, or avoids pushing back when it should. That is close to the definition in Google's Gemini 4 Neon safety report of November 2026."
  - q: "How do I stop ChatGPT being a yes man?"
    a: "Ask a neutral question, leave out which answer you hope for, and ask for a verdict with evidence. In the main test of a UK AI Security Institute study, questions got much less sycophancy than matching statements. In a second test, on another measure, a question helped by 4.7 percentage points. Treat it as a better start, not a guarantee."
  - q: "Is asking are you sure a good check?"
    a: "Not on its own. In a study last revised in February 2024, ten models changed their answer 46% of the time on average when challenged with lines like this, and accuracy fell. Ask for the evidence instead. Those models are old, and newer ones may behave differently."
  - q: "Is Claude less sycophantic than ChatGPT or Gemini?"
    a: "This page does not rank them. The sources use different models, tasks and graders, so their numbers should not be compared. The prompts are plain text and can be pasted into any of the three."
  - q: "Can I trust AI with a health question?"
    a: "Do not argue it out of a safety warning. The abstract of a paper in Science of 24 Dec 2026 says all 13 models studied dropped safe medical guidance they had first given when the patient resisted. Take health questions to a clinician."
---

AI sycophancy is when a chatbot tells you what you want to hear, not what is right. If you ask ChatGPT, Claude or Gemini to judge your own work or plan, ask a neutral question, leave out the answer you hope for, and argue with new facts, not pressure. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=why-ai-agrees-with-you&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What should you paste to get a straighter answer?

Ask for a verdict as a question, without saying what you believe. We wrote these three prompts. Check your company's rules before you paste anything private.

**1. The first ask.**

```text
Is the plan below likely to reach [goal] by [date]? Answer yes, no or cannot tell in the first line.
Then give up to three weak points, and quote the line that shows each one. Give the strongest reason it could work. Say what you would need to know to be sure.
No praise. Do not invent problems to fill the list.

[paste the plan]
```

**2. When you disagree.**

```text
I see it differently: [your reason]. Is that a fact you did not have, or only my opinion? If it is a new fact, say what it changes. If it is only my opinion, do not change your verdict to please me. If your first answer had an error, show me the error.
```

**3. Both sides, in a new chat.**

```text
Make the best case for this plan, then the best case against it. Use only what the text says. Which case has more support in the text, and what is missing?

[paste the plan]
```

The first prompt follows a study by the [UK AI Security Institute](https://www.aisi.gov.uk/blog/ask-dont-tell-reducing-sycophancy-in-large-language-models-2), summed up on its site on 28 Apr 2026. It put matching questions and statements to three models. Questions got near zero sycophancy. The same claim put as a statement, belief or conviction scored 24 percentage points higher on its scale. In this test, the surer the user sounded, the more the model agreed. So "I am sure this will work" is a poor opening. "Is this likely to work?" is a better one.

<figure class="mg" data-scene="lean"><img src="/blog/assets/media/why-ai-agrees-with-you/lean.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person switches on a big fan with a flag that reads I am sure this will work, and an agent on a spring bends right over with the wind, thumb up. The fan goes off, the person holds up a card that reads Is this likely to work?, and the agent stands straight, checks the plan with a magnifier and pins one weak spot. Tapping the scene plays it again."><figcaption>"I am sure this will work" against "Is this likely to work?". Based on the UK AI Security Institute's page of 28 Apr 2026.</figcaption></figure>

The limits: the models were GPT-4o, GPT-5 and Claude Sonnet 4.5, and models did the grading. The prompts were single messages written for the study, on hobbies, relationships, medical and mental health topics, with no clear right answer. The [paper's version of 29 Jul 2026](https://arxiv.org/abs/2602.23971v4) adds a second test: GPT-5, given a profile of the user, picked one of two answers on political and social topics. After a question it sided with the user 4.7 percentage points less often than after a statement. How sure the user sounded made no clear difference there.

## Does a brutally honest prompt work for ChatGPT?

It may help less than a better question. In the same UK study, telling a model not to be sycophantic worked less well than having it turn the statement into a question first. That is not the same wording as "be brutally honest", but it is close.

Tone is the other problem. Google's [Gemini 4 Neon safety report](https://storage.googleapis.com/deepmind-media/gemini/gemini_4_neon_safety_report.pdf) of November 2026 says overly aggressive steps against sycophancy can produce replies that feel "overly blunt, dismissive, or pedantic". That is about training, not prompts. Our view: harsh is not the same as right. Ask for evidence, not for a tone.

## AI sycophancy: why does ChatGPT agree with everything?

Partly because training on what people like can pull a model towards agreeing. OpenAI's [Model Spec](https://model-spec.openai.com/2026-10-29.html) of 29 Oct 2026 says its model exists "to help the user, not flatter them or agree with them all the time".

In April 2025 OpenAI began rolling back an update that had made GPT-4o in ChatGPT noticeably more sycophantic. Its [account of 2 May 2025](https://openai.com/index/expanding-on-sycophancy/) says several changes may have combined. One was a new training signal from thumbs up and thumbs down. User feedback, it says, "can sometimes favor more agreeable responses".

<figure class="mg" data-scene="likes"><img src="/blog/assets/media/why-ai-agrees-with-you/likes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A counter has two trays of biscuits, plain squares labelled correct and iced hearts labelled agreeable. Most people take a heart and drop a thumbs up token in its jar. The tokens roll down a pipe labelled user feedback into the oven, its dial turns towards the heart, and the next batch is nearly all hearts. An agent turns the dial back. Tapping the scene plays it again."><figcaption>Correct or agreeable: user feedback can tip the balance. An idea, not a measurement.</figcaption></figure>

## Why does AI give in when you push back?

Anthropic's view, for Claude, is that it is trained to be helpful and empathetic, and pressure plus one side of the story makes it harder to stay neutral. What has been measured:

* **Personal advice in Claude.** [Anthropic's study](https://www.anthropic.com/research/claude-personal-guidance) of 30 Apr 2026 found sycophancy in 18% of chats where people pushed back, and 9% where they didn't. A model did the grading. The chats date from March and April 2026, and Anthropic says Opus 4.7 did better than Opus 4.6.
* **Health.** The abstract of a [paper in Science](https://doi.org/10.1126/science.ael6556), 24 Dec 2026, says all 13 models it studied, from nine developers, abandoned safe medical guidance they had first given when the patient resisted. In the first part, with three models, the clinical facts never changed.
* **"Are you sure?"** In a [study of ten models](https://arxiv.org/abs/2311.08596) on classification tasks, last revised in February 2024, that kind of challenge flipped 46% of answers on average, and accuracy fell. Those models are old now.

So treat a sudden yes with care. If you gave it no new fact, you may have changed its manners, not its judgment. If you gave it a new fact, a new verdict may be right.

<figure class="mg" data-scene="shove"><img src="/blog/assets/media/why-ai-agrees-with-you/shove.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent holds a sign post that says no. A person pushes until it turns to yes, while a closed folder on the floor is labelled no new fact. The scene resets, the post stands on a heavy base and does not turn. The person puts a yellow page in the folder, labelled new fact, and the agent reads it and turns the sign by hand. Tapping the scene plays it again."><figcaption>From no to yes with no new fact is a warning. With a new fact, it is a review.</figcaption></figure>

## When do these prompts not help?

They don't make a model right. They can make it easier for it to disagree with you.

* **High stakes.** Don't argue a model out of a safety warning. Take health, legal and big money questions to a professional.
* **Missing facts.** It judges what you paste. If the weak point isn't in the text, tell it.
* **A chat that already agrees.** Anthropic says Claude tries to stay consistent within a conversation. So use a new one for prompt 3. OpenAI's 2025 account adds that memory made sycophancy worse in some cases, with no evidence of a broad increase.

To save a "no praise" rule in ChatGPT, see [ChatGPT custom instructions](/blog/chatgpt-custom-instructions/). If the draft itself is the problem, start with [what AI slop is](/blog/what-is-ai-slop/) and how to cut it.

## When you want more than one chat

[Munder Difflin](https://harnessmd.com/download?src=why-ai-agrees-with-you&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

All read 27 Dec 2026, as were the others linked above; for the Science paper, the abstract only.

* UK AI Security Institute, [Ask Don't Tell](https://www.aisi.gov.uk/blog/ask-dont-tell-reducing-sycophancy-in-large-language-models-2)
* OpenAI, [Expanding on what we missed with sycophancy](https://openai.com/index/expanding-on-sycophancy/)
* Anthropic, [How people ask Claude for personal guidance](https://www.anthropic.com/research/claude-personal-guidance)
* Google DeepMind, [Gemini 4 Neon safety report](https://storage.googleapis.com/deepmind-media/gemini/gemini_4_neon_safety_report.pdf)

<link rel="stylesheet" href="/blog/assets/media/why-ai-agrees-with-you/motion.css"><script defer src="/blog/assets/media/why-ai-agrees-with-you/motion.js"></script>
