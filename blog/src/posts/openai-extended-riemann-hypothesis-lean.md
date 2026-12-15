---
title: "OpenAI's Extended Riemann Hypothesis Proof Passes Lean Checks"
seoTitle: "OpenAI Extended Riemann Hypothesis Proof: Lean Checks"
description: "Two outside checks say OpenAI's Lean proof of the extended Riemann hypothesis compiles with three standard axioms. What that means and what is still open."
date: 2026-12-13
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "extended riemann hypothesis"
secondaryKeywords: ["openai riemann hypothesis", "extended riemann hypothesis proof", "erh lean", "riemann hypothesis lean proof", "openai math"]
tags: ["Concepts", "AI Agents"]
faq:
  - q: "Has OpenAI proved the extended Riemann hypothesis?"
    a: "OpenAI posted a manuscript and a Lean proof on 12 Dec 2026. Two outside checks, by Andrew V. Sutherland at MIT and by Michael Rubinstein, report that the Lean proof compiles and proves the statements in OpenAI's challenge files using only three standard axioms. The MIT page says whether those statements say what the papers claim is \"a separate question, not settled by these checks.\" OpenAI's Lean catalogue as a whole lists its review status as \"unchecked\"."
  - q: "What does passes Lean checks mean here?"
    a: "Three things. The solution builds with 0 errors. Every main theorem depends on exactly propext, Classical.choice and Quot.sound. And the comparator tool, run with several independent proof checkers, confirmed the proof proves the exact statements in OpenAI's challenge files, printing \"Your solution is okay!\"."
  - q: "Why does the MIT page list 5 sorry warnings?"
    a: "The sorry marks sit in OpenAI's challenge files, where each one stands for a proof to be supplied. Michael Rubinstein's check says sorry \"occurs only in the two challenge files\". The solution modules that prove them passed the axiom check."
  - q: "What is the extended Riemann hypothesis?"
    a: "OpenAI's Lean file states it as: for every number field K, all zeros of the Dedekind zeta function in the critical strip 0 < Re s < 1 have real part 1/2. OpenAI's history page says \"The case of the rational numbers gives the Riemann hypothesis.\""
  - q: "Who wrote OpenAI's extended Riemann hypothesis paper?"
    a: "The openai/math README says its manuscripts were produced \"by an unnamed internal OpenAI model\". The Lean catalogue lists the paper's author as OpenAI."
---

On 12 Dec 2026 OpenAI posted a [manuscript](https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf) on the extended Riemann hypothesis with a Lean proof, and [a verification page at MIT](https://math.mit.edu/~drew/erh/) reported "Current state: all pass." So the formal proof compiles and proves OpenAI's Lean statements. Whether those statements match the paper is "a separate question, not settled by these checks." Checked 13 Dec 2026, 07:30 UTC.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=openai-extended-riemann-hypothesis-lean&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You do not need it to follow this page; its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup. Our [abc conjecture page](/blog/openai-abc-conjecture/) covers a sister paper from the same release, and our [Riemann Hypothesis proof page](/blog/riemann-hypothesis-ai-proof/) covers the earlier proof made with Claude.

## What did OpenAI post on 12 Dec 2026?

One paper in a batch of twelve. The [history page](https://github.com/openai/math/blob/main/history.md) of the [openai/math](https://github.com/openai/math) repository, in its December 12, 2026 entry, lists family 384 and says: "For every number field, the nontrivial zeros of its Dedekind zeta function lie on the critical line. The case of the rational numbers gives the Riemann hypothesis." The [catalogue](https://github.com/openai/math/blob/main/CONTENTS.md#family-384) adds that the same holds "for Dirichlet L-functions and for finite-order Hecke L-functions over any number field."

The [README](https://github.com/openai/math#readme) says the manuscripts were produced "by an unnamed internal OpenAI model" and that "Some of the unformalized results could have issues", a line about results without Lean proofs. The same history entry notes that on 7 Dec 2026 Levent Alpöge announced that they and a colleague had used Claude to obtain results on several of these problems, family 384 among them.

## What is the extended Riemann hypothesis?

A wider version of the Riemann hypothesis, often shortened to ERH. OpenAI's [Lean challenge file](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean) states it this way: "for every number field K, all zeros of the Dedekind zeta function ζ_K in the critical strip 0 < Re s < 1 have real part 1/2." A number field is a finite extension of the rational numbers, and each one has its own zeta function. The classical case is the rational numbers themselves.

The same file states the classical Riemann hypothesis, using Mathlib's own definition, and the generalized Riemann hypothesis for primitive Dirichlet characters. OpenAI's [Lean scope note](https://github.com/openai/math/blob/main/lean/docs/384.md) says Lean proves all three.

<figure class="mg" data-scene="strip"><img src="/blog/assets/media/openai-extended-riemann-hypothesis-lean/strip.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a tall lilac band labelled critical strip stands between two ink lines marked 0 and 1. A yellow dashed line runs down its middle, marked 1/2. Blue dots fall into the band and each one snaps onto the yellow line. Tap the band to drop the dots again."><figcaption>The claim: every zero in the critical strip, between 0 and 1, sits on the line where the real part is 1/2.</figcaption></figure>

## Who checked the Lean proof, and with what?

Two checks outside OpenAI, each run on its own machine. The [MIT page](https://math.mit.edu/~drew/erh/) sits on the home page of [Andrew V. Sutherland](https://math.mit.edu/~drew/), a senior research scientist in MIT's mathematics department. It checked OpenAI's code at commit 0a7d702ba75d with Lean v4.34.1: 1,081 modules and 199,784 lines of Lean, "on top of Mathlib and nothing else." The checks ran on a 192 core machine, and "Every step that runs code from the proof runs in a sandbox without network access."

The page lists every tool. Lean's kernel and lean4lean each replayed 2008 of 2008 modules, a count that includes the abc proof built alongside. Five independent checkers, the Lean kernel, its paranoid build, nanoda, con-leche and con-ron, each accepted the exported proof: five checkers pass. OpenAI's settings switch nanoda off; the page ran it "regardless". Lake comparator then confirmed the proof proves the challenge file and printed "Your solution is okay!" after 13 min 11 s. One check could not run: a newer lean4lean "cannot read exports of Lean v4.34".

A [second check](https://mrubinst.github.io/openai-erh-lean-check/) by Michael Rubinstein reports the same result: "No check failed." It found sorry, the Lean mark for a missing proof, only "in the two challenge files, where it stands for the proofs to be supplied." That answers a question asked on [Hacker News](https://news.ycombinator.com/item?id=50870672), where the MIT page had 321 points and 171 comments at 07:30 UTC on 13 Dec.

<figure class="mg" data-scene="checkers"><img src="/blog/assets/media/openai-extended-riemann-hypothesis-lean/checkers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white card labelled proof slides along a blue rail under five sky stamps. Each stamp presses down in turn and leaves a mint tick. A yellow tag then reads five checkers pass, and a lilac chip reads three axioms. Tap the rail to run the card again."><figcaption>Five checkers pass on the exported proof, which uses three axioms, the MIT page says.</figcaption></figure>

## What does passes Lean checks mean?

Three precise things, per the two pages:

1. **It compiles.** The sandboxed build had "0 errors, 0 panics".
2. **Only standard axioms.** "5 of 5 theorems depend on exactly propext, Classical.choice, Quot.sound", the three axioms OpenAI's own settings allow.
3. **The statement matches the challenge file.** The comparator checks that the proof proves exactly the statement in OpenAI's challenge file and uses no axiom beyond those three.

What it does not mean: that the statement says what the paper says. The MIT page is blunt: the statements checked are those in OpenAI's challenge files, and "whether they say what the papers claim is a separate question, not settled by these checks." The Rubinstein page reports reading the statements "by hand" and marks "The theorem statements say what they should" as done.

## What is still unchecked?

Two things, as we read the pages. First, the fit between the Lean statements and the papers. One Hacker News comment called that "the more important part". Second, expert reading of the paper itself. The README calls the collection "raw research data, rather than polished academic papers." OpenAI's [Lean catalogue](https://github.com/openai/math/blob/main/lean/formalization.yaml) as a whole lists its review status as "unchecked".

<figure class="mg" data-scene="clipboard"><img src="/blog/assets/media/openai-extended-riemann-hypothesis-lean/clipboard.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white clipboard with a lilac clip shows rows. The top two rows, Lean proof compiles and three axioms only, each get a mint tick. The last two rows, statement fits paper and read by experts, each get a sky circle and a yellow tag that reads open. Tap the clipboard to run the rows again."><figcaption>Lean proof compiles and three axioms only: done. Statement fits paper and read by experts: still open.</figcaption></figure>

So the scorecard today: Lean proof compiles, yes; three axioms only, yes; statement fits paper, still open on the MIT page's terms; read by experts, still open. Our view: two independent runs with every checker is strong evidence the formal proof is valid. The statement question is for number theorists.

## What does it mean for AI agents?

Our view: this is the clearest case yet of the split we described on the [Riemann Hypothesis proof page](/blog/riemann-hypothesis-ai-proof/). A long model run does the work; independent machines check it; people judge whether the right question was asked. We think that split is worth copying in everyday agent work, from reports to code. For long running jobs, see [Claude Code automation while you sleep](/blog/claude-code-automation-while-you-sleep/) or [download Munder Difflin](https://harnessmd.com/download?src=openai-extended-riemann-hypothesis-lean&cta=end).

## Sources

Opened 13 Dec 2026, about 07:30 UTC: the [MIT verification page](https://math.mit.edu/~drew/erh/), [Michael Rubinstein's check](https://mrubinst.github.io/openai-erh-lean-check/), [Hacker News](https://news.ycombinator.com/item?id=50870672), the [ERH paper](https://github.com/openai/math/blob/main/preprints/The-extended-Riemann-hypothesis-for-Dedekind-zeta-functions-December-11-2026/paper.pdf), the [openai/math README](https://github.com/openai/math#readme), its [history page](https://github.com/openai/math/blob/main/history.md), [CONTENTS.md](https://github.com/openai/math/blob/main/CONTENTS.md#family-384), the [Lean catalogue](https://github.com/openai/math/blob/main/lean/formalization.yaml), the [Lean scope note](https://github.com/openai/math/blob/main/lean/docs/384.md) and the [challenge file](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/ExtendedRiemannHypothesis.lean).

<link rel="stylesheet" href="/blog/assets/media/openai-extended-riemann-hypothesis-lean/motion.css"><script defer src="/blog/assets/media/openai-extended-riemann-hypothesis-lean/motion.js"></script>
