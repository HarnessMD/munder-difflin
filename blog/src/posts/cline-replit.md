---
title: "Cline Is Joining Replit: What to Do Before 15 January"
seoTitle: "Cline Joins Replit: What to Do Before 15 January 2027"
description: "Cline credits and ClinePass end on 15 January 2027. The open source agent stays, in maintenance mode. What stops, what keeps working, and a list to copy."
date: 2026-12-31
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "cline replit"
secondaryKeywords: ["clinepass", "is cline shutting down", "is cline free", "cline pricing", "cline credits refund", "replit acquires cline"]
tags: ["Guides", "Open Source", "Cost", "IDE Agents"]
faq:
  - q: "Is Cline shutting down?"
    a: "Cline accounts, Cline credits and ClinePass are winding down. The agent still works with a model provider you connect, and its code stays on GitHub. But it is in maintenance mode, and security fixes are no longer guaranteed, says Cline's security policy, read 27 Dec 2026."
  - q: "Can I get a refund for Cline credits or ClinePass?"
    a: "You can ask on Cline's refund page. Its rules, read 27 Dec 2026: monthly ClinePass in full if you've used less than 50% of this billing cycle's allowance, annual ClinePass for the current and unused months, and purchased credits without bonus credits. Active Teams purchases are refunded automatically."
  - q: "Is Cline free?"
    a: "The open source software is, and so is running a local model on your own computer. With another provider, you pay that provider's price. Cline's old pricing page now leads to its announcement. Checked 27 Dec 2026."
  - q: "Can Cline use ChatGPT?"
    a: "Yes, with an OpenAI subscription. Cline's docs, read 27 Dec 2026, list a provider called OpenAI Codex that signs in with your OpenAI account. It needs no API key, and the models depend on your plan."
  - q: "When does Cline delete my data?"
    a: "By 12 February 2027, say Cline's docs, except what it must keep for legal, tax, security or other legitimate business reasons. Task history and settings in the extension, CLI and desktop app stay on your computer."
---

Cline is joining Replit. Your Cline credits and ClinePass work until 15 January 2027. Then they end, and so does sign in. The open source agent still works with your own key or a local model, in maintenance mode. For developers who still have credits or a ClinePass: what to do, in the right order. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=cline-replit&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Is Cline shutting down after joining Replit?

The accounts are winding down. The agent keeps working, in maintenance mode. From [Cline's docs](https://docs.cline.bot/joining-replit), read 27 Dec 2026:

| What | What happens |
| --- | --- |
| New accounts, buying credits, new ClinePass subscriptions | Closed since 16 December 2026 |
| ClinePass renewal, automatic credit top up | Stopped on 16 December 2026 |
| Cline Cloud tasks | No new ones since 16 December 2026, and existing sessions no longer appear in the apps |
| Cline credits and ClinePass | End on 15 January 2027 |
| Sign in, account dashboard, connectors in Cline Desktop such as Gmail | Stop on 15 January 2027 |
| VS Code extension, JetBrains plugin, CLI, desktop app | Work with any model provider you connect |
| Your tasks, history, settings, saved API keys | Not affected |

## What should you do before 15 January 2027?

Settle the money first, then connect another provider. The docs name a day and no hour, so aim to finish by 14 January.

```text
THIS WEEK
[ ] Sign in at app.cline.bot. Write down your credit balance, your
    ClinePass dates and how much of the allowance you've used.
[ ] Before you use ClinePass or credits again, read the rules at
    app.cline.bot/refund-request. Monthly ClinePass: full refund if
    you've used less than 50% of this billing cycle's allowance.
[ ] Decide: use it up by 14 January, or stop now and ask for a refund.
[ ] Asking? Save the ticket number, the date and the answer. Cline
    says it reviews requests within two weeks.
[ ] Update Cline everywhere you use it: VS Code, JetBrains, CLI,
    desktop app.

BY 14 JANUARY
[ ] Connect another provider or a local model. Run one small task.
[ ] Search your scripts and CI for api.cline.bot, cline-pass/ and
    CLINE_API_KEY, and for cline commands that name no provider
    (the CLI's default is cline). Check and move them.
[ ] Save what you need from your account, such as payment history.
[ ] Cline Desktop: list what Gmail and other connectors do for you.
    Find another way.

LAST, AND ONLY IF YOU WANT TO
[ ] Close your account, once your credits are spent or refunded.
```

<figure class="mg" data-scene="locker"><img src="/blog/assets/media/cline-replit/locker.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. At a sunny swimming pool, a swimmer in flippers hands in the locker key, then sees snow outside while their coat is still in the locked locker. It all rolls back: now they first take out the coat and a small bag of coins, labelled refund first, and hand in the key at the end, labelled account last. Tapping the scene plays it again."><figcaption>Refund first, account last.</figcaption></figure>

The order is refund first, account last: under [Cline's terms](https://cline.bot/tos), closing an account gives you no right to a refund, unless the law does. You don't have to close anything: Cline says it deletes account data by 12 February 2027, except what it must keep for legal, tax, security or other legitimate business reasons.

Three details that are easy to miss:

* **Old versions fail without a reason.** After 15 January, a version that doesn't know about the change won't explain why a request on Cline credits or ClinePass fails.
* **Updating can stop your CI.** Since [CLI 3.0.77](https://github.com/cline/cline/releases/tag/cli-v3.0.77), a run with nobody at the keyboard exits with an error in a folder you haven't trusted. `CLINE_TRUST_WORKSPACE=1` allows it, and the folder's rules, skills, hooks and plugins then load automatically. Set it only for code you trust, never for pull requests from strangers.
* **There's a coupon.** [Cline's announcement](https://cline.bot/announcement) promises ClinePass users one free month of Replit Core. Read its terms before you redeem it.

## Do your own API keys and local models keep working?

Yes, say Cline's docs: saved API keys aren't affected, and the apps work with any model provider you connect. Your options:

* **A key you already have,** from Anthropic, OpenAI, Google Gemini or another provider. Select the provider in Cline's settings and paste your own key there, never into a chat or a repository.
* **OpenRouter,** the docs' suggestion if you're not sure. The model Cline selects there by default is a paid one. For a free start, pick `openrouter/free`. OpenRouter limits free requests per day.
* **A local model** with Ollama or LM Studio, with no account and no key. In VS Code, JetBrains, Cline Desktop and the CLI, Cline can check your hardware and set one up. The smallest one it recommends needs about 10 GB of memory, the best all round one about 23 GB. Our page on [Ollama for coding](/blog/is-ollama-good-for-coding/) says what to expect.

<figure class="mg" data-scene="coffee"><img src="/blog/assets/media/cline-replit/coffee.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A delivery bike brings a paper bag, labelled credits and ClinePass, to a developer with a small blue coffee machine on their desk. A calendar flips to 15 January and the rider waves and leaves. The machine is still there. The developer fills it from their own jar, labelled your own key, and it makes the next cup. Tapping the scene plays it again."><figcaption>One delivery ends. The machine stays on your desk.</figcaption></figure>

To continue an older task that ran on Cline credits or ClinePass, choose another provider first.

## What about Cline Teams and Enterprise?

Active Teams purchases are refunded automatically, and the plan works until 15 January 2027, say the docs. Enterprise customers are contacted separately. If that's you, ask for the date that applies to your single sign on and to the provider settings your admins manage in Cline's hosted console.

## Is the open source project still being worked on?

Not actively. Cline's [security policy](https://github.com/cline/cline/blob/main/SECURITY.md) says the project has been in maintenance mode since 16 December 2026. It is "no longer under active development, and security fixes are no longer guaranteed". Who says what, read 27 Dec 2026:

* **Cline:** the source code and documentation "remain available on GitHub", under Apache 2.0.
* **Replit,** in its [announcement](https://replit.com/news/replit-acquires-cline) and [press release](https://www.prnewswire.com/news-releases/replit-acquires-cline-to-accelerate-enterprise-ai-software-development-302968607.html) of 16 December: it has acquired Cline, which "will remain open source under the Apache 2.0 license", and the entire Cline team joins Replit immediately.
* **The [repository](https://github.com/cline/cline):** it isn't archived. The newest VS Code extension release, 4.1.30, and the newest change on the main branch are both from 16 December.

So the licence and the code are promised, updates aren't: fixes for serious issues come "at our discretion", says the policy. One more limit: the README says the JetBrains plugin isn't open source at the moment.

## Should you move now or wait?

It depends on who supplies your model today:

* **Your own key or a local model:** update now. Your model keeps working after 15 January, so there's no rush. But security fixes aren't guaranteed: if you use Cline for work, start comparing other tools.
* **Cline credits, ClinePass or Cline's free models:** connect another provider now, while the old one still works.
* **You need supported software:** compare now. Cline's policy says no version is actively supported. Start with our [Cline alternatives](/blog/cline-alternatives/) or [Kilo Code vs Cline](/blog/kilo-code-vs-cline/).

<figure class="mg" data-scene="trapeze"><img src="/blog/assets/media/cline-replit/trapeze.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a small bright circus tent, a developer in a sequin suit swings on a trapeze bar labelled ClinePass. A small agent sends over a second bar, labelled another provider. The developer holds both for a moment, then lets go of the first one and lands safely on the platform. Tapping the scene plays it again."><figcaption>Catch the new bar before you let go of the old one.</figcaption></figure>

[Munder Difflin](https://harnessmd.com/download?src=cline-replit&cta=end) doesn't run Cline. It runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026: the pages linked above, and Cline's docs on [providers](https://docs.cline.bot/getting-started/authorizing-with-cline), [OpenAI](https://docs.cline.bot/provider-config/openai) and [Enterprise settings](https://docs.cline.bot/enterprise-solutions/configuration/remote-configuration/overview).

<link rel="stylesheet" href="/blog/assets/media/cline-replit/motion.css"><script defer src="/blog/assets/media/cline-replit/motion.js"></script>
