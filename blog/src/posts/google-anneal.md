---
title: "What Is Google Anneal? Rust Formal Verification in Lean 4"
description: "Google Anneal explained: an alpha Lean 4 verifier for Rust, unsafe code included. What it checks, what it needs, how mature it is and how to try it."
date: 2026-12-10
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "google anneal"
secondaryKeywords: ["anneal rust lean", "rust formal verification lean 4", "verify rust code with lean", "cargo anneal", "anneal formal verifier"]
tags: ["Concepts", "Open Source", "AI Agents"]
faq:
  - q: "What is Google Anneal?"
    a: "Anneal is a formal verifier for Rust published by Google on GitHub. You give it your program, a specification of what the program should do and a proof, written in Lean 4, that the program meets it. Anneal checks them against each other and writes a receipt of what is proven, what is assumed and what isn't correct. Checked 9 Dec 2026."
  - q: "Is Google Anneal ready for production use?"
    a: "No. Its alpha guide, read 9 Dec 2026, calls it an experimental verifier that has not yet completed an independent audit of its trusted code, and says: \"Do not rely on alpha runs as a production security or soundness guarantee, and expect frequent breaking changes.\""
  - q: "Which Lean version does Anneal use?"
    a: "Anneal's alpha guide names a bundled Lean v4.35.0 toolchain. Its README says proof replay on unpinned Lean v4.35.0+ toolchains is opt in, via --allow-unpinned-lean. Checked 9 Dec 2026."
  - q: "Does Anneal run on macOS or Windows?"
    a: "The alpha guide says the developer alpha checks Rust code on 64 bit x86 Linux with glibc, such as Ubuntu 24.04, and its Lean sandbox runs on Linux. For hosts other than Linux it advises a separate isolated environment. Checked 9 Dec 2026."
  - q: "What licence is Google Anneal under?"
    a: "The README says Anneal is distributed under BSD-2-Clause OR Apache-2.0 OR MIT, at your option, and that contributions fall under Google's Contributor License Agreement. Checked 9 Dec 2026."
---

Google Anneal is an alpha formal verifier that lets you prove properties of Rust code, unsafe code included, with proofs written and checked in Lean 4. It is very early: today it handles only a small scalar subset of Rust on Linux. Checked 9 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New here? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Google Anneal?

It is a formal verifier for Rust, published by Google at [github.com/google/anneal](https://github.com/google/anneal), whose description reads "Formal verification for Rust programs in Lean 4". The [README](https://github.com/google/anneal/blob/main/README.md) states the aim: "As the Rust aphorism goes, if it compiles, it works. Anneal is built to extend this aphorism beyond safe Rust (to unsafe Rust) and beyond memory safety (to other safety or correctness properties)."

The README lists three ingredients: your program, your specification of what it should do, and your proof that the program meets it. Anneal checks them against each other and writes a receipt.

<figure class="mg" data-scene="keyring"><img src="/blog/assets/media/google-anneal/keyring.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow key ring holds three keys: a blue key labelled program, a lilac key labelled specification and a mint key labelled proof. The keys swing in turn, then a soft white tag below them reads receipt. Tapping the ring replays the swing."><figcaption>Anneal takes a program, a specification and a proof, and returns a receipt. From the Anneal README, read 9 Dec 2026.</figcaption></figure>

The project reached [Hacker News](https://news.ycombinator.com/item?id=50818064), with more than 680 points and 199 comments at 19:34 UTC on 9 Dec 2026.

## What problem does Anneal solve?

It targets `unsafe` Rust, where the compiler's memory safety promise stops. The README explains that safe Rust is memory safe because the type system encodes the rules, but "The same is not true of unsafe Rust code."

Its example is `usize::unchecked_div_exact`, which is undefined behaviour when the divisor is zero or the division leaves a remainder. The type system cannot express that rule, so `1usize.unchecked_div_exact(0)` compiles and triggers undefined behaviour at runtime. Anneal's goal, in the README's words, is to make such contracts "machine-checked just like types already are". Its command is `cargo anneal verify`, the counterpart to `cargo check`.

## How does Anneal work?

It separates finding a proof from checking it. Every obligation is stated in Lean 4, whose small kernel checks proof terms. The README says untrusted tactics and proof scripts "do the heavy lifting", while isolation means a buggy proof "can make verification fail, but cannot smuggle a false theorem past the kernel".

The code you must trust sits in a small Trusted Computing Base, or TCB, under `trusted/`. It has four parts: capture of the compiler's MIR (its mid level intermediate representation), boundary and specification auditing, orchestration and receipt integrity, and a mechanized semantics for Rust MIR.

The receipt says what has been "proven to be correct, what is assumed to be correct, and what isn't correct". The promise is conditional: if the code in the TCB audit log is correct, its assumptions hold and Anneal emits no errors in an uncompromised environment, the verified code is free of undefined behaviour and meets its stated specification.

<figure class="mg" data-scene="magnifier"><img src="/blog/assets/media/google-anneal/magnifier.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a sky magnifier slides down a soft white receipt with three lines: proven, assumed and isn't correct. Each line turns yellow as the lens passes over it. Tapping the receipt sends the lens back to the top."><figcaption>The receipt lists what is proven, what is assumed and what isn't correct. From the Anneal README, read 9 Dec 2026.</figcaption></figure>

The README says its CI proves its MIR semantics against a pinned `lean-miri` model, with correspondence proofs anchored to a pinned `MiniRust` specification, and differential tests compare results with `rustc` and Miri. The [alpha guide](https://github.com/google/anneal/blob/main/docs/alpha.md) says proofs are replayed through the independent con-ron kernel by default, with nanoda and others on request. Both kernels also appear in [Riemann Hypothesis Proof With Claude, Checked in Lean (Nov 2026)](/blog/riemann-hypothesis-ai-proof/).

## What do you need to run Anneal?

A 64 bit x86 Linux machine with glibc, Rust with Cargo, and Anneal's pinned toolchain. The alpha guide says it "checks selected Rust functions or scalar crates on x86-64 Linux with glibc, such as Ubuntu 24.04".

| Fact | Value | Source, read 9 Dec 2026 |
| :--- | :--- | :--- |
| Latest release | `anneal-v0.2.0-alpha.16`, a prerelease, 4 Dec 2026 | [GitHub releases](https://github.com/google/anneal/releases) |
| Repository created | 24 Nov 2026 | [GitHub](https://github.com/google/anneal) |
| Stars and forks | 2,489 stars, 60 forks | [GitHub](https://github.com/google/anneal) |
| Licence | BSD-2-Clause OR Apache-2.0 OR MIT | [README](https://github.com/google/anneal/blob/main/README.md) |
| Lean | Bundled Lean v4.35.0 toolchain | [Alpha guide](https://github.com/google/anneal/blob/main/docs/alpha.md) |
| Platform | `x86_64-unknown-linux-gnu` | [Alpha guide](https://github.com/google/anneal/blob/main/docs/alpha.md) |
| Hacker News | More than 680 points, 199 comments | [Hacker News](https://news.ycombinator.com/item?id=50818064) |

Rust compilation runs outside the Lean sandbox, so the guide advises "a separate isolated execution environment" for untrusted crates and on hosts other than Linux.

## How mature is Google Anneal?

Very early. The alpha guide calls it "an experimental verifier under active development" that has not yet completed an independent audit of its TCB, and says: "Do not rely on alpha runs as a production security or soundness guarantee, and expect frequent breaking changes." It tracks maturity from Stage 0 to Stage 1 to Stage 2, and the alpha is Stage 0.

Today it verifies "only a small, pointer-free scalar subset of Rust", called Profile v1: integers, bools, chars and fieldless enums, but not references, raw pointers, slices, arrays or structs. An experimental Profile v2 adds borrowed slices, arrays and raw pointers. Anything outside the profile gets "an explicit fail-closed refusal" rather than a guess. The guide's realistic example checks an endianness conversion in Starnix's `ebpf_core`.

<figure class="mg" data-scene="ruler"><img src="/blog/assets/media/google-anneal/ruler.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a yellow ruler has three marks labelled Stage 0, Stage 1 and Stage 2. A blue marker slides along and stops at Stage 0, and a soft white tag above it reads alpha. Tapping the ruler slides the marker back to the start."><figcaption>Anneal's alpha is Stage 0 of three maturity stages. From the alpha guide, read 9 Dec 2026.</figcaption></figure>

The README sums it up: "While it is not yet a trustworthy oracle for program correctness, it is a useful oracle for program bugginess."

## How do you try Google Anneal?

Install a published prerelease with Cargo, then fetch the pinned toolchain. The [project site](https://anneal.rs) and the alpha guide give:

```sh
cargo install --locked cargo-anneal@<version>
cargo anneal setup
cargo anneal verify --request /path/to/scalar/request.json
```

`<version>` is the number from a release tag, such as `0.2.0-alpha.16`. To build from source, the guide uses Nix. Its starter example proves that a function `zero()` returns zero; change the function to return one and the same proof fails with `[FAIL]`. Inside a Cargo package, `cargo anneal init` scaffolds starter specification files.

## Where do AI coding agents fit?

The README has an "Agent skills" section. `cargo anneal skill` prints the bundled `SKILL.md` for `cargo-anneal`, and the GitHub CLI's `gh skill install` can add it to a project, with an example for Codex. Companion skills cover spec authoring, proof scaling and boundary audits. The README also describes "a continuous agent-driven red teaming harness" that mutates trusted code to make sure broken code fails closed.

Our view: this is a pattern we think matters. An agent can draft a specification and grind through a proof, and a small kernel decides whether it holds, so a person reviews the specification and the audit log rather than every line. For a Rust project of a different kind, see [What Is ZeroClaw? The Single Binary Agent Runtime in Rust, Explained](/blog/what-is-zeroclaw/).

## Sources

- [google/anneal on GitHub](https://github.com/google/anneal), read 9 Dec 2026
- [Anneal README](https://github.com/google/anneal/blob/main/README.md), read 9 Dec 2026
- [Anneal alpha guide](https://github.com/google/anneal/blob/main/docs/alpha.md), read 9 Dec 2026
- [Anneal releases](https://github.com/google/anneal/releases), read 9 Dec 2026
- [anneal.rs](https://anneal.rs), read 9 Dec 2026
- [Hacker News item 50818064](https://news.ycombinator.com/item?id=50818064), read 9 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/google-anneal/motion.css"><script defer src="/blog/assets/media/google-anneal/motion.js"></script>
