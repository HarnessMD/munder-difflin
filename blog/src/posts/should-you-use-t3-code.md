---
title: "Is T3 Code Good? Why You Should Use It, and Why You Shouldn't"
seoTitle: "Is T3 Code Good? Why You Should and Shouldn't Use It"
description: "Is T3 Code good for you? Six reasons to use it, six reasons not to, and a one afternoon trial that settles it. From its docs and open issues."
date: 2026-12-30
category: comparisons
categoryLabel: Comparisons
type: Technical
primaryKeyword: "is t3 code good"
secondaryKeywords: ["should i use t3 code", "why use t3 code", "is t3 code safe", "t3 code pros and cons", "t3 code vs claude code"]
tags: ["Comparisons", "Claude Code", "Codex", "Open Source"]
faq:
  - q: "Is T3 Code better than Claude Code?"
    a: "They are different things. Claude Code is an agent that does the work. T3 Code is a window that can run Claude Code, Codex and others. The Claude desktop app offers paid subscribers cloud sessions that continue when your computer is off. With T3 Code you can keep agents running on a separate server."
  - q: "Is T3 Code safe?"
    a: "It can be used safely, but its defaults trust the agent. New threads start in Full access by default, where commands can run without asking, and its security file says it is not a sandbox. Choose Supervised, check each thread, work on a copy and keep passwords out of the folder. Some reads still run without asking."
  - q: "Is T3 Code free?"
    a: "Yes. Its FAQ answers the price question with \"Nothing.\" Your agent provider may charge you. T3 Connect, for remote use, is free for up to 3 computers that run agents. A paid T3 Chat plan raises that to 10 or 100. Read 30 Dec 2026."
  - q: "Will I get banned for using my Claude plan in T3 Code?"
    a: "T3 Code's FAQ says no: it stays within the terms of Claude Code, Codex, Antigravity, Grok Build and official ACP connections. That is the maker's statement. Check your provider's terms. For business use with a Claude subscription in the European Economic Area, Switzerland or the UK, use Team or Enterprise."
---

T3 Code puts coding agents in one free window with phone controls. You need an agent and a computer or server that stays awake during runs. Count your points for T3 Code below. Install it with four or five, try it with two or three, and skip it with zero or one. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=should-you-use-t3-code&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/). We compete with T3 Code in part, so each point below has a link you can check.

## Why should you use T3 Code?

Because it takes the hassle out of using several coding agents. Six reasons:

1. **All your coding agents in one place.** It runs Claude Code, Codex, OpenCode, Grok Build, Antigravity, Kiro, Pi, Muse Code, fx, GitHub Copilot and [any agent that speaks ACP](https://github.com/pingdotgg/t3code), a shared protocol. You can change the model in the middle of a thread.
2. **It costs nothing.** The [FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md) says so, and T3 Code doesn't resell tokens. You use the plans you have.
3. **The phone app is a real one.** Approve a step, read a pull request or steer a thread from iPhone or Android, while the work runs on your computer or server.
4. **Git is built in.** In a Git repository, each thread can have its own working copy. With your Git host connected, you can review changes, commit and open a pull request here.
5. **You can leave.** The source is MIT licensed. If you don't like where it goes, you may build your own version under your own name.
6. **People like using it.** On Hacker News, one developer with several plans [wrote](https://news.ycombinator.com/item?id=51004942) on 22 Dec 2026 that "the hopping between providers feels really good". [Another developer](https://news.ycombinator.com/item?id=51009916) also found switching providers easy.

<figure class="mg" data-scene="kites"><img src="/blog/assets/media/should-you-use-t3-code/kites.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a windy hill one person holds a single handle with ten strings, and ten kites of ten shapes dance above, labelled ten agents. Next to them a second person with one small kite, labelled one agent, is handed the same big handle and nearly tips over. They put it back, tie the kite to a simple string and smile. Tapping the scene plays it again."><figcaption>The handle is great. How many kites do you have?</figcaption></figure>

## Why should you not use T3 Code?

Because it solves a problem you may not have, and adds a few of its own. Six reasons:

1. **You use one agent.** Even with one agent, you get [phone controls](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md). At your desk, paid Claude plans include a [Code tab](https://code.claude.com/docs/en/desktop), and the [ChatGPT app](https://learn.chatgpt.com/docs/app) has Codex in the sidebar.
2. **You need long runs without checking in.** [Workflows in Labs](https://github.com/pingdotgg/t3code/blob/main/docs/user/workflows.md) can resume after restarts. Users reported [Linux crashes near a 4 GB heap limit](https://github.com/pingdotgg/t3code/issues/55883) on 0.1.16 and 0.1.17 and [delegated tasks waiting silently](https://github.com/pingdotgg/t3code/issues/59388) when the receiving agent was at its usage limit. Both reports were open on 30 Dec 2026. We list eight in [why T3 Code sucks](/blog/why-t3-code-sucks/).
3. **You want safe settings from the start.** New threads begin in [Full access](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md) by default, which skips approval prompts. You can change the default. Projects can override it, administrators can limit the choices and some agents still ask.
4. **You want local models for coding.** The [FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md) says "No." One [report](https://github.com/pingdotgg/t3code/issues/11458#issuecomment-7674798114) describes using one through OpenCode with repeated prompts. T3 Code does support [local models for tasks like thread titles](https://github.com/pingdotgg/t3code/blob/main/docs/user/text-generation.md).
5. **You don't want to share usage data.** [Minimal](https://github.com/pingdotgg/t3code/blob/main/docs/user/telemetry.md) is on by default. These usage events leave out prompts and files, and there is an **Off** switch. Phone crash reports and connection traces have their own switches.
6. **Your work isn't code.** An agent can write a report in a [plain folder](https://github.com/pingdotgg/t3code/blob/main/docs/user/README.md). You may have little use for branches and pull requests. See our [alternative for knowledge work](/blog/t3-code-alternative-for-knowledge-work/).

## Which side are you on?

Pick the closest answer in each row. Count only points for T3 Code.

| Question | Point for T3 Code | Point against |
| --- | --- | --- |
| Would you use two or more coding agents each week? | Yes | No |
| Do you read the changes before they go in? | Yes, each time | I'd rather not |
| Would you use [phone controls](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md)? | Yes | No |
| How long does an agent work alone? | Minutes | Hours, with helpers |
| What is most of your work? | Code | Text, numbers, people |

Four or five points for T3 Code: install it today. Two or three: run the test below. None or one: save yourself the setup, and look at our [T3 Code alternatives](/blog/t3-code-alternatives/).

## How do you test T3 Code in one afternoon?

Use a copy and a job whose result you can judge.

1. Copy a small project that holds no passwords and no customer data.
2. Install T3 Code from its [download page](https://t3.codes/download). Connect one [installed agent](https://github.com/pingdotgg/t3code/blob/main/docs/user/install.md) and sign in.
3. Set **Settings > Threads > New threads > Permissions** to **Supervised**. Check for **Supervised** in each thread before sending. Pick your level under **Settings > General > Privacy & telemetry**.
4. Ask for one small fix you know the answer to. Read the change line by line.
5. If you have a second agent, connect it. Give it the same task in a new thread on a fresh copy of the original. Compare the changes.
6. To try the phone app, [connect it](https://github.com/pingdotgg/t3code/blob/main/docs/user/remote-access.md) and keep the host awake. Ask for another small fix. If a prompt appears, approve only a step you understand and want.

Did comparing agents or using your phone help? If so, keep T3 Code. Otherwise, you may prefer your agent's own app.

<figure class="mg" data-scene="paddlingpool"><img src="/blog/assets/media/should-you-use-t3-code/paddlingpool.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. At the beach a person and a small agent with swim goggles stand before a very big wave. They look at each other, walk back and blow up a small paddling pool, labelled a copy. The agent jumps in, makes a huge splash and soaks the cat, and nothing is broken. Then both walk to the sea, hand in hand, and test the water with one toe. Tapping the scene plays it again."><figcaption>Splash in the copy first. The sea will still be there.</figcaption></figure>

## What matters more than the app you pick?

That you pick one and use it this week. METR, a research group, [measures](https://metr.org/time-horizons/) how long a software task AI agents can finish half the time, in hours of human expert work. In March 2023 it was about 4 minutes, in April 2025 about 2 hours, and in February 2026 about 12 hours (confidence interval of 5 to 61 hours). The straight line below is a sketch: most of us learn these tools one task at a time.

<figure class="mg" data-scene="thegap"><img src="/blog/assets/media/should-you-use-t3-code/thegap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animated chart. A blue curve shows how long a software task AI agents can finish half the time, measured by METR: about 4 minutes in March 2023, 2 hours in April 2025, 12 hours in February 2026. A straight gray line, marked as our drawing and not a measurement, shows what most of us know AI can do. The space between them grows. A bridge labelled Munder Difflin climbs from the line up to the curve, and a person walks up it. Tapping the scene plays it again."><figcaption>The curve is METR's data. The straight line is our own drawing.</figcaption></figure>

Munder Difflin is our bridge over that gap: an agentic workspace for engineers, founders, team leads, product managers and other knowledge workers. An orchestrator hands out the work, agents keep their role and their notes, and this blog tells you which news is worth acting on. If code is all you do, T3 Code may still be the better fit.

[Munder Difflin](https://harnessmd.com/download?src=should-you-use-t3-code&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More like this is in the [Comparisons hub](/blog/topics/comparisons/).

More on this: see our [AI agent guides for engineers](/blog/for/engineers/).

## Sources

T3 Code's repository, docs and bug tracker, the other makers' pages and METR's page, linked above and read 30 Dec 2026. METR's chart data is under [CC BY 4.0](https://metr.org/time-horizons/), and METR says the page is no longer actively updated.

<link rel="stylesheet" href="/blog/assets/media/should-you-use-t3-code/motion.css"><script defer src="/blog/assets/media/should-you-use-t3-code/motion.js"></script>
