---
title: "What Is DSH Go? What Runs on Your Phone, and Is It Safe"
seoTitle: "What Is DSH Go? Install, Safety and What Runs on a Phone"
description: "DSH Go puts DeepSeek Harness, Claude Code and Codex in one phone and desktop app. What runs where, how to install it, what it sends, and what to switch off."
date: 2026-12-25
category: concepts
categoryLabel: Concepts
type: Technical
primaryKeyword: "dsh go"
secondaryKeywords: ["dsh-go", "deepseek harness mobile", "deepseek harness android", "deepseek harness ios", "claude code on phone", "is dsh go safe"]
tags: ["Concepts", "Open Source", "Claude Code", "Security"]
faq:
  - q: "Is DSH Go made by DeepSeek?"
    a: "No. Its README, read 25 Dec 2026, calls it an unofficial community client that is not affiliated with or endorsed by DeepSeek. It is built on DeepSeek Harness, which DeepSeek does make."
  - q: "Is DSH Go free?"
    a: "The app is free, and its core is open source under AGPL-3.0. Model use is separate: requests go to the provider you set up and follow that provider's pricing, per the README, read 25 Dec 2026."
  - q: "Does DSH Go work on iPhone?"
    a: "Yes, on iOS 15 or later, but the README lists only an unsigned build. You download an unsigned IPA file and sign it yourself, or build it from source. The project's iOS notes, read 25 Dec 2026, say a free Apple Personal Team signature lasts 7 days and covers up to 3 devices."
  - q: "Does the AI model run on my phone?"
    a: "The agent can run on the phone, but the model is a separate service that you choose. The project's security policy, read 25 Dec 2026, says running the engine on the phone does not mean model requests stay on the device."
  - q: "What is the difference between DSH Go and DSH-TUI?"
    a: "DSH-TUI is a terminal interface for DeepSeek Harness by the same author. DSH Go is the app for phones and desktops."
---

For engineers: DSH Go is a free community app that puts DeepSeek Harness, Claude Code, Codex and other coding agents on a phone or desktop. The agent can work on the phone itself or on your computer. Our view: connect it to a computer first, and leave phone control off. Checked 25 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-dsh-go&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is DSH Go?

DSH Go is an unofficial client for DeepSeek Harness (`dsh`), the open source agent tool from DeepSeek. The [README](https://github.com/ccch1mneyyy/dsh-go), read 25 Dec 2026, gives the basics:

* **Agents:** DSH, plus Claude Code, Codex, Antigravity, Gemini CLI, OpenCode, Qwen Code, Goose, Pi and custom agents that speak ACP (Agent Client Protocol).
* **Devices:** Android, iPhone, HarmonyOS, Windows, macOS and Linux.
* **Licence:** AGPL-3.0 for the core, MIT for the SDK and examples. The AGPL does not cover the name, logo or mascots.
* **Extras:** a shared room for agents on several devices, plugins, pets and a companion character. Simple mode can hide pets, the companion and a few more.

The repo was created on 25 Oct 2026 and showed 76,412 stars on 25 Dec 2026, with version 2.3.3 released two days before.

## Does DSH Go run on the phone, or on your computer?

Either one, and you choose the first time you open it. The project's [host guide](https://github.com/ccch1mneyyy/dsh-go/blob/main/docs/guide/en/03-engine-hosts.md), read 25 Dec 2026, describes two ways to run an agent:

* **This phone:** the app installs its runtime and the agent works on the phone. Android gets an Ubuntu system; on an iPhone, Linux is optional.
* **Remote host:** the agent works on your computer or server and the phone is the screen. You connect over SSH, or through DSH Remote, which the guide calls end to end encrypted, except when you open DSH's web page through it. It recommends a remote host when the phone is short of memory or storage.

<figure class="mg" data-scene="hosts"><img src="/blog/assets/media/what-is-dsh-go/hosts.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Pixel art scene in two halves. On the left the back of a phone swings open like a door and a small agent works at a desk inside it. Its label reads This phone: the agent works here. On the right a person on a sofa taps a phone, and each tap sends a yellow dot along a green line to a computer where an agent types. Its label reads Remote host: the agent works on your computer. Tapping the scene plays it again."><figcaption>Two places the agent can work. DSH Go's host guide, read 25 Dec 2026.</figcaption></figure>

For long jobs, pick the remote host. The guide says iOS can suspend or end the app, and the troubleshooting page tells iPhone users to keep long tasks in the foreground or run them on a remote host.

## How do you install DSH Go?

Download the file for your device from the project's [GitHub releases](https://github.com/ccch1mneyyy/dsh-go/releases). From the README, read 25 Dec 2026:

| Device | File | Extra step |
| --- | --- | --- |
| Android 8 or later | arm64 APK | None listed; later updates arrive in the app |
| iPhone, iOS 15 or later | Unsigned IPA | Sign it yourself, or build from source |
| Mac, macOS 13 or later | DMG for Apple silicon or Intel | Not notarized by Apple: after the first launch is blocked, choose Open Anyway in Privacy & Security |
| Windows x64 | Zip or installer | Run it, then scan the QR code from your phone to pair over your local network |
| Linux x64 | AppImage or tar.gz | Allow the AppImage to run |

**If your file is missing, open an older release.** On 25 Dec 2026 the newest release, 2.3.3, held only the Android app. The iPhone, Mac, Windows and Linux files were in 2.3.0, from 22 Dec.

**On an iPhone, plan for the signature.** The project's [iOS notes](https://github.com/ccch1mneyyy/dsh-go/blob/main/app/ios/README.md), in Chinese, say a free Apple Personal Team signature lasts 7 days and covers up to 3 devices.

<figure class="mg" data-scene="install"><img src="/blog/assets/media/what-is-dsh-go/install.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Pixel art scene of three counters. The Android parcel opens at once and the phone lights up. At the iPhone counter a person signs a paper before the parcel opens. At the Mac counter a grey shutter comes down over the parcel and lifts when a person presses a button. The labels read Android: install the APK, iPhone: sign the app yourself, and Mac: choose Open Anyway. Tapping the scene plays it again."><figcaption>One app, three first steps. DSH Go's README, read 25 Dec 2026.</figcaption></figure>

## Is DSH Go safe?

Treat it as experimental. Its phone control has careful defaults, but the app is built on DeepSeek Harness, whose own [safety notice](https://github.com/deepseek-ai/deepseek-harness/blob/master/SAFETY.md) says it "has not undergone a security audit".

The part to think about is phone control, where the agent reads your screen and taps for you. It works only when the agent runs on the phone, and you have to turn it on. **What phone control sends**, per its [guide](https://github.com/ccch1mneyyy/dsh-go/blob/main/docs/guide/en/04-phone-control.md), read 25 Dec 2026:

* **Screen text** goes to the model you chose. With a model that reads images, a screenshot may go too.
* **Bank card and Chinese ID card numbers** are masked first on Android. The guide does not say this for iPhone.
* **Passwords, codes and payments** stay with you by default. On Android, a setting called Lift limits can let the agent fill in passwords, verification codes and payment codes.
* **Banking and payment apps** are set to Hands off by default on Android.

<figure class="mg" data-scene="screen"><img src="/blog/assets/media/what-is-dsh-go/screen.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Pixel art scene of a bar scanning down a big phone. A chat message flies to a cloud labelled screen text goes to your model. A card number follows it with grey blocks over the digits, labelled Android: card and ID numbers are masked first. The bar stops at the password row, a hand sign pops up, and a person types there under the label passwords: you type them. Tapping the scene plays it again."><figcaption>What leaves the phone during phone control, and what stays with you by default. DSH Go's phone control guide, read 25 Dec 2026.</figcaption></figure>

Four settings we would check on day one:

1. Leave **Phone control** off until you need it.
2. If you turn it on, keep **Confirmation** on **Always ask**, the default. First time setup calls it Ask me at key steps.
3. On Android, leave **Lift limits** off. The guide advises against it on a device that holds payment or banking details.
4. Turn off **Send anonymous usage stats** if you don't want them. They are on by default, except on HarmonyOS, and include your phone's brand and model and daily message counts, but not chats, prompts or keys. The [troubleshooting page](https://github.com/ccch1mneyyy/dsh-go/blob/main/docs/guide/en/11-faq.md) says Android still sends one daily activity count after that. It also says Google's text recognition, used by Android phone control, collects device model, app version and timing data separately.

## Can you use your Claude plan in DSH Go?

Maybe, but an API key is the safe choice. DSH Go's [model guide](https://github.com/ccch1mneyyy/dsh-go/blob/main/docs/guide/en/02-models.md) says you can sign in with a ChatGPT or Claude subscription when the engine supports it. Anthropic's [rules](https://code.claude.com/docs/en/legal-and-compliance), read 25 Dec 2026, say it does not permit other developers to offer Claude.ai login in their own apps. They do not stop you signing in to the unmodified Claude Code program with your own plan. This is our reading, not legal advice.

## Should you use DSH Go or the maker's own app?

If you use one agent, start with its maker's app. DSH Go fits when you want several agents behind one screen.

| You want | Start with |
| --- | --- |
| Several agents in one phone app | DSH Go |
| A team of agents on your own computer | [Munder Difflin](/blog/how-to-install-and-use-munder-difflin/) |
| Claude Code from your phone | [Remote Control](https://code.claude.com/docs/en/remote-control) in the Claude app, on paid Claude plans. Your computer has to stay on with Claude Code running |
| Codex from your phone | The [ChatGPT mobile app](https://learn.chatgpt.com/docs/mobile), with Cloud or a connected Mac or Windows PC. Availability depends on rollout and your workspace settings |
| DeepSeek's models without its harness | One of our [DeepSeek Harness alternatives](/blog/deepseek-harness-alternatives/) |

[Munder Difflin](https://harnessmd.com/download?src=what-is-dsh-go&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. For more tools that run many agents, see our [Orca alternatives](/blog/orca-alternatives/) or the [Concepts hub](/blog/topics/concepts/).

## Sources

* DSH Go, [README, user guide and releases](https://github.com/ccch1mneyyy/dsh-go), read 25 Dec 2026
* DSH Go, [security policy](https://github.com/ccch1mneyyy/dsh-go/blob/main/SECURITY.en.md), read 25 Dec 2026
* DeepSeek, [DeepSeek Harness safety notice](https://github.com/deepseek-ai/deepseek-harness/blob/master/SAFETY.md), read 25 Dec 2026
* Anthropic, [Claude Code legal and compliance](https://code.claude.com/docs/en/legal-and-compliance) and [Remote Control](https://code.claude.com/docs/en/remote-control), read 25 Dec 2026
* OpenAI, [Codex on mobile](https://learn.chatgpt.com/docs/mobile), read 25 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/what-is-dsh-go/motion.css"><script defer src="/blog/assets/media/what-is-dsh-go/motion.js"></script>
