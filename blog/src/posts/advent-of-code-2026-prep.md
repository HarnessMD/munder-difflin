---
title: "Advent of Code 2026: Get Ready for Day 1 With an AI Agent Team"
seoTitle: "Advent of Code 2026: Start Time, Rules and Setup"
description: "Advent of Code 2026 is live: it started Tuesday, 1 Dec at midnight EST (05:00 UTC). The AI rule, the copy rule, a .gitignore and a setup checklist to copy."
date: 2026-11-29
updated: 2026-12-01
category: use-cases
categoryLabel: Use Cases
type: Technical
primaryKeyword: "advent of code 2026"
secondaryKeywords: ["advent of code start time", "advent of code ai rules", "advent of code private leaderboard", "advent of code setup", "advent of code gitignore input"]
tags: ["Use Cases", "AI Agents", "Human-in-the-Loop", "Automation"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "When does Advent of Code 2026 start?"
    a: "It started on Tuesday, 1 Dec 2026 at midnight EST (05:00 UTC). The about page, checked 1 Dec 2026, says \"The puzzles still start on December 1st\" and that new puzzles open at \"midnight EST/UTC-5\". By our arithmetic that is 05:00 UTC, 10:30 in India and 21:00 on Monday 30 Nov in San Francisco."
  - q: "Can I use AI for Advent of Code?"
    a: "The about page asks \"Should I use AI to solve Advent of Code puzzles?\" and answers \"No.\" It adds: \"If you send a friend to the gym on your behalf, would you expect to get stronger?\" In this post the agents never read puzzle text, never see your input and never write a solution."
  - q: "Can I put my Advent of Code inputs on GitHub?"
    a: "The about page asks you not to: \"If you're posting a code repository somewhere, please don't include parts of Advent of Code like the puzzle text or your inputs.\" Put an inputs folder in your .gitignore and keep it on your computer."
  - q: "How long does Advent of Code 2026 last?"
    a: "Until mid December. The about page says the puzzles \"still start on December 1st\" and \"come out every day (ending mid-December).\" It gives no day count for 2026, so neither do we."
  - q: "Is there still a global leaderboard?"
    a: "No. The about page says \"I removed the global leaderboard.\" Private leaderboards remain, and if you are in one, \"you should ask the people that run them what their expectations are of their members.\""
---

[Advent of Code 2026](https://adventofcode.com/2026) is live. Day 1 opened at midnight EST, 05:00 UTC, on Tuesday, 1 Dec, and the [about page](https://adventofcode.com/2026/about#faq_num_days) says puzzles come out every day until mid December. Set up your repo, alarm and team leaderboard once. Then each day only the puzzle is left, solved by you. Checked 1 Dec 2026.

Do the prep by hand below, or hand the chores around it to [Munder Difflin](https://harnessmd.com/download), free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer.

One rule first. Eric Wastl, who makes Advent of Code, answers "Should I use AI to solve Advent of Code puzzles?" on the [about page](https://adventofcode.com/2026/about#faq_ai) with "No." We agree: the agents below never read puzzle text, see your input or write a solution.

## When does Advent of Code 2026 start?

It started at midnight EST on Tuesday, 1 Dec 2026. New puzzles open at "midnight EST/UTC-5", says the [about page](https://adventofcode.com/2026/about#faq_unlocktime), checked 1 Dec 2026. Rows after the first are our own arithmetic:

| Where | Zone | First puzzle |
|---|---|---|
| New York | EST, UTC-5 | 00:00, Tue 1 Dec |
| London | GMT, same as UTC | 05:00, Tue 1 Dec |
| San Francisco | PST, UTC-8 | 21:00, Mon 30 Nov |
| Berlin | CET, UTC+1 | 06:00, Tue 1 Dec |
| India | IST, UTC+5:30 | 10:30, Tue 1 Dec |

If that hour is bad, the [FAQ](https://adventofcode.com/2026/about#faq_unlocktime) says "If you can't participate at midnight, that's not a problem".

<figure class="mg" data-scene="puzzlebox"><img src="/blog/assets/media/advent-of-code-2026-prep/puzzlebox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A yellow puzzle box sits on a white background with a soft white tag on its front. A sky clock face on the tag turns until it reads 05:00 UTC, then the blue lid slides open and a lilac card that reads Day 1 rises out. Tapping the box closes the lid and the clock runs again."><figcaption>Day 1 opens at 05:00 UTC: adventofcode.com home page, checked 29 Nov 2026.</figcaption></figure>

### How long does Advent of Code 2026 run?

Until mid December. The [about page](https://adventofcode.com/2026/about#faq_num_days) says "puzzles come out every day (ending mid-December)" and gives no day count for 2026, so neither do we.

## What are the Advent of Code 2026 rules?

Six lines on the [about page](https://adventofcode.com/2026/about) matter most, word for word the same on 29 Nov 2026 and 1 Dec 2026:

* **Any language.** Puzzles "can be solved in any programming language you like."
* **No fancy computer.** "every problem has a solution that completes in at most 15 seconds on ten-year-old hardware."
* **[AI](https://adventofcode.com/2026/about#faq_ai).** "Should I use AI to solve Advent of Code puzzles? No."
* **[Copying](https://adventofcode.com/2026/about#faq_copying).** "If you're posting a code repository somewhere, please don't include parts of Advent of Code like the puzzle text or your inputs."
* **[Private leaderboards](https://adventofcode.com/2026/about#faq_private_leaderboard_rules).** "you should ask the people that run them what their expectations are of their members."
* **[No global leaderboard](https://adventofcode.com/2026/about#faq_leaderboard).** "after ten years of Advent of Code, I removed the global leaderboard."

To support it, the about page names sharing it with others, or "directly via [AoC++](https://adventofcode.com/2026/support)."

## What should you do before each day's puzzle?

Six steps, done once, then ready before each day's puzzle:

1. **Pick one language** and read a text file in it.
2. **Make a repo** with one folder per day.
3. **Ignore your inputs in git** before the first commit.
4. **Write a tiny runner** that checks the example first. The about page's tip: "try your solution against the examples given in the puzzle; you should get the same answers."
5. **Set an alarm** for your zone.
6. **Make or join a private leaderboard** and write your team's expectations down.

The examples are "given in the puzzle", so we read the copy rule as covering them too; they go in the ignored inputs folder. Copy this layout:

```
# .gitignore
inputs/

aoc-2026/
  .gitignore
  run.py               example first, then your input
  day01/
    solution.py        def solve(text): your code
    test_solution.py   your own small cases
  inputs/              ignored by git
    day01.txt
    day01.example.txt
    day01.example.answer
```

<figure class="mg" data-scene="ribbon"><img src="/blog/assets/media/advent-of-code-2026-prep/ribbon.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A sky folder labelled inputs sits on a white background next to a mint folder labelled day01. A yellow ribbon wraps the inputs folder and ties a bow, and a soft white tag on the bow flips to read ignored. Tapping the folder unties the ribbon and ties it again."><figcaption>Puzzle text and inputs stay out of public repos: about page, checked 29 Nov 2026.</figcaption></figure>

The runner reads only files you saved yourself:

```python
# run.py   usage: python run.py 1
import sys, importlib
day = f"day{int(sys.argv[1]):02d}"
solve = importlib.import_module(f"{day}.solution").solve
got = str(solve(open(f"inputs/{day}.example.txt").read()))
want = open(f"inputs/{day}.example.answer").read().strip()
if got != want:
    sys.exit(f"example: got {got}, want {want}")
print("example ok, answer:", solve(open(f"inputs/{day}.txt").read()))
```

Then invite your team, expectations included:

```
Advent of Code 2026 is live: a new puzzle every day at 05:00 UTC.
Private leaderboard for us: the join code is pinned in this channel.
Our expectations: solve every puzzle yourself, no AI on the puzzles, any language.
Puzzle text and inputs stay out of public repos.
Share your approach after you have your star. Silly hats optional.
```

The hat is real: the about page says private leaderboard rules might cover "whether you have to wear a silly hat while working."

## What does the agent team do?

Five agents take the chores around the puzzles. You sign in, read, solve and submit. No agent signs in, submits, reads puzzle text or fetches input.

* **Calendar Keeper** messages you before each new day opens, in your zone.
* **Repo Builder** sets up the layout, `.gitignore` and runner above: an empty repo, ready for the next puzzle.
* **Language Coach** writes practice exercises of its own in the language you picked, never Advent of Code puzzles.
* **Code Reviewer** reads only your own code, only after you have your star for that day, and comments on clarity and run time, never on how fast you solved it. It never opens your input or writes the solution. You get notes; your code stays yours, now reviewed.
* **Journal Keeper** drafts a daily note on your approach from what you tell it, with no puzzle text and no input. You edit and post it.

```
Calendar Keeper: Message me at 04:45 UTC every day until the event ends.
Repo Builder: Set up aoc-2026 in Python with day folders, run.py and inputs/ in .gitignore.
Language Coach: Write five small Python exercises on parsing lines and grids. Not Advent of Code puzzles.
Code Reviewer: I have today's star. Read my day03/solution.py and review it for clarity and run time. Do not open inputs/ and do not rewrite it.
Journal Keeper: Draft a short note on my approach today from my notes below. No puzzle text, no input.
```

Our view: the Code Reviewer earns its seat. The [about page](https://adventofcode.com/2026/about#faq_speed) says "speed-solves often look nothing like code that would pass a code review", and a second read is where you learn.

<figure class="mg" data-scene="ornament"><img src="/blog/assets/media/advent-of-code-2026-prep/ornament.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. A lilac ornament hangs from a blue string on a white background, with a soft white tag that reads your code. A yellow star drops onto the top of the ornament, the tag flips to read reviewed and a mint tick appears. Tapping the ornament flips the tag back to your code."><figcaption>Your code gets reviewed after your star, never written for you. The AI answer on the about page is No, checked 29 Nov 2026.</figcaption></figure>

Same split as [overnight AI coding](/blog/overnight-ai-coding-realistic-expectations/): agents take the chores, you keep the judgment. On Claude Code? Read our [Claude Code best practices](/blog/claude-code-best-practices/).

## How do you set this up in Munder Difflin?

Install it and hire the five agents. Start with [how to install and use Munder Difflin](/blog/how-to-install-and-use-munder-difflin/), then [your first hour](/blog/your-first-hour-with-munder-difflin/).

Its [README](https://github.com/HarnessMD/munder-difflin), read 1 Dec 2026, lists "Schedules and webhooks. Triggers start work on their own, on a schedule or when a service calls in," so the Calendar Keeper can remind you each day, and "The office's task board," so each day can be one card.

[harnessmd.com](https://harnessmd.com), read 1 Dec 2026, adds "Close your laptop and a Cloud Office keeps going" and "The free plan lets you use Pro features up to a monthly allowance of work tokens."

We are not connected to Advent of Code; we just like December. More teams: [every agent on our floor](/blog/ai-agent-use-cases-our-office/). For AWS re:Invent, meet our [re:Invent digest team](/blog/aws-reinvent-2026-agent-team/).

Get [Munder Difflin](https://harnessmd.com/download) today and let the Calendar Keeper set your alarm for the next puzzle.

<link rel="stylesheet" href="/blog/assets/media/advent-of-code-2026-prep/motion.css"><script defer src="/blog/assets/media/advent-of-code-2026-prep/motion.js"></script>
