---
title: "Forward Deployed Engineer: What It Is, and How to Do the Job Yourself"
seoTitle: "Forward Deployed Engineer: How to Do the Job Yourself"
description: "What a forward deployed engineer does, and a two week plan to do the same for one process in your own company, with an interview sheet to copy."
date: 2026-12-31
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "forward deployed engineer"
secondaryKeywords: ["what is a forward deployed engineer", "forward deployed engineer meaning", "forward deployed engineer skills", "fde role"]
tags: ["Guides", "AI Agents", "Human-in-the-Loop", "Workflow"]
faq:
  - q: "What is a forward deployed engineer?"
    a: "An engineer who works directly with a customer's team and builds or adapts software for that customer's problem. Palantir's blog described the role in 2019 and 2020. OpenAI and Anthropic hire for it."
  - q: "Is forward deployed engineer a real job?"
    a: "Yes. On 27 Dec 2026 both OpenAI and Anthropic had open posts with this title on their careers pages. Palantir calls it Forward Deployed Software Engineer."
  - q: "How much do forward deployed engineers get paid?"
    a: "Read the post for your city. The OpenAI post for San Francisco and the Anthropic post for three US cities, both read 27 Dec 2026, state a pay range. OpenAI adds that the base pay may vary with location, knowledge, skills and experience."
  - q: "What skills does a forward deployed engineer need?"
    a: "OpenAI's San Francisco post, read 27 Dec 2026, describes a person with five or more years of engineering or technical deployment experience, customer work included, who writes production code and communicates clearly. For one process in your own company, we think listening, writing steps down and checking results matter more."
  - q: "Can I do this without code?"
    a: "Partly. You can watch the work, write the steps, pick the task and judge the results. Bring in an engineer or your IT person before anything connects to a live system or handles passwords or customer data."
---

A forward deployed engineer is an engineer who works with a customer's team and builds what that team needs. Were you asked to make AI work in your own company, as an operations lead, an engineer or a consultant? Do a small version yourself: one process, two weeks. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=forward-deployed-engineer&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Looking for the job itself? Try the [roadmap.sh guide](https://roadmap.sh/forward-deployed-engineer) and our [AI engineer interview questions](/blog/agentic-ai-interview-questions/).

## What is a forward deployed engineer?

It is a software engineer who works directly with a customer and fits software to that customer's problem. [Palantir's blog](https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87) put it this way in 2019: its other software engineers focus on one capability for many customers, a forward deployed one on many capabilities for one customer.

On 27 Dec 2026, [OpenAI](https://openai.com/careers/forward-deployed-engineer-%28fde%29-sf-san-francisco/) and [Anthropic](https://job-boards.greenhouse.io/anthropic/jobs/5302966008) both had open posts, for work with their "most strategic customers".

## How do you do the job in your own company?

Give one process ten working days. The plan is our own:

| Days | What you do | Move on when |
| --- | --- | --- |
| 1 and 2 | Tell the person who does the work honestly what this is for, and ask if you may watch. Then sit beside them, ask the questions below, write down each step | They read your notes and agree |
| 3 | Let AI sort your notes with the prompt below. Together, pick one step with a clear right answer | You both know what counts as wrong, and the owner has set a limit for mistakes |
| 4 to 6 | Build that step with an agent, on copies of finished cases | You know which results are wrong, and why |
| 7 to 9 | Run it beside the old way. The old way still counts | The person has compared every pair |
| 10 | The owner decides: use it, fix it or stop | If yes: somebody else can run it and stop it |

The owner is whoever answers for the result, perhaps the person you watch.

Why watch for two days? On paper, a process is short. In real life there's also, say, the call to the warehouse and the list only one colleague has.

<figure class="mg" data-scene="footprints"><img src="/blog/assets/media/forward-deployed-engineer/footprints.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A strip of tape runs straight across an office floor from a desk to an out tray, with the label on paper. A person walks with a sheet and leaves blue footprints that turn off the tape, round a plant, to a colleague and to a drawer with a key. A visitor with a notebook steps into each footprint and writes. In the end a long curly trail lies beside the straight tape, with the label in real life. Tapping the scene plays it again."><figcaption>The process on paper, and in real life.</figcaption></figure>

## What should you ask the person who does the work?

Ask these nine questions while they work. Type in the answers without names or private data, then paste it all into Claude, ChatGPT or another tool your company allows:

```text
Help me describe one process at work. Use only my notes below.
Don't open, change or send anything in any app or file.
If an answer is missing or two disagree, don't guess: put it under E.

A. The steps in order: which role, what they open, what comes out.
B. One mark for each step, with the reason:
   RULE: a fixed rule or formula does it, maybe without AI.
   DRAFT: AI could prepare it, a person checks it.
   PERSON: it needs judgement, decides about people, spends money,
   reaches a customer, can't be undone, uses private data, or is
   named in answer 7. PERSON beats RULE and DRAFT.
   If in doubt, PERSON.
C. One DRAFT step to try first: done often, clear right answer,
   harmless if wrong. Never a PERSON step. If none fits, or the
   process is rare or about to change, say so.
D. How to check that step on copies of finished cases, and what
   counts as wrong. The owner sets the limit.
E. What I still have to ask.

MY NOTES
1. What starts this work, how often, and is it about to change?
2. Show me the last one. What did you open, in which order?
3. What do you copy, type or decide at each step?
4. How do you know the result is right?
5. What goes wrong, and what do you do then?
6. Who gets the result? What if it's wrong?
7. Which steps should stay with a person?
8. Which data is private? Which AI tools may see the rest?
9. Who decides if a new way is good enough?
```

The marks are suggestions: go through them with the person first.

## How do you test it beside the old way?

Let both do the same cases, and use only the old result. The agent gets a folder of copies: no passwords, no access to live systems, no private data your company hasn't cleared for the tool. Where two results are not the same, find out why together. The old way may be the wrong one.

<figure class="mg" data-scene="pigeonholes"><img src="/blog/assets/media/forward-deployed-engineer/pigeonholes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a post room a person sorts letters into a big wall of pigeonholes, labelled the old way. Beside them a small agent sorts pale blue copies into a toy sized wall, labelled the new way. Mint lights blink for each pair until one copy lands in another hole and a yellow light comes on, labelled not the same. The two look at the copy together, and the person moves it. Tapping the scene plays it again."><figcaption>The old way handles the real letters. The new way gets copies.</figcaption></figure>

If the owner says yes, hand it over with a one page note:

* what it does, and which cases it must not touch;
* what it may open, and what needs a yes first;
* who checks the results, and how often;
* how to stop it, and how to do the work by hand;
* who answers for it, and whom to call when it breaks.

<figure class="mg" data-scene="cable"><img src="/blog/assets/media/forward-deployed-engineer/cable.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small machine folds paper boats. Its builder walks to the door, but a cable from their backpack to the machine pulls them back. They hand the owner a sheet, labelled one page note. The owner plugs the cable into the wall, presses a big mint button, labelled how to stop it, and the machine stops, then starts again. The builder walks out. Tapping the scene plays it again."><figcaption>Handed over: it runs without you, and the owner knows how to stop it.</figcaption></figure>

## How is it different from a consultant or a solutions engineer?

A forward deployed engineer builds the thing and rolls it out, says OpenAI's post. The others:

| Role | Main job |
| --- | --- |
| Consultant | Generally a one time analysis, recommendation or solution, says an engineer in Palantir's 2019 post |
| Solutions engineer | The technical expert in the sales process, in [OpenAI's post for ads](https://openai.com/careers/solutions-engineer-ads-solutions-dublin-ireland/) |
| Support engineer | Customers' technical problems, such as API failures, in [OpenAI's post](https://openai.com/careers/dedicated-support-engineer-san-francisco-san-francisco/) |

At some places the forward deployed job is closer to technical consulting or sales engineering, says [PostHog](https://posthog.com/blog/forward-deployed-engineer) (11 Feb 2026).

## Can you do this if you don't code?

Partly. Watching, writing steps, picking the task and judging results take no code. An agent can help you build something small that works on copies. Get an engineer or your IT person before the agent touches live systems, passwords or customer data, or runs unwatched.

## When should you not do it?

When nobody wants to own the result, the process is rare, or it is about to change. Also stop if:

* the person hasn't been told honestly what this is for;
* there's no clear right answer, as often in hiring, health or legal matters;
* a formula or a fixed rule is enough. Use that.

Next: a [role card](/blog/ai-employee-or-ai-assistant/) for the agent, and [what needs a person's yes](/blog/human-in-the-loop-ai-agents/). [Munder Difflin](https://harnessmd.com/download?src=forward-deployed-engineer&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026: the job posts above, Palantir's blog ([2019](https://blog.palantir.com/dev-versus-delta-demystifying-engineering-roles-at-palantir-ad44c2a6e87), [2020](https://blog.palantir.com/a-day-in-the-life-of-a-palantir-forward-deployed-software-engineer-45ef2de257b1)) and [PostHog](https://posthog.com/blog/forward-deployed-engineer).

<link rel="stylesheet" href="/blog/assets/media/forward-deployed-engineer/motion.css"><script defer src="/blog/assets/media/forward-deployed-engineer/motion.js"></script>
