---
title: "Codex Reset: When Your Limits Reset and How to Check"
seoTitle: "Codex Reset: When Limits Reset and How to Check"
description: "Codex reset rules, checked 27 Dec 2026: which limit comes back when on Go, Plus, Pro and Business, where to see the time, and when to spend a banked reset."
date: 2026-12-27
updated: 2026-12-29
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "codex reset"
secondaryKeywords: ["codex usage reset", "codex limit reset", "codex reset tracker", "codex banked reset", "codex global reset"]
tags: ["Guides", "Codex", "solopreneurs", "Cost"]
faq:
  - q: "When does Codex reset on ChatGPT Plus?"
    a: "At the times shown in Settings, Usage. Plus has a five hour allowance and a weekly one. OpenAI's usage limits article, read 27 Dec 2026, says Plus accounts with shared usage need room in both, and that the five hour reset doesn't refill the weekly allowance."
  - q: "How long does a banked Codex reset last?"
    a: "Until the expiration date and time shown in your account or in the offer. It differs by offer: OpenAI's resets article says the ChatGPT Business banked reset of 24 Nov 2026 expired seven days after it was added to each eligible account."
  - q: "Why did my Codex reset date change?"
    a: "A reset can restart a usage period, and the new schedule then replaces the old one. OpenAI's resets article, read 27 Dec 2026, adds that the time shown before a new period starts may be an estimate. A changed date alone does not mean a banked reset was used."
  - q: "Can OpenAI Support reset my Codex limit?"
    a: "No. OpenAI's article on using Codex with a ChatGPT plan, read 27 Dec 2026, says Support does not reset ChatGPT or Codex usage limits. If the time in Settings, Usage has passed, no other limit applies and Codex still won't run, it says to contact Support."
  - q: "Do two Codex resets add up?"
    a: "No. A reset brings an allowance back to 100% and no further. OpenAI's resets article, read 27 Dec 2026, says a banked reset and a global reset do not add together to give you 200%."
---

Your Codex reset comes at the time shown in ChatGPT under Settings, Usage. What comes back depends on your plan: Plus has a five hour and a weekly limit, Pro only a weekly one. A saved "banked" reset can refill it sooner. This page is for solopreneurs who just hit a limit. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=codex-reset&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Where do I check my Codex usage reset time?

Open Settings, then Usage in ChatGPT: it shows your remaining allowance and your reset times, per OpenAI's [usage limits article](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits), read 27 Dec 2026. Two more places:

* **The usage dashboard,** at `chatgpt.com/codex/settings/usage`, linked from OpenAI's [Codex pricing page](https://learn.chatgpt.com/docs/pricing).
* **The Codex CLI.** In an active session, `/status` shows your remaining limits. `/usage` shows token activity and lets you redeem a saved reset.

Before a new usage period starts, the time shown may be an estimate and can change, says OpenAI's [resets article](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex), read 27 Dec 2026.

## When does my Codex limit reset?

It depends on your plan. OpenAI's resets article lists these allowances for Codex:

| Plan | Allowances |
| --- | --- |
| Go | Monthly |
| Plus, Business Standard | Five hour and weekly |
| Pro 100, 200 and 500, Business Premium | Weekly, shared with ChatGPT |

On Plus the 5 hour and weekly periods can end at different times. With shared usage you need room in both, and the 5 hour reset doesn't refill the weekly allowance. So you can sit out the afternoon and still find the door shut.

<figure class="mg" data-scene="locks"><img src="/blog/assets/media/codex-reset/locks.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small agent stands at a cupboard door with two padlocks, labelled 5 hour and weekly. The small lock springs open and the agent pulls, but the door stays shut, with the label you need room in both. Then the big lock opens too, the door swings wide and the agent fills its tool belt. Tapping the scene plays it again."><figcaption>Plus with shared usage: both limits need room, per OpenAI.</figcaption></figure>

See [Codex pricing](/blog/codex-pricing/) for message estimates, and [Codex and Claude Code limits compared](/blog/codex-vs-claude-code-usage-limits/) if you use both.

## What does your screen mean, and what should you do?

Find your line. The meanings come from OpenAI's articles; the last column is our advice.

| What you see | What it means | What to do |
| --- | --- | --- |
| Five hour limit empty, weekly has room | Only the short limit stopped you | Wait. Keep your banked reset, unless it expires first |
| Weekly limit empty | A five hour reset won't help | Use a banked reset, or credits if eligible, or wait |
| "1 reset available" | One is saved. Nothing is refilled yet | Read what it covers and when it expires |
| "Reset received" in History | One was added. It may be used or expired | Look under Available |
| News of a global reset, no change for you | You may not be in the offer | Reopen Usage, check the account, read the offer |

## What is a banked reset, and when should you spend it?

A banked reset is a free, one time reset saved to your account, and you choose when to use it before it expires. The rules, from OpenAI's resets article, read 27 Dec 2026:

* **What it refills.** A full one brings each covered allowance that is below 100% back to 100%. With shared usage, that includes ChatGPT.
* **When it works.** From Usage settings, at least one covered allowance must have less than 80% left. With 80% or more left: not yet. Under 80% left: you can use it. In the last 48 hours before it expires, anything below 100% is enough.
* **What it moves.** If a weekly period due to end on Friday restarts on Tuesday, the next refresh is the following Tuesday.
* **Where to use it.** Settings, Usage & billing in the desktop app, Usage settings on the web, or `/usage` in the CLI, if your version shows it. Not in the mobile app.

<figure class="mg" data-scene="spare"><img src="/blog/assets/media/codex-reset/spare.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A robot works at a desk beside a glass case that holds one fresh battery, labelled 1 banked reset. The robot tries the case while its own bar is nearly full and the case stays shut, labelled 80% or more left: not yet. Its bar runs down, the case swings open, labelled under 80% left: you can use it, and the robot swaps the battery. The case is empty now. Tapping the scene plays it again."><figcaption>1 banked reset, used once. The rule relaxes in its last 48 hours.</figcaption></figure>

Our advice: spend it when the weekly limit is nearly empty, the refresh is days away and a client is waiting. Keep it when only the five hour limit is empty, or when the weekly refresh is due tomorrow, unless it expires first.

In the desktop app, **Allow your assistant to use resets** lets you ask Codex to use one, once your main five hour or weekly allowance is at 10% or less. Leave it off to decide yourself.

## What does a global reset mean for my account?

It means OpenAI refilled a limit directly, with nothing to redeem, if your account and that limit were in the offer. OpenAI also calls it an automatic reset, and says "global" does not mean every account or every limit. Being on the same plan as someone who got one guarantees nothing. It leaves no entry in History.

Resets don't stack. In OpenAI's example, you use a banked reset, spend 5%, and then a global reset arrives. You go from 95% to 100%, never 200%, and you don't get the banked one back.

<figure class="mg" data-scene="topup"><img src="/blog/assets/media/codex-reset/topup.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A coffee trolley labelled global reset rolls in by itself. At the first desk a mug marked 95% gets one small splash and reads 100%, while a second mug held out next to it stays empty, labelled never 200%. The trolley passes the second desk without stopping, labelled not every account, and fills the mug at the third. Tapping the scene plays it again."><figcaption>A global reset fills to 100% and stops, and not every account gets one.</figcaption></figure>

## Can a Codex reset tracker tell me when mine is due?

No. A tracker can report an offer, but your own Usage page is where OpenAI tells you to check your next refresh. OpenAI picks the accounts, limits and timing for each offer, and free resets have no guaranteed availability or schedule. So don't promise a client Monday delivery on a rumoured holiday reset. For example, on 28 Dec 2026 the [Retro AI Tracker](https://retroaitracker.com/codex-resets/2026-12-28-reset-completed) listed a reset as completed, going by a post of 27 Dec at 4:04 p.m. Pacific time. Which plans got it was not stated.

## Can I buy a Codex reset?

Not right now: OpenAI's resets article, read 27 Dec 2026, says purchases of instant resets are paused. Credits are different: eligible Plus and Pro users can buy them without changing plans. Check your balance first, because Codex can automatically use credits you already have past the limit.

## What can you do while you wait?

Get the next task ready, so the first message after the reset counts. On Plus, Pro and Business with shared usage, Instant text chats in ChatGPT still work, though they won't restart a Codex task. Paste this with your notes:

```text
Turn these notes into a task for a coding agent: the goal, the files it may touch, what must not change, and how I will check it is done. Ask me for anything missing.
```

You can also move the work. [Munder Difflin](https://harnessmd.com/download?src=codex-reset&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. It does not raise OpenAI's limit. More how to pages: our [Guides hub](/blog/topics/guides/).

## Sources

All from OpenAI, read 27 Dec 2026:

* [How resets work in Codex](https://help.openai.com/en/articles/20001498-how-resets-work-in-codex)
* [Understanding ChatGPT and Codex shared usage limits](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits)
* [Using Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan)
* [Codex pricing](https://learn.chatgpt.com/docs/pricing)
* [Codex CLI commands](https://learn.chatgpt.com/docs/developer-commands?surface=cli)

<link rel="stylesheet" href="/blog/assets/media/codex-reset/motion.css"><script defer src="/blog/assets/media/codex-reset/motion.js"></script>
