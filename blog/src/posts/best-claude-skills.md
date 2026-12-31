---
title: "Best Claude Skills by Job, and a 15 Minute Test for Each"
seoTitle: "Best Claude Skills by Job, With a 15 Minute Test"
description: "The best Claude skills by job: Word, slides, spreadsheets, web pages, video and research, with maker and licence, plus a blind test and a prompt to copy."
date: 2026-12-29
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "best claude skills"
secondaryKeywords: ["claude skills examples", "claude skills list", "how to test a claude skill", "claude skills for work"]
tags: ["Guides", "Claude", "Skills", "creators"]
faq:
  - q: "What are Claude skills?"
    a: "Folders of instructions, scripts and other files that Claude loads when a task fits them. Anthropic's help page, read 27 Dec 2026, says they teach Claude to do specific tasks in a repeatable way."
  - q: "Are Claude skills free?"
    a: "Anthropic's help page, read 27 Dec 2026, says people on Free, Pro, Max and Ultra can switch on example skills and upload their own. But its repository README, for example skills, and its developer docs, for uploads, name paid plans, so look in your own skills list. A skill from someone else can need its own keys or accounts."
  - q: "Where can I find a full Claude skills list?"
    a: "On the skills page in Claude, choose + and then Browse skills. Anthropic's public repository on GitHub had 19 skill folders on 27 Dec 2026."
  - q: "How often should I test a skill again?"
    a: "When the model changes, and when the skill is updated. NVIDIA's paper says a skill's benefit may shrink with a stronger model, because the model needs less help."
  - q: "Can I write my own Claude skill without code?"
    a: "Yes, for simple ones. Anthropic's help page, read 27 Dec 2026, says anyone can create a skill by writing instructions in Markdown. Its skill-creator skill can interview you and write the first draft."
---

Our picks for the best Claude skills start with Anthropic's own for Word, slides and spreadsheets, because they are built into the Claude apps. After those, choose by job from the eight below. Then test each on your own work, with and without the skill. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=best-claude-skills&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

It is for professionals and creators, not only for programmers.

## Which are the best Claude skills for your job?

These eight are our picks: each does one clear job, and its files are public. Purpose and licence are from the makers' own files, read 27 Dec 2026:

| Job | Skill | What it is for | Licence |
| --- | --- | --- | --- |
| Word documents | [docx](https://github.com/anthropics/skills/tree/main/skills/docx), Anthropic | New files, edits, tracked changes, comments | Apache 2.0 |
| Slides | [pptx](https://github.com/anthropics/skills/tree/main/skills/pptx), Anthropic | Decks, templates, speaker notes | Apache 2.0 |
| Spreadsheets | [xlsx](https://github.com/anthropics/skills/tree/main/skills/xlsx), Anthropic | Formulas, charts, cleaning messy tables | Apache 2.0 |
| Proposals | [doc-coauthoring](https://github.com/anthropics/skills/tree/main/skills/doc-coauthoring), Anthropic | Asks questions, drafts by section, then has the text tested on a fresh Claude | No licence file in its folder |
| One look for all files | [theme-factory](https://github.com/anthropics/skills/tree/main/skills/theme-factory), Anthropic | Ten ready themes, or a new one | Apache 2.0 |
| Web pages | [frontend-design](/blog/claude-frontend-design-skill/), Anthropic | A look planned for your subject | Apache 2.0 |
| Video | [HyperFrames](https://github.com/heygen-com/hyperframes), HeyGen | Videos made from HTML in tools such as Claude Code. Needs `Node.js` 22.19 or later and FFmpeg | Apache 2.0 |
| Recent opinion | [last30days](/blog/what-is-last30days-skill/), independent | One brief from recent public posts, videos and news. Some sources need your own key or sign in | MIT |

* **Built into the Claude apps:** the first three. Claude [uses them by itself](https://support.claude.com/en/articles/12512180-use-skills-in-claude) when a request fits and code execution and file creation is on. In Claude Code they sync with a Claude sign in, not with an API key.
* **To switch on:** the next three are example skills. Look in [your skills list](https://claude.ai/customize/skills/yours).
* **From others:** the last two. Read the safety section below first.
* **A trap:** Anthropic's `brand-guidelines` skill applies Anthropic's brand colours, not yours.
* **Sharing a changed copy?** Apache 2.0 requires you to include the licence, keep its notices and mark the files you changed. MIT requires its copyright and licence text. `doc-coauthoring` has no licence file, so ask Anthropic before you republish it.

## How do you test a Claude skill?

Do the same job twice, with and without it, and let someone else pick. Plan about 15 minutes for a short job in Claude on the web or desktop.

1. **Choose a real job** you know well, such as last month's report.
2. **Write three checks** first, each with a yes or no answer. For example: every total matches the source.
3. **Skill on.** Check that it is on in your skills list. Open a new chat. In the "+" menu, turn Memory off, if it is there, before your first message. Note the model, attach the file and paste the prompt. In Claude Code, start a new session instead.
4. **Skill off.** Switch it off in your skills list. For one installed in Claude Code, use `/skills` or `/plugin`. If it has no switch, add "Do not use the [name] skill". Then repeat the rest of step 3 with the same model, file, prompt and answers.
5. **Hide the names.** Save the results as A and B, without the last line of each reply.
6. **Ask a colleague** who doesn't know which is which. They mark the three checks and say which one they would send.

```text
Job: make [what] from the attached file.
Reader: [who], who must decide [what].
Format: [file type, length].
Use only facts from the file. Mark anything you are unsure of.
If you have questions, ask them all at once.
Before you finish, check your work and fix what fails:
1. [check one]
2. [check two]
3. [check three]
Last line: name the skill you used, or write "no skill".
```

If the first run ends with "no skill", start again and add "Use the [name] skill". One pair can be luck, so repeat with two other jobs before you rely on the skill.

<figure class="mg" data-scene="washing"><img src="/blog/assets/media/best-claude-skills/washing.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Two agents work on the same job at two desks, one with a recipe card, labelled skill on, and one without, labelled skill off. A hand shuffles their pages and pegs them on a washing line as A and B. A colleague with a coffee reads both and taps one, with the label picks without knowing. The page turns round and shows the recipe card on its back. Tapping the scene plays it again."><figcaption>Skill on, skill off, then A and B. The colleague picks without knowing.</figcaption></figure>

## Do Claude skills really help?

Often, but not always. In [NVIDIA's paper](https://arxiv.org/abs/2608.20614) of 20 Aug 2026, agents did the same tasks with and without a skill. That gave 947 cases from 58 production skills. The overall score was better in 689, showed no change in 171 and was worse in 87. A third of that score is for process steps a run without the skill may be unable to meet, so it isn't a count of better answers. These are NVIDIA's own figures.

<figure class="mg" data-scene="pegs"><img src="/blog/assets/media/best-claude-skills/pegs.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent on a ladder tips a bucket labelled 947 cases over a tall peg wall. The balls bounce down into three crates. The first fills high, labelled 689 better. The second gets a low layer, labelled 171 no change. The third gets a few, labelled 87 worse. A person picks one ball out of the last crate and looks at it. Tapping the scene plays it again."><figcaption>947 cases: 689 better, 171 no change, 87 worse. NVIDIA's paper, read 27 Dec 2026.</figcaption></figure>

The skills it covered lean towards system access, deployment, platform and data infrastructure. The authors do not claim the same spread for creative skills. So for a deck or a landing page, trust your own test more than this average.

Do you write skills and use a terminal? NVIDIA's [SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator) (Apache 2.0, Python 3.12 to 3.14, support level "Experimental") scores a skill out of 100 without an API key:

```bash
pip install skillevaluator
skillevaluator quality-check ./my-skill
```

That score covers how the skill is written, not its safety or its results. In the paper, scan scores had almost no link to how much a skill helped.

## Is it safe to add a skill from someone else?

Not until you have looked inside. Anthropic's [help page](https://support.claude.com/en/articles/12512180-use-skills-in-claude) names two main risks: text that tricks Claude into actions you did not intend, and your data being sent out. It says to review a skill from a less trusted source, even a colleague, before you enable it. Its [developer docs](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/overview) are stricter: use only your own skills or Anthropic's, and audit any other one thoroughly. Look for:

* **instructions** that don't fit the skill's stated job;
* **scripts**, and any packages they install;
* **outside links** that Claude is told to contact.

If you can't judge the scripts, ask someone who can, or leave the skill off. We list [eight checks for a skill](/blog/check-agent-skill-before-install/). Anthropic's own public skills are for demonstration and education, its README says: test them well before critical work.

<figure class="mg" data-scene="sandwich"><img src="/blog/assets/media/best-claude-skills/sandwich.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A colleague passes a huge sandwich across a desk, labelled someone's skill. The person lifts the top slice and holds up a lamp, with the label look inside first. Between the layers lie a page labelled instructions, a cog labelled scripts and a cable labelled outside links that runs to a wall socket. The person unplugs the cable and leaves the wall switch off. Tapping the scene plays it again."><figcaption>Someone's skill? Look inside first: instructions, scripts, outside links.</figcaption></figure>

## When is a skill not worth it?

When you do the job once, or a short prompt already passes your three checks. If none of the eight fits, Anthropic's [skill-creator](https://github.com/anthropics/skills/tree/main/skills/skill-creator) helps you write your own.

[Munder Difflin](https://harnessmd.com/download?src=best-claude-skills&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. See also [Claude Code skills](/blog/claude-code-skills/) and our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Anthropic: [use skills](https://support.claude.com/en/articles/12512180-use-skills-in-claude), [what are skills](https://support.claude.com/en/articles/12512176-what-are-skills), [public skills repository](https://github.com/anthropics/skills)
* NVIDIA: [paper, version 1](https://arxiv.org/abs/2608.20614), [SkillEvaluator](https://github.com/NVIDIA/SkillEvaluator)
* [HyperFrames](https://github.com/heygen-com/hyperframes), [last30days](https://github.com/mvanhorn/last30days-skill)

<link rel="stylesheet" href="/blog/assets/media/best-claude-skills/motion.css"><script defer src="/blog/assets/media/best-claude-skills/motion.js"></script>
