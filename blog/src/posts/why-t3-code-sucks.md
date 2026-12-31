---
title: "Why T3 Code Sucks to Use in 2027: 8 Open Bugs, With Links"
seoTitle: "Why T3 Code Sucks in 2027: 8 Open Bugs, With Links"
description: "Why T3 Code sucks for some heavy users. Eight open reports on crashes, disk writes and stuck agents, plus who might want to stay."
date: 2026-12-30
category: comparisons
categoryLabel: Comparisons
type: Technical
primaryKeyword: "why t3 code sucks"
secondaryKeywords: ["t3 code problems", "t3 code bugs", "t3 code not working", "t3 code review", "is t3 code safe"]
tags: ["Comparisons", "Claude Code", "Codex", "Open Source"]
faq:
  - q: "Does T3 Code really suck?"
    a: "Not for everyone. The app is free and open source. You pay your providers. One Hacker News user likes switching providers. GitHub users report trouble with long threads, delegated tasks and custom OpenCode permissions. Checked 30 Dec 2026."
  - q: "Is T3 Code safe to use?"
    a: "T3 Code is not a sandbox. Full access is the default, but projects and administrators can override it. Choose Supervised under Settings, Threads, New threads, Permissions. Check each thread and use a copy. Some reads still run without asking."
  - q: "Does T3 Code collect data?"
    a: "Yes. Default usage events exclude prompts, replies and file contents. Your provider receives code and prompts. Choose Off under Settings, General, Privacy & telemetry on desktop or web. Phone crash reports and connection traces have separate switches under Settings, About T3 Code, Diagnostics. Checked 30 Dec 2026."
  - q: "Why does T3 Code keep crashing?"
    a: "Users reported crashes on 0.1.16 and 0.1.17 when the server's JavaScript heap reached about 4 GB. The trigger is unclear. Update first. If it happens again, add your version and memory figures to issue #55883."
  - q: "Will these bugs be fixed?"
    a: "We don't know. T3 Code fixes a lot: version 0.1.18 of 26 Dec 2026 lists 2,398 changes. Some reports here already have a proposed fix. Open the link next to each one to see where it stands today."
---

T3 Code sucks for some users running many agents or long threads. Its bug tracker lists crashes near a 4 GB heap limit, about 965 GB of net writes in a month and delegated tasks that can wait days without explanation. With a few short threads you may never notice. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=why-t3-code-sucks&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/). So we make a rival app, and you should click our links instead of trusting us.

## What are the worst T3 Code problems right now?

Eight reports, all [open on GitHub](https://github.com/pingdotgg/t3code/issues) on 30 Dec 2026. Each comes from single users and their computers, so read them as "this can happen", not "this will happen to you".

| What goes wrong | What the report says | Who it hits |
| --- | --- | --- |
| [Heavy disk writes](https://github.com/pingdotgg/t3code/issues/44317) | On Linux, the 0.1.1 nightly logged 2,042 GB of writes on its main thread in 30 days, about 965 GB net. The database was 40 GB. | Heavy agent use |
| [It runs out of memory](https://github.com/pingdotgg/t3code/issues/55883) | After about 37 hours, 0.1.16 hit a JavaScript heap limit near 4 GB. Two more crashes on 0.1.17. | Servers that stay on |
| [Handed over tasks sit still](https://github.com/pingdotgg/t3code/issues/59388) | A task for an agent at its weekly limit stays on "starting" for days. Nothing says why. | Agents that delegate |
| [The parent agent gets no alert](https://github.com/pingdotgg/t3code/issues/22925) | A user saw an approval banner, but the parent agent got no notice. Another helper waited almost 69 minutes. | Agents that delegate |
| [Two agents, one folder](https://github.com/pingdotgg/t3code/issues/27065) | On 0.1.3, a fork shared the original working copy. Both threads edited the same files. | People who try two ways |
| [Undo breaks the thread](https://github.com/pingdotgg/t3code/issues/17423) | Go back past the point where Claude shortened its memory, and each new message fails. | Long Claude threads |
| [OpenCode rules ignored](https://github.com/pingdotgg/t3code/issues/11458) | [Auto asks by design](https://github.com/pingdotgg/t3code/blob/main/docs/user/providers-opencode.md). A user still got prompts for commands they had explicitly allowed. | OpenCode users |
| [Your network setting is ignored](https://github.com/pingdotgg/t3code/issues/13987) | In Auto and Auto-accept edits, Codex commands lost network access inside the sandbox despite the user enabling it. | Codex users |

On 28 Dec the first reporter said 0.1.14 cut stalls and canceled writes. Net writes per run stayed high, though workloads differed. A [December change](https://github.com/pingdotgg/t3code/pull/65096) reduced database page writes in a test.

<figure class="mg" data-scene="typist"><img src="/blog/assets/media/why-t3-code-sucks/typist.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small clerk at a typewriter writes down everything that happens in the office, even the cat's yawn. The finished pages pile up beside the desk, grow past the lamp and lift the ceiling. A tag on the pile reads 40 GB. A person opens the door, looks up and slowly closes it again. Tapping the scene plays it again."><figcaption>A diary is a good habit. This one needs its own room.</figcaption></figure>

## Is T3 Code buggy, or just popular?

Both, and you can't tell them apart from a count. On 30 Dec 2026 GitHub showed about 1,030 open and 15,000 closed issues, on a project that is under a year old and had about 117,800 stars. More users find more bugs. A closed issue isn't always a fixed one, either.

What a count does tell you: the app changes fast. Version 0.1.18 alone lists 2,398 changes. That is great when your bug is on the list, and tiring when you want a tool that behaves the same on Friday as it did on Monday.

## Can you trust T3 Code with your data?

More than in summer, and the way there was bumpy. The order of events, from its own repository:

* **May:** a user [reported in July](https://github.com/pingdotgg/t3code/issues/4123) that usage tracking was on by default despite the May [home page wording](https://github.com/pingdotgg/t3code/commit/3bdaa6e10046945ccc08264d2d6f3b81775efcb3) “No telemetry” and “Unless you opt in. Full stop.”
* **June:** a team member [said](https://github.com/pingdotgg/t3code/issues/1397#issuecomment-4782481328) they needed user counts and wrote “We will not make this easier to opt out of”.
* **24 Nov:** the team [merged a change](https://github.com/pingdotgg/t3code/pull/42299) to stop analytics reading sign in files for hashed Codex workspace and Claude machine IDs. Older installs needed an update.
* **Today:** the settings have three levels, **Off**, **Minimal** and **Full**. Minimal is the default. The [docs](https://github.com/pingdotgg/t3code/blob/main/docs/user/telemetry.md) exclude prompts, replies and file contents from usage events. You can include conversation text in feedback you approve.

Administrators or environment variables can lock the setting.

## Which limits are there on purpose?

Four things that aren't bugs, and that you should know before you move in:

* **[Full access](https://github.com/pingdotgg/t3code/blob/main/docs/user/permission-modes.md) is the default.** Commands can run without asking. Projects, administrators and providers can limit access.
* **No official support for coding with local models**, says the [FAQ](https://github.com/pingdotgg/t3code/blob/main/docs/user/faq.md). One user [reports using one through OpenCode](https://github.com/pingdotgg/t3code/issues/11458#issuecomment-7674798114), with repeated prompts. Local models can write [small texts such as thread titles](https://github.com/pingdotgg/t3code/blob/main/docs/user/text-generation.md).
* **The computer with the agents must stay on**, also when you use the phone app.
* **Your feature idea may wait.** Features need "an approved discussion first", says the [README](https://github.com/pingdotgg/t3code).

<figure class="mg" data-scene="bench"><img src="/blog/assets/media/why-t3-code-sucks/bench.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent with a briefcase sits on a bench under a sign that says starting. Outside the window the sun goes down and comes up again, three times. The agent grows a tiny beard. In the next room a second agent sits by the phone and waits for news, and neither knows about the other. A person opens the door between the rooms, and both jump up. Tapping the scene plays it again."><figcaption>The worst bug isn't a crash. It's silence.</figcaption></figure>

## What can you do if you want to stay?

Six steps, about ten minutes:

1. **Update**, on the computer that runs the agents too.
2. Set **Settings > Threads > New threads > Permissions** to **Supervised**. Check each thread.
3. On desktop or web, stop usage events under **Settings > General > Privacy & telemetry > Off**. Check connected computers too. Phone reports have separate switches under **Settings > About T3 Code > Diagnostics**.
4. Look at the size of `statev2.sqlite` in `.t3/userdata` in your home folder. Note it and check again in a week. Size measures space used, not total writes.
5. Before you hand a task to another agent, look at that agent's usage limit.
6. Start a new thread with its own working copy instead of a fork, when two agents should try the same thing.

## Who should skip T3 Code?

Skip it if you want agents that work in a chain for hours while you do something else, or if your work isn't mostly code. Keep it if you sit in front of a few coding threads. [One user](https://news.ycombinator.com/item?id=51004942) likes switching providers and reports a long stretch without bugs. T3 Code is free. You pay your providers. Both sides are in [should you use T3 Code?](/blog/should-you-use-t3-code/), and other apps in our [T3 Code alternatives](/blog/t3-code-alternatives/).

There is a bigger reason tools like this feel rough. METR, a research group, [measures](https://metr.org/time-horizons/) how long a software task AI agents can finish half the time, in hours of human expert work: about 4 minutes in March 2023, 2 hours in April 2025 and 12 hours in February 2026 (confidence interval of 5 to 61 hours). Apps and people are running after that curve.

<figure class="mg" data-scene="thegap"><img src="/blog/assets/media/why-t3-code-sucks/thegap.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animated chart. A blue curve shows how long a software task AI agents can finish half the time, measured by METR: about 4 minutes in March 2023, 2 hours in April 2025, 12 hours in February 2026. A straight gray line, marked as our drawing and not a measurement, shows what most of us know AI can do. The space between them grows. A bridge labelled Munder Difflin climbs from the line up to the curve, and a person walks up it. Tapping the scene plays it again."><figcaption>The curve is METR's data. The straight line is our own drawing.</figcaption></figure>

We want [Munder Difflin](https://harnessmd.com/download?src=why-t3-code-sucks&cta=end) to be a bridge: an agentic workspace for engineers, founders and anyone who does knowledge work, with one orchestrator, agents with roles and one Inbox for their questions. It runs engines such as Claude Code and Codex on subscriptions you already pay for. It has bugs too, and [our list](https://github.com/HarnessMD/munder-difflin/issues) is just as public. More in the [Comparisons hub](/blog/topics/comparisons/).

More on this: see our [AI agent guides for engineers](/blog/for/engineers/).

## Sources

T3 Code's repository, docs and bug tracker and METR's page, linked above and read 30 Dec 2026. METR's chart data is under [CC BY 4.0](https://metr.org/time-horizons/), and METR says the page is no longer actively updated.

<link rel="stylesheet" href="/blog/assets/media/why-t3-code-sucks/motion.css"><script defer src="/blog/assets/media/why-t3-code-sucks/motion.js"></script>
