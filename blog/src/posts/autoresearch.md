---
title: "Autoresearch: What the Loop Does, and Whether It Fits Your Job"
seoTitle: "Autoresearch Explained: Does the Loop Fit Your Job?"
description: "Autoresearch in plain words: an agent changes one thing, reads one score, keeps or undoes it. Which jobs fit, a brief to copy, and how the loop fools you."
date: 2027-01-02
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "autoresearch"
secondaryKeywords: ["karpathy autoresearch", "autoresearch github", "auto research ai"]
tags: ["Concepts", "AI Agents", "Automation", "founders"]
faq:
  - q: "Is autoresearch the same as deep research?"
    a: "No. A deep research tool reads web pages and writes a report. Autoresearch changes one file, measures the result and keeps or undoes the change."
  - q: "Who made autoresearch?"
    a: "Andrej Karpathy put the repository on GitHub in March 2026. Its README, read 27 Dec 2026, describes an agent that experiments overnight on a small language model."
  - q: "Do I need a graphics card for autoresearch?"
    a: "For Karpathy's own version, yes: the README, read 27 Dec 2026, asks for a single NVIDIA GPU. It links to forks for macOS, Windows and AMD. The same loop on a spreadsheet script needs none."
  - q: "What licence does autoresearch have?"
    a: "The README ends with the word MIT. On 27 Dec 2026 GitHub's own licence field for the repository was empty. If your company needs certainty, ask your lawyer before you build on the code."
  - q: "How many tries should I allow?"
    a: "Our rule of thumb: 20 for the first run. Read the log, then decide. More tries also mean more chances to win by luck."
---

Autoresearch is a public repository by Andrej Karpathy in which an AI agent changes one file, runs it for five minutes, reads one score, then keeps or undoes the change, over and over. It doesn't search the web for you. For founders and professionals with a job that has a score: does the loop fit it? Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=autoresearch&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is autoresearch?

It is a loop with four fixed parts. In [Karpathy's repository](https://github.com/karpathy/autoresearch), read 27 Dec 2026, they are:

* **One thing to change.** The agent edits `train.py`, the code that trains a small language model, and no other file.
* **One score.** How well the model predicts text held back for the check. The script that works it out, `prepare.py`, is off limits.
* **One fixed time.** Each run gets five minutes of training.
* **Keep or undo.** A better score stays. Anything else goes back.

The person writes only the instructions, in `program.md`.

## What brief sets up a small loop?

This one, for an agent that can change files and run a script on your computer, such as Claude Code or Codex. Make a new folder with copies of three things: the file to improve, a script that prints the score, and the examples it is scored on.

```text
You run a small improvement loop in this folder. Work only here.

Goal: make the number from [score.py] go [up / down].
You may change one file: [rules.txt].
Never change the score script or the examples. Don't write a rule
that fits just one example.

First: read everything, tell me how the score works and how someone
could cheat it. Run the score three times without a change and note
how much it moves by itself. Then wait for my yes.

Each try:
1. Write one line in log.csv: number, idea.
2. Save a copy of the file in versions/, named after the try.
3. Change one thing. Run the score once.
4. Keep the change only if the score improves by more than it moves
   by itself. If not, put back the copy from step 2.
5. Add the score and "kept" or "undone" to the line.

Stop after [20] tries or [60] minutes, whichever comes first, or if
the same error comes twice.
Ask me before anything outside this folder. Don't install, delete,
send, buy or publish anything, and don't use the internet.

At the end: show the log, the best version and what changed, in plain
words. Say which gains may be luck. I replace the original myself.
```

A brief is a request, not a lock. Keep the agent's permission prompts on, and at the end compare the score script and the examples with your own copies.

<figure class="mg" data-scene="marble"><img src="/blog/assets/media/autoresearch/marble.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A blue marble rolls down five wooden rails and stops a clock. An agent tilts one rail, labelled one change, reads the clock, labelled one score, and turns the rail back when the marble is slower. The next change is faster, so it pins the rail down, labelled keep or undo. Tapping the scene plays it again."><figcaption>One change, one score, keep or undo.</figcaption></figure>

## Which jobs fit the loop?

Those where a script can read the score, a try is cheap, and undo is easy. An engineer at [Shopify](https://shopify.engineering/autoresearch) (15 Apr 2026) used the idea on the build time of Polaris, code that other builds there depend on: 19.1 seconds at the start, then 65% faster, by the engineer's own account. The loop also came up with "ugly hacks", such as removing a lot of files. The engineer then threw the hacks away and kept the rest. The post gives no figure for what was left.

| Your job | The score | Does it fit? |
| --- | --- | --- |
| A report script that takes 20 minutes | Seconds, with the same result as before | Yes |
| Rules that sort incoming email | Share right on 60 emails you sorted | Yes, with a second set |
| A forecast formula | Error on past months | With care: it is easy to fool |
| Ads, prices, subject lines | What customers do | No: each try reaches customers |
| A logo, an apology, a brand voice | A person has to feel it | No |

<figure class="mg" data-scene="mailbox"><img src="/blog/assets/media/autoresearch/mailbox.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On the left an agent throws a paper dart at a hoop, picks it up and throws again, labelled easy to undo. On the right another agent has dropped letters into a mailbox, spots a mistake and fishes for them with a rod, while a letter carrier walks off with the bag, labelled reaches customers. Tapping the scene plays it again."><figcaption>Easy to undo fits. A try that reaches customers does not.</figcaption></figure>

If you already have three good ideas, try them by hand first. You may not need a loop.

## How does a loop like this fool you?

It learns the test. A loop keeps whatever scores better, and some of that is luck. The chart in Karpathy's README shows 83 tries, 15 of them kept. The last gain is only a new random seed, the number that sets the starting luck. In the [report of a later run](https://github.com/karpathy/autoresearch/discussions/43), written by the agent itself, that seed "didn't help here" and another early gain became a small loss, perhaps because of other changes.

The effect shows even with nothing to find. On 27 Dec 2026 Claude Opus 5.6 wrote and ran a tiny loop for this page: 40 made up sales leads, 12 yes or no facts about each, and a coin flip for who bought. A script changed one rule at a time, at random, and kept what scored better. After 100 tries, on average over 1,000 runs:

* **Leads it could see:** right answers rose from 50% to 69%.
* **Leads it never saw,** another 40: 50%, the same as a coin.

<figure class="mg" data-scene="eyechart"><img src="/blog/assets/media/autoresearch/eyechart.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent reads an eye chart again and again until it can do it with its eyes shut, and a counter climbs from 50% to 69%, labelled leads it could see. The optician pulls the chart up, another one hangs behind it, labelled leads it never saw, and the counter falls to 50%. Tapping the scene plays it again."><figcaption>69% on the leads it could see, 50% on the leads it never saw.</figcaption></figure>

So hold back a second set. Keep it outside the folder and score it yourself, once, at the end. If the gain is gone there, it was probably luck. More on checks: [how to measure an agent's reliability](/blog/evaluating-ai-agent-reliability/).

## What does it cost in time and tokens?

As much as you allow, so set the limit first. Karpathy's README expects about 12 tries an hour, about 100 in a night. The later run made 126 tries in around 10.5 hours on one NVIDIA H100 and kept 23. Every try also uses the agent's tokens. [NVIDIA's guide](https://developer.nvidia.com/blog/how-to-run-an-autoresearch-workflow-with-rl-agent-skills-and-nvidia-nemo/) (14 Jul 2026) advises a time limit, a budget of GPU hours or a maximum number of experiments.

Don't copy two things. The README tells you to disable all permissions for the agent, and `program.md` tells the agent never to stop. On your work computer, keep the permission prompts and the stop rule. [Humans in the loop](/blog/human-in-the-loop-ai-agents/) covers which steps should wait for your yes.

[Munder Difflin](https://harnessmd.com/download?src=autoresearch&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026:

* [autoresearch README](https://github.com/karpathy/autoresearch), its [`program.md`](https://github.com/karpathy/autoresearch/blob/master/program.md) and the [report of the later run](https://github.com/karpathy/autoresearch/discussions/43)
* [Shopify Engineering](https://shopify.engineering/autoresearch) and [NVIDIA's developer blog](https://developer.nvidia.com/blog/how-to-run-an-autoresearch-workflow-with-rl-agent-skills-and-nvidia-nemo/)

<link rel="stylesheet" href="/blog/assets/media/autoresearch/motion.css"><script defer src="/blog/assets/media/autoresearch/motion.js"></script>
