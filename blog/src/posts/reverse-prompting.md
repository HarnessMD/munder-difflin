---
title: "Reverse Prompting: Make AI Ask You Questions First"
seoTitle: "Reverse Prompting: Make AI Ask You Questions First"
description: "Reverse prompting makes the AI ask you questions before it writes. A prompt to copy, a worked example with the gap it found, and when to skip it."
date: 2027-01-02
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "reverse prompting"
secondaryKeywords: ["reverse prompt", "flipped interaction pattern", "ask chatgpt to ask you questions", "interview me prompt"]
tags: ["Guides", "Content", "founders"]
faq:
  - q: "What is reverse prompting?"
    a: "You tell the AI to ask you questions before it does the work. With our prompt, it then sums up what it understood and waits for your yes before it writes."
  - q: "What is the flipped interaction pattern?"
    a: "The name for this idea in a paper by Jules White and eight other authors at Vanderbilt University, first posted on 21 Feb 2023. You give the AI a goal, say when to stop asking and, if you like, how many questions to ask at a time."
  - q: "How many questions should the AI ask?"
    a: "As few as the job needs. Our prompt names four things to find out and stops after seven questions at most. Seven is our choice, not a rule."
  - q: "Can I use reverse prompting in ChatGPT, Claude and Gemini?"
    a: "Yes. The prompt is plain text, so you can paste it into any of them. If you get a list of questions, write: one at a time, please."
  - q: "Is reverse prompting the same as prompt chaining?"
    a: "No. In reverse prompting the AI asks you before the work starts. Prompt chaining splits the work itself into separate prompts. You can do one and then the other."
---

Reverse prompting means the AI asks you questions before it writes anything. It's for marketers and founders who start a brief, a plan or an email from a rough idea. You answer, then the prompt below tells it to sum up what it understood and wait for your yes. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=reverse-prompting&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Here the term means that the AI asks you, not working out the prompt behind a finished text.

## What prompt makes AI ask you questions?

One that names the goal, says when to stop asking, and holds back the writing until your yes. We wrote this one. Paste it into ChatGPT, Claude or Gemini:

```text
I want to write [an email about our new feature]. Don't write it yet.
What I know so far: [two or three lines]

Interview me first. Ask one question at a time and wait for my answer.
Find out: who reads it, the one action I want, the facts you may use,
and the limit (length, date, or what we can't say).
Stop after seven questions at most. If I don't know something, write
"not known" and go on. Don't guess.

Then show me a short brief: Reader, Action, Facts, Limit, Not known.
Use only what I told you, and wait for my yes. After it, give me the
final brief to copy into a new chat.
Text only: don't send, publish, change or agree to anything.
```

Then:

1. **Keep your answers short.** "I don't know" is a useful one.
2. **Correct the brief.** Start with Not known: find those facts, or leave the line in so the gap shows.
3. **Open a new chat for the writing.** Paste the brief under this:

```text
Write [the email] from the brief below. Use only its facts.
If you need one that isn't there, write [MISSING: what you need].
Text only: don't send or publish anything.
```

Check your company's rules before you paste anything private.

<figure class="mg" data-scene="optician"><img src="/blog/assets/media/reverse-prompting/optician.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A founder sits in an optician's chair and looks at a blurred picture labelled rough idea. An agent clicks in three lenses, one after the other, with tags that read who reads it, the one action and the limit, and the picture gets sharper each time until it shows an envelope. The founder raises a thumb, labelled your yes, and only now does the agent uncover a typewriter and start to type. Tapping the scene plays it again."><figcaption>One question at a time, then your yes, then the writing.</figcaption></figure>

## What does reverse prompting look like?

Like this one, made with Claude Opus 5.6 on 27 Dec 2026. The product, a booking app for dog groomers, is invented, and the model wrote the answers too. The rough idea: an email about reminders.

| Question | Answer | In the brief |
| --- | --- | --- |
| 1. Who gets this email? | Groomers who already use the app. Most work alone. | Reader |
| 2. What is the one thing they should do? | Switch reminders on, in Settings. | Action |
| 3. What does a reminder do, exactly? | It texts the client the day before the appointment. | Facts |
| 4. What does it cost? | It's free until March. | Facts |
| 5. What is the price after March? | I don't know yet. | Not known |
| 6. What must the email not say? | That it cuts missed appointments. We have no numbers. | Limit |

Question 5 grew out of answer 4. A list sent all at once can't react like that. The email from this brief:

> Subject: Your clients can now get a reminder
>
> Hi [name],
>
> The app can now text your clients the day before their appointment. To start, open Settings and switch reminders on. It's free until March. [MISSING: price after March]

The gap shows before the email goes out. That is what you get: no promise of better writing, but an early look at what the AI understood.

<figure class="mg" data-scene="bathtub"><img src="/blog/assets/media/reverse-prompting/bathtub.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A founder in a suit sits in a big bathtub in the office with a coffee while an agent on a stool fishes in it, with a question mark as a float. First it pulls up a blue fish labelled free until March. Then it pulls up an old boot labelled price after March? The founder has no idea. The agent sets the boot beside the fish bowl and hangs a card on it that reads not known. Tapping the scene plays it again."><figcaption>A gap goes on the table too.</figcaption></figure>

## Where does the idea come from?

One source is a paper that calls it the Flipped Interaction pattern: [A Prompt Pattern Catalog to Enhance Prompt Engineering with ChatGPT](https://arxiv.org/abs/2302.11382), by Jules White and eight other authors, first posted on 21 Feb 2023. A [later version](https://www.cs.wm.edu/~dcschmidt/PDF/PLoP-patterns.pdf), copyright 2024, lists three parts:

* **The goal.** "I would like you to ask me questions to achieve objective X."
* **When to stop.** Often better, they say, than questions without an end.
* **How many at a time.** Optional. Without it, you may get one question at a time or ten.

The authors also advise you to put what you already know into the prompt, because the model may otherwise guess.

## Do ChatGPT, Claude and Gemini ask by themselves?

ChatGPT and Claude sometimes do. For Claude Code and Gemini, the pages below show how to ask for it. All read 27 Dec 2026:

* **ChatGPT.** In deep research, if your plan and country have it, it may ask clarifying questions first, says OpenAI's [help page](https://help.openai.com/en/articles/10500283-deep-research-in-chatgpt). OpenAI's [guide for ChatGPT Enterprise users](https://developers.openai.com/cookbook/examples/chatgpt/chatgpt_prompt_guide/chatgpt_prompt_guide) suggests pasting in messy notes and having ChatGPT ask you questions, to get a clearer prompt.
* **Claude.** It sometimes asks for more information first and may show options to click, says Anthropic's [help page](https://support.claude.com/en/articles/13641943-visual-and-interactive-content). You can still type: do that when no option is right.
* **Claude Code.** Anthropic's [best practices](https://code.claude.com/docs/en/best-practices) show the interview for software: you tell Claude to ask until it could write the spec. See our [plan mode guide](/blog/how-to-use-claude-code-plan-mode/).
* **Gemini.** A [Google Workspace post](https://workspace.google.com/blog/productivity-collaboration/because-you-asked-take-prompting-to-the-next-level) suggests: "Ask me three questions that will further clarify my conference goals."

## Why write in a new chat?

So your half answers don't steer the draft. Anthropic's best practices for Claude Code say: once the spec exists, start a fresh session, so the build begins with a clean context. If your app remembers past chats, older details can still turn up.

<figure class="mg" data-scene="roller"><img src="/blog/assets/media/reverse-prompting/roller.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A founder walks through a room full of floating speech bubbles labelled half answers, and the bubbles stick to their jacket. At a door labelled new chat an agent rolls them off with a giant lint roller. In the bright room behind it the founder lays one page on a desk, labelled only the brief, and a second agent starts to write. Tapping the scene plays it again."><figcaption>Only the brief gets through.</figcaption></figure>

The catch: a fact that isn't in the brief doesn't come along. Our page on [context rot](/blog/context-rot/) shows a note that dropped one.

## When does reverse prompting not help?

When you can't answer the questions. Then you need research, not an interview. Skip it too when:

* **You already have a full brief**, or it's a quick question.
* **You want it in every chat.** A rule in [ChatGPT custom instructions](/blog/chatgpt-custom-instructions/) reaches every chat that uses them, so quick questions may become interviews. Keep the prompt in a note.

Planning a campaign? Our [ChatGPT for Marketing](/blog/chatgpt-for-marketing/) page has a brief that asks first. Several steps to do? Split them with [prompt chaining](/blog/prompt-chaining/). And before you ask the same chat if the plan is good, read [why AI agrees with you](/blog/why-ai-agrees-with-you/).

[Munder Difflin](https://harnessmd.com/download?src=reverse-prompting&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

The paper and the makers' pages linked above, read 27 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/reverse-prompting/motion.css"><script defer src="/blog/assets/media/reverse-prompting/motion.js"></script>
