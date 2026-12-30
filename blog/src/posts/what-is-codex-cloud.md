---
title: "What Is Codex Cloud? Plans, Setup and iPhone App Previews"
seoTitle: "What Is Codex Cloud? Plans, Setup and iPhone Previews"
description: "Codex Cloud runs coding tasks on OpenAI's computers while yours sleeps. Which ChatGPT plans have it, how to start and what the new iPhone app preview can do."
date: 2026-12-30
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "codex cloud"
secondaryKeywords: ["what is codex cloud", "codex mobile", "codex web", "codex cloud vs local", "codex ios app"]
tags: ["Concepts", "Codex", "OpenAI", "Automation"]
faq:
  - q: "Is Codex Cloud free?"
    a: "No. OpenAI's help center, read 29 Dec 2026, says Codex Cloud is not included with ChatGPT Free or Go. Eligible Plus, Pro, Business, Enterprise, Healthcare and Education accounts can use it, subject to rollout and workspace settings."
  - q: "Can I build an iPhone app with Codex without a Mac?"
    a: "With Codex Cloud on Plus, Pro or Business, you can try a prototype without a Mac. OpenAI says the preview runs in your browser and doesn't install the app. To build, sign and install the native app you need a Mac with Xcode."
  - q: "Does Codex Cloud keep working when my laptop is closed?"
    a: "Yes. The task runs on OpenAI's computer, so it can keep working while yours is asleep. That is not true when you control your own computer from your phone: then your computer has to stay awake and online."
  - q: "Is Codex Cloud the same as Codex on the web?"
    a: "Not quite. The cloud is where the task runs, and the web is one place to start it. You can also start a cloud task from the ChatGPT desktop app or from Codex in the ChatGPT mobile app."
  - q: "Can Codex Cloud preview an Android app?"
    a: "Not with this preview. OpenAI's help page, read 29 Dec 2026, says it supports iPhone and iPad apps, and that Android and Apple Watch previews aren't supported."
---

Codex Cloud runs coding tasks on OpenAI's computers. Tasks run in separate workspaces and can continue while your laptop is asleep. On 28 December 2026, OpenAI added browser previews of iPhone and iPad apps for Codex Cloud users on Plus, Pro and Business. Checked 29 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-codex-cloud&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Codex Cloud, and how is it different from local Codex?

The difference is whose computer does the work. Local Codex works on your own machine, in the terminal, your code editor or the ChatGPT desktop app. Codex Cloud gives each task a computer at OpenAI.

| | Codex Cloud | Local Codex |
| --- | --- | --- |
| Where it runs | On a computer OpenAI manages | On your computer |
| When your computer sleeps | The task can go on | The task needs your computer awake |
| What it starts with | A default or published environment | Local files or a chat without a project |
| ChatGPT plan | Eligible plans from Plus up | Free and Go included in the desktop app, subject to rollout |

[Local messages and cloud tasks](https://learn.chatgpt.com/docs/pricing) share your plan allowance. Cloud tasks may use more. API key sessions are billed separately.

<figure class="mg" data-scene="hammock"><img src="/blog/assets/media/what-is-codex-cloud/hammock.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person closes a laptop labelled asleep and climbs into a hammock. On a small cloud above, an agent keeps knitting a long scarf labelled the task, until the scarf reaches down and covers the person like a blanket. Tapping the scene plays it again."><figcaption>Your computer can sleep. The task runs on OpenAI's.</figcaption></figure>

## Which ChatGPT plans include Codex Cloud?

Plus, every Pro tier, Business, Enterprise, Healthcare and Education, if your account is eligible. OpenAI's [help center](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan) adds "subject to rollout and workspace settings", and says Free and Go don't include it. Enterprise cloud access is off by default unless an admin enabled it. Existing settings carry over.

[Default machine sizes](https://learn.chatgpt.com/docs/environments/cloud-environments) vary by plan. Enterprise can request custom sizes.

| Plan | Processor cores (virtual) | Memory | Disk |
| --- | --- | --- | --- |
| Plus, Edu Plus | 2 | 8 GiB | 8 GiB |
| Pro, Business, Enterprise, Edu, Edu Pro | 4 | 16 GiB | 32 GiB |

For prices, see our [Codex pricing](/blog/codex-pricing/) page.

## How do you start a Codex Cloud task?

Outside a project, you can skip choosing a repository (where code is stored) if the default environment appears.

1. **On the web or in the desktop app,** open a new chat and choose **Work in**, then **Cloud**. On mobile, open **Codex** in ChatGPT and choose **Cloud** if available.
2. **Pick an environment** for tools and access. In Enterprise, pick an accessible published environment. Elsewhere, choose **Default environment** if offered or a published setup.
3. **Describe a small task** and ask for a test.
4. **Read the result** before you use it, and ask for changes in the same chat.

No environment listed? Ask your admin for access or choose **Create environment** on web or desktop. Select repositories, then **Get started**. Codex installs tools and tests the setup. Review, save and select **Publish** for reuse.

## Can Codex Cloud preview an iPhone app?

Yes, if you have Codex Cloud on Plus, Pro or Business. OpenAI's [Codex Cloud help page](https://help.openai.com/en/articles/20001545-using-codex-cloud) says you can try an iPhone or iPad app in your browser without setting up Xcode, Apple's own tool for building apps. Paste this into a cloud task and change the first line:

```
Build a small iPhone app: a packing list for a weekend trip.
Three screens at most. No sign in, no payments, sample data only.

Show me a preview when the first screen works.
After each change, tell me in two sentences what is different.
Ask me before you add an outside service or anything that costs money.

At the end, list what the preview can't show, and what is
still to do on a Mac with Xcode before anyone can install it.
```

Tap through the preview and say what you want changed. To try it on your phone, open the private link from the chat, signed in with the account that owns the cloud environment.

**What the preview is not:**

* **It isn't an installed app.** To build, sign and install it, you need a Mac with Xcode.
* **It may not show everything.** [9to5Mac](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/) reports that it supports only a part of SwiftUI, Apple's toolkit for app screens.
* **It isn't for Android or Apple Watch.** OpenAI says those previews aren't supported.

<figure class="mg" data-scene="showroom"><img src="/blog/assets/media/what-is-codex-cloud/showroom.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a bright showroom a person steers a small car that stands on rollers, under a sign that says preview. The wheels spin and the car stays where it is. An agent rolls in a ramp to the street with a sign that says Mac with Xcode. Tapping the scene plays it again."><figcaption>You can try the controls. To get the app on the road, you need a Mac with Xcode.</figcaption></figure>

Want to offer it to others? Read our [App Store rejection checklist](/blog/app-store-rejection-checklist/) early.

## Can you use Codex on your phone?

Yes, subject to rollout and workspace settings.

* **Cloud:** you pick an environment and the work runs at OpenAI. Your computer isn't involved.
* **Remote control:** [Connect your iOS or Android phone](https://learn.chatgpt.com/docs/remote-connections) to a Mac or Windows PC. Keep the computer awake and online with the ChatGPT desktop app running under the same account and workspace.

## What should you watch out for?

The first point can cost you your work:

* **Save your work.** By default, you can recover the computer's saved state for up to 7 days after you last started a turn or resumed the task. New tasks omit uncommitted changes. Keep a copy outside the task or confirm your changes reached your repository online.
* **Limit internet access.** Under **Network access**, turn off **Allow unrestricted internet access**. As needed, enable **Allow package manager domains** or add hosts under **Additional allowed domains**. Save and test during setup. Publish or republish, then verify access in a new task.
* **Protect keys.** With network secrets, programs get a placeholder. Only allowed domains receive the key over HTTPS on port 443. Environment variables give programs the actual value.
* **Check before sharing in Enterprise.** Colleagues can use prepared files and may gain access through the environment's credentials and connections. Sharing excludes personal vault values and your tasks.
* **Know the old version.** Code Review, Security Review and existing Linear and GitHub workflows still use Codex Cloud (Legacy). OpenAI plans to deprecate it.

<figure class="mg" data-scene="chalk"><img src="/blog/assets/media/what-is-codex-cloud/chalk.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent draws a big chalk picture on the ground beside a sign that says 7 days. A person takes a photo and puts it in an album labelled your repository. Rain washes the chalk away, and the person and the agent look at the photo under an umbrella. Tapping the scene plays it again."><figcaption>The cloud computer isn't an archive. Keep what matters in your repository.</figcaption></figure>

## Is Codex Cloud worth using for you?

It is, if you already pay for an eligible plan and your tasks run long, or you often start them away from your desk. Stay local if the project lives only on your computer or needs tools and skills you keep there. For confidential data, ask whoever is responsible first: even local tasks can send text to OpenAI.

New to Codex? Start with [what Codex is](/blog/what-is-codex/). More explainers: our [Concepts hub](/blog/topics/concepts/).

[Munder Difflin](https://harnessmd.com/download?src=what-is-codex-cloud&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* OpenAI, [Using Codex Cloud](https://help.openai.com/en/articles/20001545-using-codex-cloud), read 29 Dec 2026
* OpenAI, [Using Codex with your ChatGPT plan](https://help.openai.com/en/articles/11369540-using-codex-with-your-chatgpt-plan), read 29 Dec 2026
* OpenAI, [Codex Cloud](https://learn.chatgpt.com/docs/cloud) and [Cloud environments](https://learn.chatgpt.com/docs/environments/cloud-environments), read 29 Dec 2026
* OpenAI, [Remote connections](https://learn.chatgpt.com/docs/remote-connections) and [Pricing](https://learn.chatgpt.com/docs/pricing), read 29 Dec 2026
* 9to5Mac, [ChatGPT now lets you prototype iPhone apps right on your iPhone](https://9to5mac.com/2026/12/28/codex-cloud-iphone-ipad-app-previews/), 28 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-codex-cloud/motion.css"><script defer src="/blog/assets/media/what-is-codex-cloud/motion.js"></script>
