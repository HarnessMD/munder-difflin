---
title: "T3 Code, but 10x More Fun: Pixel Agents and Other Tiny Offices"
seoTitle: "T3 Code, but Fun: Pixel Agents and Tiny Offices"
description: "Want T3 Code with more fun? Pixel Agents, Munder Difflin, pixtuoid and Claude Office show your AI agents as small characters at work."
date: 2026-12-30
category: comparisons
categoryLabel: Comparisons
type: Non-technical
primaryKeyword: "pixel agents"
secondaryKeywords: ["t3 code fun", "ai agent office", "ai agent game", "claude code pixel art", "t3 code themes"]
tags: ["Comparisons", "AI Agents", "Open Source", "Claude Code"]
faq:
  - q: "Is it really 10x more fun than T3 Code?"
    a: "That number is a joke. Nobody has a meter for fun, and if we had one we would write about nothing else. What you can check yourself: these apps show agents as characters that walk, type, nap and raise a hand, and T3 Code shows them as a list of threads."
  - q: "What is Pixel Agents?"
    a: "A free, MIT licensed app that turns the Claude Code sessions in your terminals into pixel characters in a small office. It comes as a VS Code extension and as a browser app you start from the command line. Its README, read 30 Dec 2026, says Claude Code is supported today and others are planned."
  - q: "Do pixel office apps cost extra tokens?"
    a: "Drawing a character needs no AI model. The agents behind the characters use tokens as they always do. Some of these apps can also start agents or let agents message each other, and that work does count against your plan. Even the optional Pixel Agents tour runs a real Claude Code session on your plan. Check your usage after the first day."
  - q: "Can I use a pixel office for work that isn't code?"
    a: "Yes. Pixel Agents shows Claude Code sessions. Munder Difflin runs teams for knowledge work, coding included, so a researcher or writer can have a desk too. You can also watch coding agents in pixtuoid and Claude Office."
---

If you want T3 Code but more fun, try an app that shows your agents as small characters in an office: Pixel Agents, Munder Difflin, pixtuoid or Claude Office. You see who types, who waits for you and who fell asleep. The 10x is our joke, not a measurement. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=t3-code-but-fun&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Is T3 Code boring?

No, we like how tidy it is. On desktop, T3 Code gives coding agents one fast window, with threads on the left and the conversation in the middle. It even has some fun of its own:

* **Wrapped 2026**, [your year with agents](https://github.com/pingdotgg/t3code/blob/main/docs/user/usage.md) as a short story with a card to share.
* **Your own look.** On desktop or the web, you can [make a theme](https://github.com/pingdotgg/t3code/blob/main/docs/user/appearance.md), import one from VS Code or write your own CSS.
* **Your own front.** If you can code, you can [swap the whole desktop interface](https://github.com/pingdotgg/t3code/blob/main/docs/user/custom-frontends.md) for one you built. Use only code you trust, since it can run commands. Save your work before switching.

T3 Code already helps you spot who needs you. By default, when a thread in the [Working section](https://github.com/pingdotgg/t3code/blob/main/docs/user/thread-sidebar.md) (beta) needs input, it moves to the top of Active. We like picturing that list as a room.

<figure class="mg" data-scene="tinydoors"><img src="/blog/assets/media/t3-code-but-fun/tinydoors.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A plain list with five gray lines hangs on an office wall. The first line swings open like a tiny door, and a small character climbs out, stretches and walks to a desk. The other lines open too. Soon five characters sit in the room, some labelled typing, one labelled waiting for you, and the list on the wall is empty. Tapping the scene plays it again."><figcaption>Same agents, same work. Three are typing. One is waiting for you.</figcaption></figure>

## Which apps make AI agents fun to watch?

Four, all free to download. Pixel Agents, Munder Difflin Classic, pixtuoid and Claude Office have MIT licensed code. Claude Office excludes its fan art. Munder Difflin Classic licenses some artwork separately, and Pro is closed source. Read on each project's own page on 30 Dec 2026:

| App | What you see | Which agents | How you get it |
| --- | --- | --- | --- |
| Pixel Agents | An office you furnish yourself, with a radio | Claude Code | Extension for VS Code 1.105 or later, or use Node 20 or later to run `npx pixel-agents` |
| Munder Difflin | A team with roles at their desks, in the theme you pick | Claude Code, Codex and more | Desktop app |
| pixtuoid | An office in your terminal, with a cat or a dog | 14 tools, Claude Code and Codex among them | `brew install pixtuoid` on a Mac or Linux. Windows support is experimental. Run pixtuoid and press **s** to connect your tool |
| Claude Office | Rooms, seasons and a boss who shouts your prompt | Claude Code in version 1.3.0. The newer source adds experimental support for Codex, Gemini CLI, OpenCode, Antigravity and Kimi | [Desktop installers](https://github.com/W17ant/Claude-Office/releases) or [source](https://github.com/W17ant/Claude-Office#other-ai-tools) |

**1. Pixel Agents.** [Pixel Agents](https://github.com/pixel-agents-hq/pixel-agents) had about 10,800 GitHub stars on 30 Dec 2026. Characters walk to their desks, type when the agent edits files and show a speech bubble when it needs you. You can also start agents from the office, draw your own characters and put on 8 bit music. Check **Settings, Agents, Permission Mode** before you start an agent. Auto is the default for sessions you start or resume there. Claude Code can allow or block actions without asking you, so review sensitive work yourself.

**2. Munder Difflin.** Ours. The office here isn't a view on top of other tools, it is how the app works: an orchestrator hands out tasks, and each agent has a role, a desk and a memory. Choose the look under **Simulation**, from an office to a plain view called Minimal. You can also ask an agent to build a theme for you. That is a Pro feature, and the free plan includes Pro features up to a monthly allowance.

**3. pixtuoid.** [pixtuoid](https://github.com/pixtuoid/pixtuoid) calls itself "a cozy pixel office where your AI coding agents come to life". Coworkers raise a `?` when they need you and nap when they are done. When the tool reports token use, paper piles up on the desk. Hover to see how many tokens pixtuoid counted.

**4. Claude Office.** [Claude Office](https://github.com/W17ant/Claude-Office) has a corridor, a lunch room and decorations for the season. When Claude asks for permission it raises a hand, and you can click **Allow** in the picture. Read what it asks first. A cute hand is still a permission prompt.

## Is a pixel office more than decoration?

It can be, for one reason: you see the state of many agents at a glance. Three states matter, so look for them before you choose:

1. **Working.** Leave it alone.
2. **Waiting for you.** Only this one should catch your eye or make a sound.
3. **Done.** Check the result, then give it the next task or close it.

If an app shows these three clearly, it earns its place on your second screen. If it only shows characters dancing, it is a screen saver. A fine one, but turn it off when the battery runs low.

<figure class="mg" data-scene="catnap"><img src="/blog/assets/media/t3-code-but-fun/catnap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a small sunny office one agent types, labelled working. A second has finished and naps with its head on the desk, labelled done, with the cat asleep on its back. A third holds a question mark on a stick higher and higher, labelled waiting for you, until it stands on its desk. A person looks up from lunch, walks straight to it and answers. Tapping the scene plays it again."><figcaption>One look tells you where to walk. The nap is well earned.</figcaption></figure>

## When should you stay with T3 Code?

Stay if you want to run several coding agents in one plain window, with phone apps and Git built in. We wouldn't swap that for a nicer picture. You can try a pixel office separately. Check which sessions it starts and what counts toward your plan. For the serious side, read [should you use T3 Code?](/blog/should-you-use-t3-code/)

## Why does fun matter with AI?

Because you learn a tool by using it, and people use what they like to open. The gap to close is large. METR, a research group, [measures](https://metr.org/time-horizons/) how long a software task AI agents can finish half the time, counted in the hours a human expert needs. That went from about 4 minutes in March 2023 to about 2 hours in April 2025 and about 12 hours in February 2026 (confidence interval of 5 to 61 hours). The straight line is our guess at how fast most of us learn what AI can do.

<figure class="mg" data-scene="thegap"><img src="/blog/assets/media/t3-code-but-fun/thegap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animated chart. A blue curve shows how long a software task AI agents can finish half the time, measured by METR: about 4 minutes in March 2023, 2 hours in April 2025, 12 hours in February 2026. A straight gray line, marked as our drawing and not a measurement, shows what most of us know AI can do. The space between them grows. A bridge labelled Munder Difflin climbs from the line up to the curve, and a person walks up it. Tapping the scene plays it again."><figcaption>The curve is METR's data. The straight line is our own drawing.</figcaption></figure>

We build Munder Difflin as a bridge over that gap: an agentic workspace for founders, engineers, product managers and anyone who works with their head, where you watch the agents and pick up what they can do. An office is a picture everybody understands. More about that in [the story behind our office](/blog/the-office-parody-behind-munder-difflin/) and our list of [agent offices on GitHub](/blog/ai-agent-office-github/).

[Munder Difflin](https://harnessmd.com/download?src=t3-code-but-fun&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More picks are in the [Comparisons hub](/blog/topics/comparisons/).

## Sources

The projects' own pages and METR's page linked above, read 30 Dec 2026. METR's chart data is under [CC BY 4.0](https://metr.org/time-horizons/), and METR says it no longer actively updates the page.

<link rel="stylesheet" href="/blog/assets/media/t3-code-but-fun/motion.css"><script defer src="/blog/assets/media/t3-code-but-fun/motion.js"></script>
