---
title: "Humanizer Skill for Claude: What It Changes, and How to Keep Your Facts"
seoTitle: "Humanizer Skill for Claude: Use It, Keep Your Facts"
description: "How to use the humanizer skill in Claude or ChatGPT without a terminal, what it changes in your draft, and a request that asks it to keep your facts."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "humanizer skill"
secondaryKeywords: ["claude humanizer skill", "humanizer claude skill", "humanizer skill github", "make claude sound more human"]
tags: ["Guides", "Skills", "Claude", "Content"]
faq:
  - q: "Is there a skill to make Claude sound more human?"
    a: "Yes. The one with the most stars in our GitHub search of 27 Dec 2026 is Humanizer, at github.com/blader/humanizer, free under the MIT licence. Its README, read 27 Dec 2026, says it checks a draft for 26 writing patterns and rewrites the affected parts. It edits English prose."
  - q: "Does the humanizer skill get text past an AI detector?"
    a: "That is not what it is for. Its README, read 27 Dec 2026, says it isn't built to bypass AI detectors. If a school, client or publisher asks whether you used AI, tell them."
  - q: "How many patterns does the humanizer skill check?"
    a: "26 in version 5.0.2, the newest on 27 Dec 2026. Its release notes give 35 just before version 3.0.0 and 33 for 2.9.1, so a page with one of those counts may describe an older version, or another skill."
  - q: "Can I use the humanizer skill in ChatGPT?"
    a: "You can paste its text into a chat. To install it as a skill, OpenAI's help page, read 27 Dec 2026, names eligible Business, Enterprise, Healthcare and Edu users, subject to workspace settings."
  - q: "Does the humanizer skill work in other languages?"
    a: "It is written for English. The README and SKILL.md, read 27 Dec 2026, both describe it as a tool for English prose. Other people publish separate skills for some other languages."
---

The humanizer skill is a free set of editing rules that helps Claude, ChatGPT or a coding agent rewrite English that sounds like AI. If you write emails, posts or proposals at work, you can use it without a terminal. Watch one thing: it may add facts you never gave. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=humanizer-skill&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## How do you use the humanizer skill without a terminal?

Copy its text into a chat and add your draft. The [README](https://github.com/blader/humanizer), read 27 Dec 2026, suggests this if you don't use a terminal.

1. Open [SKILL.md](https://github.com/blader/humanizer/blob/main/SKILL.md): the rules in plain English, about 3,500 words. Skim it first.
2. Copy it all into a new chat in Claude or ChatGPT.
3. Paste this under it, with your draft at the end:

```text
Humanize my draft below. For this edit, these rules come first:

1. Use only facts that are in my draft. Add no name, number, date,
   example, reason or source. If a sentence needs one, leave the
   sentence as it is and write [NEEDS A FACT] after it.
2. Keep every name, number, date, price, link and quote exactly as
   it is. Keep my requests, promises, deadlines, conditions and how sure I am.
3. Leave alone what already works.

Give me:
A. The finished text.
B. Every edit, one per line: old words, new words, reason.
C. Every claim you removed or made weaker or stronger. If none, say so.

My writing sample, for style only (optional):
[two or three paragraphs you wrote yourself]

My draft:
[paste it here]
```

Why so strict? By the skill's own rules, "Humanize this" returns only the finished text, and "show the edits" explains only the most useful changes.

## What does the humanizer skill change?

It looks for 26 writing patterns and rewrites the passages they spoil. They are drawn from Wikipedia's [Signs of AI writing](https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing) and from edits to real drafts, says the README. Three of them (our examples):

| Pattern | Before | After |
| --- | --- | --- |
| Not X but Y | "It's not just an invoice tool, it's peace of mind" | "It's an invoice tool" |
| A run up before the point | "We're excited to share that we move in May" | "We move in May" |
| A comment stuck on a fact | "Sales rose 4%, highlighting strong demand" | "Sales rose 4%" |

It is told to leave names, numbers, dates and direct quotes as they are.

<figure class="mg" data-scene="garden"><img src="/blog/assets/media/humanizer-skill/garden.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a sunny courtyard an agent in a straw hat puts glass domes over four flowers that grow in an overgrown hedge shaped like a page. Their signs read names, numbers, dates and quotes. The agent clips the hedge at speed, leaves fly, and the tidy page appears with all four flowers still in place. Tapping the scene plays it again."><figcaption>The wording gets trimmed. Your facts should stay.</figcaption></figure>

## Does the humanizer skill keep your facts?

It is told to keep them, but it may add new ones. The README says it "can add specific facts that weren't in your draft" and asks you to check them. [Version 4.0.0](https://github.com/blader/humanizer/releases/tag/v4.0.0) of 10 Nov 2026 allowed new facts by dropping a ban set in July. The skill allows only facts the model knows to be true, but a model can be sure and wrong.

<figure class="mg" data-scene="suitcase"><img src="/blog/assets/media/humanizer-skill/suitcase.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A messy open suitcase, labelled your draft, stands on a desk. An agent folds everything neatly, then adds a big yellow rubber duck from a shelf and shuts the lid. A person comes in, opens the case and ticks each thing, holds up the duck, labelled a new fact, and puts it back on the shelf, with the label check it first. Tapping the scene plays it again."><figcaption>Your draft may come back with a new fact in it. Check it first.</figcaption></figure>

So take two minutes, both versions side by side:

1. **Names, numbers, dates.** Is each one in your draft? Is a [NEEDS A FACT] still in the text?
2. **Quotes.** Are they the same, word for word?
3. **Promises.** Is "may" still "may"? Are all deadlines and conditions there?
4. **List C.** Put back any claim you need.

## What does an edit look like?

Shorter, with the same names, numbers and quote. Claude Opus 5.6 made this one on 27 Dec 2026 with the skill's text (version 5.0.2), the request above (the word "promises" came later) and no writing sample, inside a longer work session, not a new chat. The draft and the event are invented.

> **Draft:** We're excited to share that our spring workshop is back. It's not just a training day, it's a chance to connect, learn and grow. Join us in Leeds on 14 April at 9.30. Last year 46 people came, highlighting the strong demand for practical skills. "I finally fixed my invoices," one guest told us.

> **Finished text:** Our spring workshop is back. Join us for a training day in Leeds on 14 April at 9.30. Last year 46 people came. "I finally fixed my invoices," one guest told us.

List B showed three edits. List C named two removed claims: the chance to connect, learn and grow, and the strong demand for practical skills. If meeting people is a reason to come, put that back. One example is not proof.

## Will it sound like you?

Closer, if you give it a sample. The README asks for two or three paragraphs of your own, of the same kind as the draft. It takes the style from the sample and the facts from the draft. Without one it follows the kind of text: plain for a manual, polite for a request.

<figure class="mg" data-scene="whistle"><img src="/blog/assets/media/humanizer-skill/whistle.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person on the edge of a desk whistles round, bouncy blue notes, labelled your sample. A music box beside them plays stiff square grey notes in a row, labelled your draft. An agent listens, turns three tiny screws in the box, and now the same round blue notes come out. Tapping the scene plays it again."><figcaption>Your sample sets the tune for your draft.</figcaption></figure>

## How do you install it in Claude, Claude Code or Codex?

Upload it in Claude, or run a short command. Anthropic says to install skills only from trusted sources, so go through our [8 checks for a skill](/blog/check-agent-skill-before-install/) first.

* **Claude, web or desktop:** [Anthropic's help page](https://support.claude.com/en/articles/12512180-use-skills-in-claude), read 27 Dec 2026, lists skills for Free, Pro, Max, Ultra, Team and Enterprise, with code execution on. On Team and Enterprise an owner can turn uploads off. Download the ZIP linked in the README and upload it under Plugins, or under Customize, then Skills. If that fails, unzip it and zip only the folder `skills/humanizer`: a folder name that doesn't match the skill's name is a common cause, says Anthropic.
* **Claude Code or Codex:** the commands are in the README, under Installation.

Several skills on GitHub share the name. This page is about `blader/humanizer`.

## When should you not use it?

When the exact words matter more than the tone:

* **Legal, medical and safety text.** A small change can alter the meaning.
* **Hiding AI use.** The README says it isn't built to bypass AI detectors. Follow the rules of your school, client or publisher, and say you used AI if they ask.
* **An empty draft.** Put your facts in first: see [what AI slop is](/blog/what-is-ai-slop/).
* **A quick fix.** Our [short prompt with five patterns](/blog/make-chatgpt-sound-more-human/) may be enough.

## For bigger writing jobs

[Munder Difflin](https://harnessmd.com/download?src=humanizer-skill&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Humanizer: [README](https://github.com/blader/humanizer), [releases](https://github.com/blader/humanizer/releases)
* OpenAI, [Skills in ChatGPT](https://help.openai.com/en/articles/20001066-skills-in-chatgpt)

<link rel="stylesheet" href="/blog/assets/media/humanizer-skill/motion.css"><script defer src="/blog/assets/media/humanizer-skill/motion.js"></script>
