---
title: "Anthropic's Lattice Cryptography Papers: Is ML-KEM Still Safe?"
seoTitle: "Anthropic Lattice Cryptography Papers: Is ML-KEM Safe?"
description: "Yes, for now. Anthropic's lattice papers give a quantum attack on some Module-LWE problems that cryptographers call galactic in scale. Checked 1 Dec 2026."
date: 2026-12-01
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "anthropic lattice cryptography"
secondaryKeywords: ["is ml-kem broken", "is post quantum cryptography safe", "anthropic ml-kem", "module-lwe quantum algorithm", "ml-kem ml-dsa"]
tags: ["Concepts", "Security", "Research"]
faq:
  - q: "Is ML-KEM broken?"
    a: "No, not at present. Anthropic's README says its algorithms \"are not practical for the parameter sets of ML-KEM and ML-DSA\". The Cryptography Incident Review Group wrote on 30 Nov 2026: \"At present, the reported attack falls far short of compromising the current NIST standards.\""
  - q: "Is post quantum cryptography still safe?"
    a: "Cloudflare's post of 1 Dec 2026 is titled \"Post-quantum cryptography is still safe\" and calls the research \"purely theoretical\". The Cryptography Incident Review Group recommends \"continuing the transition to post-quantum cryptography.\""
  - q: "What did Anthropic publish about lattices?"
    a: "Four papers on lattice problems and lattice based cryptography, with a Lean 4 formalization, in the lattices folder of its formal-math repository on GitHub. The commit that added the folder is dated 30 Nov 2026. The README says \"The results were discovered by an internal research Claude model.\""
  - q: "What does galactic mean here?"
    a: "It is the name for an algorithm whose speed up only shows at sizes far beyond practical use. Cloudflare says running this one on deployed parameters \"would require more resources than are available in our galaxy\"."
  - q: "What should I do about ML-KEM now?"
    a: "Keep going. The Cryptography Incident Review Group recommends continuing the transition, choosing \"the highest security level each application can support\", hybrids that combine different mathematical foundations, and agile systems whose schemes can be replaced quickly."
---

Yes, for now. [Anthropic's lattice cryptography papers](https://github.com/anthropics/formal-math/tree/main/lattices) give a quantum attack on some versions of Module-LWE, the problem behind ML-KEM. A group of cryptographers [writes](https://cirg.org/statements/1/): "At present, the reported attack falls far short of compromising the current NIST standards." [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) calls the research "purely theoretical". Checked 1 Dec 2026.

Who said what: Anthropic published the papers; the Cryptography Incident Review Group (CIRG), "a group of cryptographers" in its [own words](https://cirg.org/), assessed them; Cloudflare wrote about deployed systems; NIST wrote the standards.

## What did Anthropic publish?

Anthropic published four papers on lattice problems and lattice based cryptography, with a Lean 4 formalization, in the `lattices` folder of its [formal-math repository](https://github.com/anthropics/formal-math/tree/main/lattices) on GitHub. The [commit that added the folder](https://github.com/anthropics/formal-math/commit/44431b0b294e191241f480adc840c811fda1f44e) is dated 30 Nov 2026. At 03:37 UTC on 1 Dec 2026, Anthropic's [news](https://www.anthropic.com/news) and [research](https://www.anthropic.com/research) pages listed no post about it.

The README says: "The results were discovered by an internal research Claude model. The formalization was written by AI models." The main paper is "Galactic quasi-polynomial quantum algorithms for integral and module lattices". CIRG says "On November 16th, Anthropic shared with several of us a collection of mathematical results about lattice cryptography".

## What does the main result say, in plain words?

The main result is a quantum algorithm that solves some versions of Module-LWE in quasi polynomial time. In plain words:

- **Module lattices** are a family of structured lattices that, CIRG says, "forms the basis of several NIST PQC standards".
- **Module-LWE** (Module Learning with Errors) is the hard problem under ML-KEM: NIST says ML-KEM's security "is related to the computational difficulty of the Module Learning with Errors problem".
- **Module-SIS** (short integer solutions) is a second hard problem: Cloudflare says "An efficient solver for Module-LWE or Module-SIS would undermine ML-DSA's security, while ML-KEM only relies on Module-LWE."
- **Quantum** means the attack "requires large-scale quantum computation", in CIRG's words.
- **Quasi polynomial** says how the running time grows with size: ignoring polynomial factors, CIRG gives n to the power O(log n) for a fixed rank k, where n is the degree of each structured component.
- **Asymptotic** means the result is about very large sizes: "if these standards were scaled up in a certain way, their quantum security would increase much more slowly than previously believed", says CIRG.
- **Galactic** describes an algorithm whose speed up "only materializes at a very large scale"; Cloudflare says running this one on deployed parameters "would require more resources than are available in our galaxy".

The catch: the speed up applies as n grows, while, CIRG notes, "ML-KEM and ML-DSA reach higher security levels by increasing the number of components (the rank k) while keeping n=256 fixed." On cost, CIRG adds: "even (say) 2<sup>1000</sup> quantum operations would be far below its cost for the smallest parameter sets (ML-KEM-512 and ML-DSA-44), even under assumptions favorable to the attacker."

<figure class="mg" data-scene="telescope"><img src="/blog/assets/media/anthropic-lattice-cryptography-ml-kem/telescope.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white telescope on a blue tripod points at a lilac spiral galaxy far off in the top corner. A yellow tag on the galaxy reads galactic, and a mint tag on the tripod reads asymptotic. Small sky dots drift past as the telescope zooms in, but the galaxy stays just as far away. Tap the telescope to zoom again and watch the galaxy stay out of reach."><figcaption>CIRG calls the attack's scale "galactic" and its significance "asymptotic". CIRG statement, 30 Nov 2026.</figcaption></figure>

## Is ML-KEM still safe?

Yes, for now, say CIRG, Cloudflare and Anthropic's own README. CIRG: "At present, when applied to NIST's structured-lattice standards (currently ML-KEM and ML-DSA), Anthropic's attack algorithm requires vastly more computation than the best previously known attacks. Those earlier attacks are already far beyond practical reach, and the scale of the new attack is galactic." It also writes: "It is reasonable to expect that the attack will be improved in the near future. A key question is whether such improvements will actually reduce the cost of breaking the NIST standards or other practical structured-lattice systems."

<figure class="mg" data-scene="latticegate"><img src="/blog/assets/media/anthropic-lattice-cryptography-ml-kem/latticegate.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a garden gate made of blue lattice dots stands closed under a soft white sign that reads current NIST standards. A long yellow ruler slides out toward the gate, grows longer and longer, and stops well before it. A lilac tag on the ruler reads falls far short, and a mint path leads up to the gate. Tap the ruler to stretch it again; it still stops short of the gate."><figcaption>"At present, the reported attack falls far short of compromising the current NIST standards." CIRG statement, 30 Nov 2026.</figcaption></figure>

Cloudflare's [post of 1 Dec 2026](https://blog.cloudflare.com/pq-is-still-safe/) says the research "is purely theoretical, and does not impact the security of deployed cryptosystems". "First, the hardware does not exist": the algorithms need "at least billions of logical quantum bits (qubits) for a straightforward implementation". "Second, the computational runtime is difficult to fathom." And: "Anthropic's results don't indicate a fundamental flaw in ML-KEM or ML-DSA." Cloudflare's own figure, 1 Dec 2026: "as of the date of this post, 73% of human traffic to Cloudflare is post-quantum encrypted."

Anthropic's README agrees: "The results are asymptotic, and the algorithms are not practical for the parameter sets of ML-KEM and ML-DSA."

## What should you do now?

Keep moving to post quantum encryption. CIRG: "We recommend continuing the transition to post-quantum cryptography." It warns that "delaying the transition would prolong reliance on existing systems that can be broken with far fewer quantum resources than this new attack requires." Its other recommendations for those adopting the standards:

- "We recommend that those adopting the current NIST standards choose the highest security level each application can support."
- "We also encourage hybrids that combine schemes based on different mathematical foundations"
- "we recommend designing agile systems so that individual schemes can be replaced quickly if the need arises."

For ML-KEM, NIST's [FIPS 203 page](https://csrc.nist.gov/pubs/fips/203/final) lists three parameter sets: "In order of increasing security strength and decreasing performance, these are ML-KEM-512, ML-KEM-768, and ML-KEM-1024." In short: continue the transition, pick the highest security level you can, use hybrids, and build agile systems.

<figure class="mg" data-scene="safe"><img src="/blog/assets/media/anthropic-lattice-cryptography-ml-kem/safe.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white safe stands closed with a yellow banner on top that reads continue the transition. Three blue dials on its door turn one by one, and each lights the tag beneath it: a lilac tag reads highest security level, a sky tag reads hybrids, and a mint tag reads agile systems. Tap a dial to turn it and light its tag again."><figcaption>CIRG recommends continuing the transition, the highest security level, hybrids and agile systems. CIRG statement, 30 Nov 2026.</figcaption></figure>

## Why does it matter that an AI model did this?

It matters because, by the README's account, a Claude model found the results. CIRG: "We welcome cryptographic research of this kind by frontier AI labs, with responsible disclosure of the results." It urges them "to share their findings". Cloudflare: "AI doesn't change whether a cryptographic system is secure. It changes how quickly we understand its exact security level, against classical and quantum attacks."

Our view: the order of events is the part to copy. Results went to cryptographers on 16 Nov, papers and a machine checked formalization followed on 30 Nov, and Anthropic, CIRG and Cloudflare all say the attack is not practical. Related: [a Riemann Hypothesis proof found with Claude and checked in Lean](/blog/riemann-hypothesis-ai-proof/), and today's news in [Agent Tools Today, 1 Dec 2026](/blog/agent-tools-today-2026-12-01/).

## Key dates

| What | Who | When | Source |
| --- | --- | --- | --- |
| Results shared with several CIRG members | Anthropic | 16 Nov 2026 | [CIRG](https://cirg.org/statements/1/) |
| Lattices folder added to formal-math | Anthropic | 30 Nov 2026 | [GitHub](https://github.com/anthropics/formal-math/commit/44431b0b294e191241f480adc840c811fda1f44e) |
| Initial assessment | CIRG | 30 Nov 2026 | [CIRG](https://cirg.org/statements/1/) |
| "Post-quantum cryptography is still safe" | Cloudflare | 1 Dec 2026 | [Cloudflare](https://blog.cloudflare.com/pq-is-still-safe/) |
| FIPS 203 (ML-KEM) and FIPS 204 (ML-DSA) | NIST | 13 Aug 2024 | [203](https://csrc.nist.gov/pubs/fips/203/final), [204](https://csrc.nist.gov/pubs/fips/204/final) |

## Can an agent team keep up with research like this?

Yes, for the reading and summing up. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin), read 1 Dec 2026, says "Triggers start work on their own, on a schedule or when a service calls in." An agent could check the lattices folder, the CIRG statements page and the Cloudflare blog each morning and write you a short summary; it only reads, and changes no system. Its [website](https://harnessmd.com/), read the same day, says: "The free plan lets you use Pro features up to a monthly allowance of work tokens." Setup: [the install guide](/blog/how-to-install-and-use-munder-difflin/).

<link rel="stylesheet" href="/blog/assets/media/anthropic-lattice-cryptography-ml-kem/motion.css"><script defer src="/blog/assets/media/anthropic-lattice-cryptography-ml-kem/motion.js"></script>
