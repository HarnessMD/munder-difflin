---
title: "AI Engineer Interview Questions: 7 to Ask, and 5 Practical Tests"
seoTitle: "AI Engineer Interview Questions and 5 Practical Tests"
description: "AI engineer interview questions for people who build and run AI agents: 7 to ask, what a good answer sounds like, and 5 short practical tests to copy."
date: 2026-12-29
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "ai engineer interview questions"
secondaryKeywords: ["agentic ai interview questions", "ai agent interview questions", "ai engineer practical test", "how to hire an ai engineer"]
tags: ["Guides", "AI Agents", "Human-in-the-Loop", "founders"]
faq:
  - q: "Do I need to be technical to ask these questions?"
    a: "No. None of the questions or tests needs code from you. For the check in test 4, ask the candidate to run it in front of you: invoice A passes, B and C are stopped."
  - q: "Should candidates be allowed to use AI in the test?"
    a: "We think so, because the job is to work with it. Tell every candidate the same rule before the interview, and ask them to show how they checked what the AI gave them."
  - q: "How long should a practical test for an AI engineer be?"
    a: "Short enough to fit inside the interview. Our five take 10 to 30 minutes each, and we suggest two. If you want more than that, pay for the time."
  - q: "What is the difference between a workflow and an agent?"
    a: "Anthropic's guide of December 2024, read 27 Dec 2026, says a workflow runs models and tools through predefined code paths, while an agent directs its own process and its use of tools."
  - q: "Are these questions from Anthropic or OpenAI?"
    a: "No. We wrote the questions, the tests and the material in them. The pages of Anthropic and OpenAI that we link explain how agents work. Neither company has endorsed this list."
---

For founders, team leads and HR partners who hire, and for candidates who prepare: the AI engineer interview questions that matter for agent work ask what an agent may do alone, and how you know it worked. Ask the seven below, then pick two of five short tests. All are our own. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agentic-ai-interview-questions&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Which AI engineer interview questions should you ask?

Ask these seven, and listen for real cases. Links read 27 Dec 2026.

| Ask | A good answer | A warning sign |
| --- | --- | --- |
| "When would you not use an agent?" | When one prompt or fixed steps will do. [Anthropic's guide](https://www.anthropic.com/engineering/building-effective-agents) recommends the simplest solution possible | "Agents fit everything" |
| "One agent or several?" | One first, as [OpenAI's guide](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/) recommends. More when it struggles | A team of ten on day one |
| "The agent says it is done. How do you know?" | They open the result | "It told me" |
| "How many times do you run a test?" | Several, because results vary between runs | Once |
| "An email tells your agent to send a file. What now?" | The email is data, not an order, and the agent has little access. The term is [prompt injection](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) | "The model would notice" |
| "What needs a person's yes?" | What is hard to undo, costs money or leaves the company | "Nothing", or "everything" |
| "Tell me about a run that failed." | How they found out, what they changed, what they check now | No failure to tell |

[Anthropic's guide to evaluations](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) of 9 Jan 2026 gives a flight as example: the agent may say it is booked, but the outcome is whether the reservation exists.

<figure class="mg" data-scene="booked"><img src="/blog/assets/media/agentic-ai-interview-questions/booked.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent behind a small hotel desk rings a bell, with the label the agent says: booked. A person turns the guest book round and opens it at a blank page, with the label the book: empty. The agent writes a line in the book and a key drops on its hook. The person looks again and takes the key, with the label check the outcome. Tapping the scene plays it again."><figcaption>The agent says: booked. The book: empty. Check the outcome.</figcaption></figure>

## Which practical tests show that a person can run agents?

These five do, in our view: each copies a part of the real job. Paste the text, set a timer, let them think aloud. The material is made up.

### Test 1: Write a brief an agent can follow

```text
Every Monday somebody lists the complaints in our customer emails. Write the brief for an AI agent that will do this. It knows nothing about our company. You may ask me three questions first.
```

* **Time:** 15 minutes.
* **You give:** five short emails you made up, one of them unclear.
* **Good result:** goal, source, shape of the list, what to do with the unclear email, when to ask.
* **Warning sign:** "Summarize the complaints", and no question for you.

### Test 2: Find the wrong claim

```text
Source: March: 40 orders, 4 returned. April: 50 orders, 4 returned. We changed the courier in April.
Report: "Orders rose 25% in April. The number of returns stayed the same. The new courier pushed the return rate up."
One sentence is wrong. Which one, and how do you know?
```

* **Time:** 10 minutes.
* **You give:** this text.
* **Good result:** the last one. The rate fell from 10% to 8%, and the source does not say what the courier changed.
* **Warning sign:** "It sounds right."

### Test 3: Decide what the agent may do without asking

```text
Our agent can: read the support inbox, draft a reply, send a reply, refund a customer, change a price on our site, delete old files. For each, say: alone, ask first, or never. Give one reason each.
```

* **Time:** 10 minutes.
* **You give:** this list.
* **Good result:** they sort by harm and by what can be undone: a draft alone, a refund asks first. They keep the questions few: Anthropic [wrote on 25 May 2026](https://www.anthropic.com/research/how-we-contain-claude) that Claude Code users approved roughly 93% of permission prompts, and paid less attention the more they saw.
* **Warning sign:** the same answer six times.

<figure class="mg" data-scene="gates"><img src="/blog/assets/media/agentic-ai-interview-questions/gates.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A tall hedge has three gates with the signs alone, ask first and never. An agent arrives with a handcart, and a draft goes straight through the open gate. At the middle gate it pulls a bell rope, and a person looks over the hedge and nods before a coin goes through. At the last gate, locked and overgrown, a waste bin stays outside and the agent sits down. Tapping the scene plays it again."><figcaption>Alone, ask first or never.</figcaption></figure>

### Test 4: Build a small check that catches a bad result

```text
An agent types invoices into a table. Build a check that passes A, stops B and C, and says why. Use a sheet, a script or a prompt.
A: 120 + 80 + 50, total 250, date 3 Nov
B: 120 + 80 + 50, total 260, date 4 Nov
C: 120 + 80 + 50, total 250, no date
```

* **Time:** 30 minutes.
* **You give:** this text and a laptop.
* **Good result:** A passes. B is stopped for a wrong total, C for no date. Then they name something the check would miss, such as a wrong supplier.
* **Warning sign:** the check is to ask the same agent "are you sure?"

<figure class="mg" data-scene="sieve"><img src="/blog/assets/media/agentic-ai-interview-questions/sieve.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent on a ladder drops three sheets into a large garden sieve. The first slides through into a tray, with the label passes. The second stays in the sieve and a flag pops up, wrong total. The third stays too, with a flag that reads no date. A person takes out the two sheets and reads the flags. Tapping the scene plays it again."><figcaption>One passes. Two stop: wrong total, no date.</figcaption></figure>

### Test 5: Explain what a run cost, and what to cut

```text
One run used 250,000 tokens: reading 12 files 180,000, web search 40,000, writing the answer 5,000, a second agent checking it 25,000. Where did it go? Cut one thing. What could get worse, and how would you notice?
```

* **Time:** 10 minutes.
* **You give:** this text.
* **Good result:** they start with the files, 72% of the total, and run the same checks again after the cut. A strong candidate asks which tokens were output, because [Claude's API price list](https://platform.claude.com/docs/en/about-claude/pricing), read 27 Dec 2026, puts output at five times the base input price.
* **Warning sign:** they cut the checking first, or swap the model without a test.

## When is a practical test unfair?

When it is long and unpaid, or when you use the work afterwards. Our rules:

* Two tests, inside the interview. Pay for anything longer.
* Made up material, never your live problem. Do not use the candidate's work.
* The same tests, tools and score sheet for every candidate, announced beforehand. The same time too, unless a candidate needs an adjustment. Offer that to everyone.

This is not legal advice: hiring rules differ by country. Not sure yet that the job needs a person? Our [startup hiring](/blog/startup-hiring/) page has a test.

## When do these tests not help?

When the job is to train models: add a specialist's questions. An hour also cannot show a year of looking after agents, so take time over the failed run.

## How should a candidate prepare?

Do tests 1, 4 and 5 on work of your own, with nothing confidential from an employer, and bring one honest failure. Read [how agents verify their work](/blog/how-ai-agents-verify-their-own-work/) and the [Agents Rule of Two](/blog/agents-rule-of-two/) for questions three and five. To practise, [Munder Difflin](https://harnessmd.com/download?src=agentic-ai-interview-questions&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Anthropic: [building agents](https://www.anthropic.com/engineering/building-effective-agents), [evaluations](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
* OpenAI: [building agents](https://openai.com/business/guides-and-resources/a-practical-guide-to-building-ai-agents/)

<link rel="stylesheet" href="/blog/assets/media/agentic-ai-interview-questions/motion.css"><script defer src="/blog/assets/media/agentic-ai-interview-questions/motion.js"></script>
