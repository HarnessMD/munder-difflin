---
title: "OpenAI's abc Conjecture Paper: What It Claims (Dec 2026)"
seoTitle: "OpenAI abc Conjecture Paper: What It Claims"
description: "On 12 Dec 2026 OpenAI posted an abc conjecture manuscript written by an unnamed internal model. What it claims, what Lean covers and what experts must check."
date: 2026-12-13
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "abc conjecture"
secondaryKeywords: ["openai abc conjecture", "abc conjecture proof", "openai math", "abc conjecture lean", "abc conjecture ai"]
tags: ["Concepts", "AI Agents"]
faq:
  - q: "Has the abc conjecture been proved?"
    a: "Not by any accepted standard yet. On 12 Dec 2026 OpenAI posted a manuscript, written by an unnamed internal model, that claims a proof and an explicit bound. OpenAI's README calls its manuscripts \"raw research data, rather than polished academic papers\" and says \"Some of the unformalized results could have issues.\" Mathematicians have not yet reported a review of this one."
  - q: "What does OpenAI's abc paper claim?"
    a: "For coprime positive integers with a + b = c, it claims an explicit upper bound for c compared with rad(abc), the product of the distinct primes dividing abc. Its Theorem A says c is at most the larger of rad(abc) to the power 1 + ε and a threshold that depends only on ε, a tower of six powers of 2 on top of 10^15 times N."
  - q: "Is the abc result formalized in Lean?"
    a: "OpenAI's formalization catalogue lists Lean theorems for it under main results, with the catalogue's scope line for the whole repository reading \"Partial progress.\" They cover the classical statement and the explicit bound, set to be checked with Lean's Comparator tool against three standard axioms. The catalogue's review status reads \"unchecked\"."
  - q: "Who wrote OpenAI's abc conjecture paper?"
    a: "The README says the manuscripts were \"produced by an unnamed internal OpenAI model\". The paper's citation lists the author as OpenAI. OpenAI says it defers \"to the math community completely on matters of credit, precedence, and concurrent work.\""
  - q: "What is the abc conjecture?"
    a: "A question about three whole numbers with a + b = c and no shared factor. It says c can only rarely be much bigger than the product of the distinct primes dividing a, b and c. Wikipedia says it arose from a 1985 discussion of Joseph Oesterlé and David Masser."
---

On 12 Dec 2026 OpenAI added a manuscript titled [The abc conjecture](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) to its [openai/math](https://github.com/openai/math) repository, written by an unnamed internal model. It claims an explicit bound for abc triples. OpenAI's own Lean catalogue lists its review status as "unchecked", so it is a claim, not an accepted proof. Checked 12 Dec 2026, 21:00 UTC.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=openai-abc-conjecture&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You do not need it to follow this page; its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup. Our [Riemann Hypothesis proof page](/blog/riemann-hypothesis-ai-proof/) covers the last big AI math claim.

## What did OpenAI post on 12 Dec 2026?

Twelve new manuscripts. The repository's [history page](https://github.com/openai/math/blob/main/history.md), in its December 12, 2026 entry, says "We have added a total of twelve new manuscripts." They include Schanuel's conjecture, the Mumford Tate conjecture for abelian varieties, the extended Riemann hypothesis for Dedekind zeta functions (its Lean proof has since [passed outside checks](/blog/openai-extended-riemann-hypothesis-lean/)), and three Diophantine papers that "give an explicit bound for integer triples in the abc conjecture" and related results. The commit that added them is timed 16:59 UTC on 12 Dec 2026.

The [README](https://github.com/openai/math#readme) says the repository "contains mathematical manuscripts and supporting proof artifacts produced by an unnamed internal OpenAI model." It now lists "748 manuscripts organized into 379 families" and says "This collection includes results at different stages of verification." On average, each result "used three hours of ChatGPT Pro thinking compute", out of "approximately 4,000 problems" posed.

The same history entry adds that on 7 Dec 2026 Levent Alpöge and a colleague announced that they "had used Claude to obtain results on several of the problems treated here", the abc family among them.

## What is the abc conjecture?

The concepts first. Take three whole numbers with a + b = c that share no factor. Multiply the distinct primes that divide a, b and c; mathematicians call that number rad(abc). The conjecture says c can only rarely be much bigger than rad(abc).

[Wikipedia](https://en.wikipedia.org/wiki/Abc_conjecture), read 12 Dec 2026, says it arose from a 1985 discussion of Joseph Oesterlé and David Masser, and quotes Dorian Goldfeld calling it "the most important unsolved problem in Diophantine analysis". It also says Shinichi Mochizuki claimed a proof in 2012, but "the conjecture is still regarded as unproven by the mainstream mathematical community." In 2018, it says, Peter Scholze and Jakob Stix wrote a report asserting an error in the logic of that proof.

<figure class="mg" data-scene="blocks"><img src="/blog/assets/media/openai-abc-conjecture/blocks.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a blue block labelled a and a lilac block labelled b slide along a soft white shelf and join into one sky block labelled c. A yellow tag drops below and reads a + b = c. Tap the blocks to slide them together again."><figcaption>The abc conjecture is about coprime whole numbers with a + b = c, Wikipedia says, read 12 Dec 2026.</figcaption></figure>

## What does the manuscript claim, in plain words?

A fixed, written down limit. The [paper's abstract](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) says: "For coprime positive integers a, b, c with a + b = c we give an explicit upper bound for c/rad(abc)^(1+ε) for each real ε > 0".

Its Theorem A, "Effective abc", says c is at most the larger of two numbers: rad(abc) to the power 1 + ε, or a threshold built as a tower of six powers of 2 on top of 10^15 times N, where N is 1 plus the ceiling of 1/ε. That threshold is enormous, but it is explicit. Beyond it, every triple obeys the conjecture's inequality with no extra constant. The paper adds that for rational ε "the least possible" constant "is computable".

The abstract also claims "An independent proof of the abc conjecture" by a counting argument, and "the abc conjecture over every fixed number field." The explicit bound leans on a companion paper, [Vojta's conjecture and strong Bombieri Lang](https://github.com/openai/math/blob/main/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/paper.pdf), posted the same day.

<figure class="mg" data-scene="tower"><img src="/blog/assets/media/openai-abc-conjecture/tower.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, six yellow blocks drop one by one into a tall tower, each block labelled 2. A mint flag pops up on top and reads explicit bound. Tap the tower to stack it again."><figcaption>The Theorem A threshold is a tower of six powers of 2, an explicit bound, the paper posted 12 Dec 2026 says.</figcaption></figure>

## Is the abc result formalized in Lean?

OpenAI's own catalogue says so, though its review status reads "unchecked". The [formalization catalogue](https://github.com/openai/math/blob/main/lean/formalization.yaml), whose scope line for the whole repository reads "Partial progress.", lists under main results three theorems for the classical statement. One, `OAI.NumberTheory.ABC.abc`, states that for every ε > 0 only finitely many triples have c > rad(abc)^(1+ε). Six more cover the explicit bound, the cutoff and computing the best constant, and the Lean notes say Lean also proves abc over every number field.

The [Lean notes for this family](https://github.com/openai/math/blob/main/lean/docs/383.md) say: "For every real ε>0, Lean gives an explicit bound". Each set is meant to be run through [Comparator](https://github.com/leanprover/comparator), a Lean tool that checks code proves exactly a given statement, with only three standard axioms allowed: propext, Quot.sound and Classical.choice. The statement file says it was adapted from "The Formal Conjectures Authors" and that "This file was modified."

On [Hacker News](https://news.ycombinator.com/item?id=50867875), where the paper had 338 points and 329 comments at 21:00 UTC on 12 Dec, one early comment said it "Doesn't seem like it has a lean translation"; another linked the Lean notes above.

## What would mathematicians need to check?

Four things, as we read the pages:

1. **The paper.** It is a long argument written by a model. The README says "Some of the unformalized results could have issues."
2. **The statement.** That the Lean statement says what the abc conjecture says, since the file was modified from its source.
3. **The build.** That the Lean library compiles and Comparator passes when people outside OpenAI run it.
4. **The companions.** The explicit bound depends on the Vojta paper, which needs the same checks.

Our view: caution is earned. The history page's 7 Oct 2026 entry says OpenAI withdrew three manuscripts because "a sign error invalidates a stabilization-trace cancellation argument". OpenAI calls the collection "raw research data, rather than polished academic papers" and writes: "We defer to the math community completely on matters of credit, precedence, and concurrent work."

<figure class="mg" data-scene="clipboard"><img src="/blog/assets/media/openai-abc-conjecture/clipboard.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white clipboard with a lilac clip shows three rows. The first row, Lean files posted, gets a mint tick. The second row, statement checked, and the third row, read by mathematicians, each get a sky circle and a yellow tag that reads open. Tap the clipboard to run the rows again."><figcaption>Lean files posted on 12 Dec 2026; statement checked and read by mathematicians still open.</figcaption></figure>

So the status of OpenAI's abc conjecture paper today: a claimed explicit bound, posted 12 Dec 2026. Lean files posted; statement checked by outsiders, still open; read by mathematicians, still open. The paper is awaiting expert review. On 14 Dec 2026 OpenAI followed with a [Beal's conjecture preprint](/blog/openai-beal-conjecture/) that cites this bound and says its own proof does not depend on it.

## What does it mean for AI agents?

Our view: the pattern matches the [Riemann Hypothesis proof](/blog/riemann-hypothesis-ai-proof/) with Claude. A long model run produces the work, and machine checks plus expert reading decide whether it stands. We think that split, long agent work paired with an independent check, is worth copying in ordinary work too. For long running agent jobs, see [Claude Code automation while you sleep](/blog/claude-code-automation-while-you-sleep/) or [download Munder Difflin](https://harnessmd.com/download?src=openai-abc-conjecture&cta=end).

## Sources

Opened 12 Dec 2026, about 21:00 UTC: the [openai/math README](https://github.com/openai/math#readme), its [history page](https://github.com/openai/math/blob/main/history.md), the [abc paper](https://github.com/openai/math/blob/main/preprints/The-abc-conjecture-December-11-2026/paper.pdf) and [its page](https://github.com/openai/math/tree/main/preprints/The-abc-conjecture-December-11-2026), the [formalization catalogue](https://github.com/openai/math/blob/main/lean/formalization.yaml), the [Lean notes](https://github.com/openai/math/blob/main/lean/docs/383.md), the [classical Lean statement](https://github.com/openai/math/blob/main/lean/OAI/NumberTheory/ABC/Main.lean), [Wikipedia](https://en.wikipedia.org/wiki/Abc_conjecture) and [Hacker News](https://news.ycombinator.com/item?id=50867875).

<link rel="stylesheet" href="/blog/assets/media/openai-abc-conjecture/motion.css"><script defer src="/blog/assets/media/openai-abc-conjecture/motion.js"></script>
