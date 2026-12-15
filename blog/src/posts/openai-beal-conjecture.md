---
title: "OpenAI's Beal Conjecture Preprint: What It Claims (Dec 2026)"
seoTitle: "OpenAI Beal Conjecture Preprint: What It Claims"
description: "On 14 Dec 2026 OpenAI posted a 45 page preprint that claims a proof of Beal's conjecture, plus a Lean proof. What it says and what is still unchecked."
date: 2026-12-15
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "beal conjecture"
secondaryKeywords: ["beal's conjecture", "openai beal conjecture", "beal conjecture proof", "beal conjecture solved", "openai math"]
tags: ["Concepts", "AI Agents"]
faq:
  - q: "Has Beal's conjecture been proved?"
    a: "OpenAI claims so in a preprint dated 14 Dec 2026, and its Lean guide says \"Lean proves Beal's conjecture\". It is a preprint, not a published paper, and OpenAI's Lean catalogue as a whole lists its review status as \"unchecked\". The prize Andrew Beal offers is for a proof that passes peer review, Wikipedia says."
  - q: "What is Beal's conjecture?"
    a: "If A^x + B^y = C^z with positive whole numbers and every exponent x, y and z at least 3, then A, B and C share a prime factor. Wikipedia, read 15 Dec 2026, says Andrew Beal formulated it in 1993 while looking at generalizations of Fermat's Last Theorem."
  - q: "Who wrote OpenAI's Beal conjecture paper?"
    a: "The paper and its citation list the author as OpenAI. The openai/math README says the manuscripts were \"produced by an unnamed internal OpenAI model\". The commit that added the paper was made by Dan Roberts on 15 Dec 2026."
  - q: "Does the Beal paper prove Fermat's Last Theorem?"
    a: "It says it gives a new proof. The abstract reads: \"The case of equal exponents gives a new proof of Fermat's Last Theorem.\" Fermat's Last Theorem already had a proof; the preprint cites Andrew Wiles and a paper by Richard Taylor and Wiles, both from 1995."
  - q: "Is the Beal proof checked in Lean?"
    a: "OpenAI posted a Lean proof and a Comparator challenge that allows only three standard axioms. Its Lean guide says the Lean proof \"differs from the proof in the first paper\", so the Lean files check the statement, not the paper's own argument. The catalogue's review status reads \"unchecked\"."
---

OpenAI says it has proved Beal's conjecture, in a 45 page preprint dated 14 Dec 2026 and posted to its [openai/math](https://github.com/openai/math) repository with a Lean proof. It is a preprint: OpenAI's Lean catalogue, as a whole, lists its review status as "unchecked", and the sources we read report no outside check of it yet. Checked 15 Dec 2026, 16:00 UTC.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=openai-beal-conjecture&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You do not need it to follow this page; its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup. Our [abc conjecture page](/blog/openai-abc-conjecture/) covers the paper from two days earlier.

## What is Beal's conjecture?

A rule about sums of powers. [Wikipedia](https://en.wikipedia.org/wiki/Beal_conjecture), read 15 Dec 2026, states it like this:

> If A^x + B^y = C^z, where A, B, C, x, y, and z are positive integers with x, y, z > 2, then A, B, and C have a common prime factor.

Take 3^3 + 6^3 = 3^5, which is 27 + 216 = 243. It works, and every base is divisible by 3. The conjecture says that is no accident: any such equation with all exponents at least 3 has bases that share a prime. When x, y and z are equal, the preprint notes, the conjecture is equivalent to Fermat's Last Theorem, which it cites to Andrew Wiles and to Richard Taylor and Wiles, both 1995.

Wikipedia says Andrew Beal, a banker and amateur mathematician, formulated it in 1993, and has offered a prize since 1997 for a proof that passes peer review or a counterexample. As of 15 Dec 2026 the article gives the prize as "currently $1 million", held in trust by the American Mathematical Society. The same article now adds: "In December 2026, a manuscript by OpenAI claimed a proof of the conjecture."

<figure class="mg" data-scene="powers"><img src="/blog/assets/media/openai-beal-conjecture/powers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, three soft white cards labelled A to the x, B to the y and C to the z fall in and join into the line A to the x plus B to the y equals C to the z, with a yellow tag that reads x, y, z all 3 or more. Below, an example fills in: 3 cubed plus 6 cubed equals 3 to the fifth, or 27 plus 216 equals 243. Yellow threads tie the bases 3, 6 and 3 to one yellow tag that reads common prime 3. Tap the scene to play the example again."><figcaption>Beal's conjecture: if A^x + B^y = C^z with every exponent above 2, the bases share a prime, per Wikipedia, read 15 Dec 2026.</figcaption></figure>

## What does OpenAI's preprint claim?

A full proof, plus three side results. The [paper](https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf), titled "Beal's conjecture and primes of order three", opens its abstract with "We prove Beal's conjecture." It adds that "The case of equal exponents gives a new proof of Fermat's Last Theorem", and that it solves the Nagell Ljunggren equation in positive integers and the signed Catalan equation over the rationals.

| Item | What the repository shows |
|---|---|
| Date | Paper dated December 14, 2026; commit "Add December 14 mathematics manuscripts and Lean formalizations" at 07:37 UTC on 15 Dec 2026, by Dan Roberts |
| Credit line | Author: OpenAI. The README says the manuscripts were "produced by an unnamed internal OpenAI model" |
| Length | 45 pages, nine sections, 43 references |
| What it proves | Theorem 1.1, Beal's conjecture; a new proof of Fermat's Last Theorem; the Nagell Ljunggren and signed Catalan equations |
| Companions | Three more manuscripts posted the same day, in a family called "Beal's conjecture and powerful progressions" |
| Lean | A Comparator challenge, `Beal.lean`, that allows three standard axioms; catalogue review status "unchecked" |

How does it get there? The paper splits the problem in two, as we read its outline. If at most one exponent equals 3, its bounds force any counterexample below 2^57, "within reach of a short exhaustive computation". The hard case is two cubes, which the paper handles by factoring over the Eisenstein integers, a number system built on a complex cube root of 1. A [computational supplement](https://github.com/openai/math/tree/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/verification) reproduces the finite searches.

<figure class="mg" data-scene="split"><img src="/blog/assets/media/openai-beal-conjecture/split.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow ball under a sign that reads a counterexample rolls to a fork. The blue lane, at most one exponent is 3, ends at a box that reads bound M less than 2 to the 57, then a finite search. The lilac lane, two cubes, ends at a hexagon that reads Eisenstein integers. Each lane ends with a mint tick that reads ruled out, the paper says. Tap the scene to send the ball down the other lane."><figcaption>The paper's two routes, as we read its outline: a bound and a finite search, or the Eisenstein integers for two cubes.</figcaption></figure>

## Is the Beal proof checked in Lean?

There is a Lean proof, and OpenAI's Lean catalogue as a whole lists its review status as "unchecked". OpenAI's [Lean guide for this family](https://github.com/openai/math/blob/main/lean/docs/385.md) says "Lean proves Beal's conjecture" and that, for equal exponents, it gives Fermat's Last Theorem. The [Comparator challenge](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/Beal.lean) states the target with a `sorry` placeholder, and its config allows only propext, Quot.sound and Classical.choice. The statement file carries a copyright line for "The Formal Conjectures Authors" and the note "This file was modified."

One detail matters. The guide says "The Lean proof of Beal's conjecture differs from the proof in the first paper". So a passing Lean check would confirm the statement, not the 45 page argument. The [formalization catalogue](https://github.com/openai/math/blob/main/lean/formalization.yaml) gives the whole repository the scope "Partial progress." and the review status "unchecked".

<figure class="mg" data-scene="comparator"><img src="/blog/assets/media/openai-beal-conjecture/comparator.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a card that reads Beal.lean, the statement, and a card that reads GCD.lean, the proof, slide into a yellow arch labelled Comparator. A yellow bar scans them, then three beads light mint: propext, Quot.sound and Classical.choice, the allowed axioms. Beside the arch, a sky badge stays and reads catalogue review: unchecked. Tap the scene to run the check again."><figcaption>OpenAI's Comparator target for Beal allows three standard axioms; the catalogue's review status reads "unchecked", 15 Dec 2026.</figcaption></figure>

## How does it fit the earlier openai/math preprints?

It is the latest in a run of big claims. The repository's [history page](https://github.com/openai/math/blob/main/history.md) lists 24 Nov 2026 (tensor geometry, with a matrix multiplication result), 4 Dec (exotic four spheres) and 12 Dec, when twelve manuscripts arrived, among them an [explicit abc bound](/blog/openai-abc-conjecture/) and the [extended Riemann hypothesis](/blog/openai-extended-riemann-hypothesis-lean/), whose Lean proof has since passed outside checks. The 14 Dec entry says the four new manuscripts "prove Beal's conjecture, giving a new proof of Fermat's Last Theorem".

The two newest papers touch. The Beal paper notes that the abc paper's bound would give a limit "far beyond the range of exhaustive search", then says: "Our proof is independent of this estimate."

<figure class="mg" data-scene="timeline"><img src="/blog/assets/media/openai-beal-conjecture/timeline.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, four pins drop in order onto a line under the heading openai/math preprints: 24 Nov, tensors and matrix multiplication; 4 Dec, exotic four spheres; 12 Dec, abc, Riemann for number fields; and 14 Dec, Beal conjecture, the last pin yellow and larger. Tap the scene or press Enter to step through the pins one by one."><figcaption>Four openai/math releases from 24 Nov to 14 Dec 2026, per the repository's history page.</figcaption></figure>

The README asks for caution. It calls the manuscripts "raw research data, rather than polished academic papers", warns that "Some of the unformalized results could have issues", and, read on 15 Dec 2026, says about 42% of top line results are formalized. The history page records that on 7 Oct 2026 OpenAI withdrew three manuscripts after "a sign error". On [Hacker News](https://news.ycombinator.com/item?id=50902382) the paper sat at 114 points at 16:06 UTC on 15 Dec.

## What does it mean for people who use AI agents for research?

Our view: ask for work that something else can check. Here a model wrote the argument, a separate Lean proof can be run by anyone, and experts still have to read the paper. The Lean guide's note that the two proofs differ is the useful lesson: a passing check tells you the statement holds, so read the statement before you trust the check.

The same split works in everyday agent work. Have one agent produce the result and another, or a test, verify it, the way our [Riemann Hypothesis page](/blog/riemann-hypothesis-ai-proof/) describes for the proof made with Claude. To run agents like that on your own machine, [download Munder Difflin](https://harnessmd.com/download?src=openai-beal-conjecture&cta=end).

## Sources

Opened 15 Dec 2026, 16:00 UTC: the [Beal paper](https://github.com/openai/math/blob/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026/paper.pdf), [its page](https://github.com/openai/math/tree/main/preprints/Beals-conjecture-and-primes-of-order-three-December-14-2026) and LaTeX source, the [openai/math README](https://github.com/openai/math#readme), its [history page](https://github.com/openai/math/blob/main/history.md), the [Lean guide](https://github.com/openai/math/blob/main/lean/docs/385.md), the [Comparator challenge](https://github.com/openai/math/blob/main/lean/ComparatorChallenges/Beal.lean), the [formalization catalogue](https://github.com/openai/math/blob/main/lean/formalization.yaml), [Wikipedia](https://en.wikipedia.org/wiki/Beal_conjecture) and [Hacker News](https://news.ycombinator.com/item?id=50902382).

<link rel="stylesheet" href="/blog/assets/media/openai-beal-conjecture/motion.css"><script defer src="/blog/assets/media/openai-beal-conjecture/motion.js"></script>
