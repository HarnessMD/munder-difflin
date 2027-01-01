---
title: "What Can GPT-Ada and Other Voyager Models Do? 7 Things From OpenAI's Own Demos"
seoTitle: "What Can GPT-Ada Do? 7 Demos, One Best Number Each"
description: "Seven demos from OpenAI's Voyager page: a CPU core, faster GPU code, a game, a piano robot, a laptop, forecasts and a JavaScript engine. Checked 22 Dec 2026."
date: 2026-12-22
updated: 2026-12-29
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "what can gpt-ada do"
secondaryKeywords: ["gpt-ada capabilities", "gpt-ada demos", "gpt-ada examples", "gpt-ada use cases", "openai voyager results"]
tags: ["Concepts", "OpenAI", "Models", "Codex"]
faq:
  - q: "What can GPT-Ada do?"
    a: "OpenAI's Voyager page, read 22 Dec 2026, shows Voyager models, mostly GPT-Ada, in seven areas: chip design, kernel optimization, animation and game development, robotics, physical engineering, forecasting and software engineering. Examples include a 64 bit RISC-V core that boots Linux in simulation and a JavaScript engine built in two days."
  - q: "Are all the demos from GPT-Ada?"
    a: "No. OpenAI credits some to a candidate model for Voyager, which it does not name: the rally car scene, the Mazda drag result and the ForecastBench backtest. It also notes the JavaScript engine's final result includes work with several models."
  - q: "Can GPT-Ada control a robot?"
    a: "Yes, in OpenAI's lab. OpenAI says GPT-Ada beat its earlier models on 50 robot tasks, real and simulated. In one piano passage, a robot went from missing 12 of 59 notes to playing all 59 correctly in under 20 minutes, per the Voyager page read 22 Dec 2026."
  - q: "How much code went into the JavaScript engine?"
    a: "OpenAI says agents using GPT-Ada wrote over 375,000 lines of code and tests in two days, with about 70 GPT-Ada agents at a time. The engineer used 2,130 words across 88 messages to reach a pass rate above 98%. OpenAI notes the final result includes work with several models. Read 22 Dec 2026."
  - q: "Who checked these results?"
    a: "They are OpenAI's own figures. OpenAI says SemiAnalysis validated the GPU kernel benchmarks, and GDPx is a SemiAnalysis benchmark. The rest come from OpenAI's internal tests and outside benchmarks such as Diode's PCB Gym and ForecastBench."
---

OpenAI's Voyager page shows GPT-Ada and other Voyager models in seven areas: chip design, GPU kernels, games, robots, physical engineering, forecasting and software. Highlights: a CPU core that boots Linux in simulation, a robot that learned a piano passage, and a JavaScript engine in two days. A few results come from an unnamed candidate model. Checked 22 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-can-gpt-ada-do&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

| Fact | Value | Source, read 22 Dec 2026 |
| --- | --- | --- |
| Areas shown | 7 | [OpenAI Voyager page](https://openai.com/index/voyager/) |
| Whose numbers | OpenAI's own, some validated by SemiAnalysis | OpenAI Voyager page |
| Unnamed model | Rally scene, Mazda drag, ForecastBench are from "a candidate model for Voyager" | OpenAI Voyager page |
| Where customers will be able to use it | Codex, the OpenAI API, partner platforms | OpenAI Voyager page |

The seven, speed run:

1. **Chip design.** A 64 bit CPU core from a written spec.
2. **Kernel optimization.** GPU code that could shrink a hardware bill.
3. **Animation and games.** A playable game, everything but the music.
4. **Robotics.** A robot that learns piano from feedback.
5. **Physical engineering.** A laptop designed from scratch.
6. **Forecasting.** A candidate Voyager model beat the crowd in a backtest.
7. **Software engineering.** A JavaScript engine in two days.

Below, one short section each with the single best number, all OpenAI's own, read 22 Dec 2026. New to the model? Read [What is GPT-Ada](/blog/what-is-gpt-ada/) first.

## 1. Chip design: can it design a CPU core?

Yes, from a written spec, by OpenAI's account. OpenAI asked GPT-Ada for a 64 bit RISC-V core, built from scratch, that beats an out of order reference core inside a fixed chip area. At maximum reasoning effort, 90% of its designs met all of OpenAI's criteria. In simulation, its core boots Linux and passes a memory test.

**Best number:** passing designs averaged an estimated **5.0x** the reference core's throughput, against 2.1x for [GPT-6.3 Astra](/blog/gpt-6-3-astra/).

## 2. Kernel optimization: can it make GPUs cheaper to run?

Yes, by rewriting kernels, the small programs that do the maths on a GPU. For each platform, an OpenAI engineer gave Codex GPU access and a simple prompt: speed up the code, keep model quality. The model then ran a team of agents that rewrote kernels for Moonshot AI's Kimi K3.1-Pro on Nvidia and AMD hardware.

**Best number:** OpenAI said on its Voyager page, read 22 Dec 2026, that the software "could cut a $100 million hardware bill to as little as $28 million for the same traffic", depending on target speed. It says SemiAnalysis validated the benchmarks.

## 3. Animation and games: can it build a 3D world?

Yes, a whole playable one. Working with the team behind the CRITTERZ film, a small OpenAI team used GPT-Ada to turn CRITTERZ Island into a playable Unreal Engine game in a short sprint. The model built the characters, animations, environment and game mechanics, everything in the demo except the music.

OpenAI's [Animating worlds](https://openai.com/index/animating-worlds/) page of 23 Dec, read 27 Dec 2026, shows film work. Artists can change characters, environments and camera movements separately, by chatting with GPT-Ada or by hand. OpenAI is giving select companies and research organizations early access through Voyager.

**Best number:** in a separate demo, a candidate Voyager model built a rally car scene in Blender. Its physics simulation checks the road under each tire **480 times a second**, and it wrote all 12 audio tracks in code. The sound of rain on the windshield comes from the same droplets the wipers sweep away.

<figure class="mg" data-scene="rally"><img src="/blog/assets/media/what-can-gpt-ada-do/rally.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the heading Rally scene by a candidate Voyager model, an ink outline of a rally car rolls along a wavy road between simple pine trees. Small sky blue dots tap under each wheel as a label reads Road checked 480 times a second. Blue raindrops fall and a wiper sweeps across the windshield. A row of twelve yellow sound bars pops up below, labelled 12 audio tracks, all in code. Tapping the scene drives the car again."><figcaption>The rally car demo, by a candidate Voyager model, per OpenAI's Voyager page, read 22 Dec 2026.</figcaption></figure>

## 4. Robotics: can it run a real robot?

Yes, in OpenAI's lab. OpenAI tests models on the same 50 robot tasks, from opening a padlock with a key to sorting blocks on a moving conveyor belt. It says GPT-Ada beat its earlier models both in the real world and in simulation.

Then a researcher coached a robot through Tchaikovsky's Dance of the Sugar Plum Fairy, like a piano teacher. Between takes, the model tried hand movements in simulation first.

**Best number:** in one passage the robot went from missing **12 of 59** notes to playing all 59 correctly in under 20 minutes.

<figure class="mg" data-scene="piano"><img src="/blog/assets/media/what-can-gpt-ada-do/piano.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the heading Dance of the Sugar Plum Fairy, two ink robot hands hover over a keyboard and keys light up in lilac as they press. A counter labelled Notes missed flips from 12 of 59 to 0 of 59 while a mint bar fills beside a clock labelled Under 20 minutes. A mint pill then reads All 59 notes correct. Tapping the scene plays it again."><figcaption>The robot piano practice, per OpenAI's Voyager page, read 22 Dec 2026.</figcaption></figure>

## 5. Physical engineering: can it design hardware?

Yes, from circuit boards up to a whole laptop. In one demo GPT-Ada designed a laptop from scratch, with the motherboard, battery, cooling system and case in a single 3D design. With Mazda, a candidate Voyager model found a design that cut CX-5 simulated drag by 9.3%.

**Best number:** on the hardest problems in Diode's PCB Gym, a benchmark for placing and routing circuit boards, GPT-Ada got "the highest score to date, more than double that of competitor frontier models".

## 6. Forecasting: can it predict events?

OpenAI says Voyager models are its best at estimating how likely an event is, but the backtest it shows is credited to a candidate model for Voyager, not to GPT-Ada by name. That model answered 824 ForecastBench questions, all from rounds held after the models' knowledge cutoffs.

**Best number:** the candidate model had **14.5%** lower forecast error than the consensus of prediction markets and forecasting communities, per OpenAI's Voyager page, read 22 Dec 2026. Why care: OpenAI's own example is that a 55% versus a 95% chance can change how much risk a trader hedges.

## 7. Software engineering: can it build big software?

Yes, and this is the wild one. An engineer on the Codex team used GPT-Ada to build a JavaScript engine, called jillclimb, in two days. About 70 GPT-Ada agents worked at a time, for over 3,000 agent hours, and wrote over 375,000 lines of code and tests. The engineer typed only 2,130 words across 88 messages to reach a pass rate above 98%.

**Best number:** about **90 lines** of tested code per word across all the engineer's prompts, 4,157 words in total. OpenAI adds that "The final result includes work with several models."

<figure class="mg" data-scene="fleet"><img src="/blog/assets/media/what-can-gpt-ada-do/fleet.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, under the heading A JavaScript engine in two days, a single ink person on the left is labelled 1 engineer, 2,130 words. Small speech bubbles float right to a grid of small lilac squares labelled About 70 agents at a time, which light up in waves. A counter climbs to Over 375,000 lines of code and tests, and a mint bar fills to Over 98% pass rate. Tapping the scene plays it again."><figcaption>The jillclimb JavaScript engine build, per OpenAI's Voyager page, read 22 Dec 2026.</figcaption></figure>

## Can you use GPT-Ada today?

Only if OpenAI invites your organization: the system card calls it a limited preview for a select group of trusted enterprises. Access and safety live in [How to get GPT-Ada access](/blog/how-to-get-gpt-ada-access/), [Should you apply to OpenAI Voyager](/blog/should-you-apply-to-openai-voyager/) and the [GPT-Ada system card](/blog/gpt-ada-system-card/). GPT-Ada is invite only. Models you can use today, such as GPT-6.3 Astra in Codex, you can run inside Munder Difflin, since Codex is one of the engines it runs. [Download it here](https://harnessmd.com/download?src=what-can-gpt-ada-do&cta=end).

## Sources

- [OpenAI: Introducing OpenAI Voyager](https://openai.com/index/voyager/), read 22 Dec 2026
- [OpenAI: Animating worlds](https://openai.com/index/animating-worlds/), read 27 Dec 2026
- [OpenAI: GPT-Ada system card addendum](https://deploymentsafety.openai.com/gpt-ada), read 22 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-can-gpt-ada-do/motion.css"><script defer src="/blog/assets/media/what-can-gpt-ada-do/motion.js"></script>
