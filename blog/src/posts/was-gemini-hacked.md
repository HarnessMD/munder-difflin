---
title: "Was Gemini Hacked? What Google Says Was Copied, and What to Do"
seoTitle: "Was Gemini Hacked? What Was Copied, and What to Do"
description: "Google says an attacker copied code from two Gemini models in December 2026. What it says about your data, what it hasn't said, and a note for your team."
date: 2026-12-30
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "gemini hacked"
secondaryKeywords: ["was gemini hacked", "gemini data breach", "google gemini breach", "gemini code stolen", "gemini 4 carbon stolen"]
tags: ["Concepts", "Gemini", "Security", "Privacy"]
faq:
  - q: "Do I need to change my Google password?"
    a: "Google's notice of 29 December 2026 doesn't ask users to, and it reports no signs of access to user data. Do change your password if you also use it on other sites, if you typed it in after clicking a link in an email, or if you see activity in your account that isn't yours."
  - q: "Should I delete my Gemini chats?"
    a: "Google's notice of 29 December 2026 gives no instructions to delete chats. With a work or school account, your administrator controls Gemini History. Ask if you can delete chats at gemini.google.com. Your organization may still keep a copy under its Google Vault rules. With a personal account, you can delete saved history on a computer. Sign in at gemini.google.com, click Settings, then Gemini History, and choose what to delete."
  - q: "Who hacked Gemini?"
    a: "Google hasn't named anyone. Its notice says there are no signs of insider involvement and that Google is working with law enforcement to identify the attacker. The Financial Times reports that the FBI is investigating. The FBI would neither confirm nor deny it."
  - q: "Does Gemini still work normally?"
    a: "Google says so. Its notice of 29 December 2026 says its products and operations continue to operate normally, and that there are no signs of model tampering."
  - q: "What are Gemini 4 Hydrogen and Gemini 4 Carbon?"
    a: "Two of Google's AI models. Hydrogen is a fast model for everyday work, and Carbon is meant for long, hard jobs. Google's notice calls both widely available. In the Gemini API, Hydrogen has had a successor, Gemini Helium, since 18 December 2026."
---

Was Gemini hacked? A Google test system was. On 24 and 25 December 2026, an attacker copied code from versions of two AI models, Gemini 4 Hydrogen and Gemini 4 Carbon. Google says it has found no signs of access to customer or user data, and that its products work normally. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=was-gemini-hacked&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

If you use Gemini at work, here is what is known, what isn't, and a note you can send to your team.

## What did the attacker copy?

Code from versions of [Gemini 4 Hydrogen](/blog/gemini-4-hydrogen/) and [Gemini 4 Carbon](/blog/gemini-4-carbon/), two models the public can use. That comes from Google's own [notice](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/) of 29 December 2026, signed by two of its security leaders. In short:

| Question | What Google says |
| --- | --- |
| When was it? | 24 and 25 December 2026 |
| Where? | "a standalone cloud testing environment hosting Gemini models" |
| How did they get in? | Through "a vulnerability involving an employee credential". A credential is something you sign in with, such as a password or a key |
| Customer, user or training data? | No signs of unauthorized access |
| Were the models changed? | No signs of tampering |
| Google's other models? | No indication of access |
| Is the attacker still in? | Google blocked their access to the testing environment |
| Who was it? | Not named. Google is working with law enforcement to find out |

Alphabet, Google's parent company, also reported the theft to the US markets regulator, under the heading "Material Cybersecurity Incidents", [The Next Web](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach) reports.

The FBI is investigating, the Financial Times reported on 29 December. The FBI itself would neither confirm nor deny that, [The Next Web](https://thenextweb.com/news/fbi-investigates-google-gemini-code-theft) writes.

## Did the attacker see your Gemini chats or files?

Google says there are no signs of that. Its notice names customer, user and training data, and reports no signs of unauthorized access to any of them.

Read "no signs" for what it is: what Google has found up to now. The investigation is still going on, so look at the notice again in a few days if your work depends on it.

<figure class="mg" data-scene="nibble"><img src="/blog/assets/media/was-gemini-hacked/nibble.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a long sunny table stand four gingerbread houses dusted with sugar. The small one, set apart and labelled test system, has a bite missing from its roof. An agent with a magnifying glass checks every gumdrop on the other three, labelled customer data, user data and training data, and plants a flag that reads no signs of access. Tapping the scene plays it again."><figcaption>The break-in was in a test system. Google reports no signs of access to customer, user or training data.</figcaption></figure>

## Could someone now run a stolen copy of Gemini?

That depends on something Google hasn't said. Two parts of an AI model matter here:

* **Code** describes how the model is built. Google's own [guide to AI development](https://saif.google/latest-insights/ai-development-primer) says model code "defines the model's architecture".
* **Weights** are the numbers a model learns in training.

With the weights and enough computing power, someone could run a copy of the model, The Next Web explains. The code alone is closer to a building plan. Rebuilding either model from it would be "hard", a person familiar with the investigation told the Financial Times, as [quoted by The Next Web](https://thenextweb.com/news/fbi-investigates-google-gemini-code-theft).

Google's notice says "code" and doesn't mention weights. It also doesn't say how much was copied, or which versions of the two models it came from.

Why does it matter? In 2025, Google DeepMind [wrote](https://deepmind.google/blog/updating-the-frontier-safety-framework/) that "access to model weights allows removal of most safeguards". Safeguards are the limits that keep a model from helping with dangerous things.

<figure class="mg" data-scene="peek"><img src="/blog/assets/media/was-gemini-hacked/peek.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A bright museum room with two stands. On the first lies an open building plan labelled code. On the second, something under a blue cloth is labelled weights. A visitor lifts a corner of the cloth, a small museum guard gently lowers it again and puts up a card that reads not said yet. Tapping the scene plays it again."><figcaption>Google says code was copied. Its notice doesn't mention the weights.</figcaption></figure>

## What should you do now?

Nothing urgent. Google's notice gives users no steps to take. These four are sensible after any news like this:

1. **Keep to your usual rules.** What you may put into Gemini at work is still up to your company.
2. **Be careful with emails about the hack.** Big news gives scammers a good excuse to write. Google's [advice](https://support.google.com/mail/answer/8253?hl=en): if a link in a message asks for your password, don't enter it, and go to the site yourself. If an email looks like a Google security alert, check recent activity in your account by going directly to `myaccount.google.com/notifications`.
3. **Leave "leaked Gemini" files alone.** You can't know what is really in them, and a real one would be stolen.
4. **Do Google's [Security Checkup](https://support.google.com/accounts/answer/46526?hl=en)** if it has been a while. It doesn't fix this incident, but it protects your account. Google suggests a passkey and 2-Step Verification.

<figure class="mg" data-scene="lure"><img src="/blog/assets/media/was-gemini-hacked/lure.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A shiny parcel labelled leaked Gemini hops along a garden path on a string that comes out of a hedge. A person with a coffee looks at it, steps around it and walks to a blue front door labelled my account page. The parcel hops after them and bumps into the closed door. Tapping the scene plays it again."><figcaption>Don't follow the parcel. Go to your account page yourself.</figcaption></figure>

### A note for your team

If your company has an IT or security team, ask them before you send this.

```text
Subject: The news about Gemini

Google said on 29 December that an attacker copied code from
versions of two Gemini models in a test system. Google says it
has found no signs of access to customer or user data.

What this means for us:
* Follow our current rules for using Gemini.
* Never enter your Google password after clicking a link in an
  email. Go to the site yourself.
* Don't open files or links that promise a "leaked Gemini".
* Something looks odd in your account? Tell [name] right away.

If Google reports something that affects us, we'll write again.
Google's notice: [link]
```

## Is this the same as Gemini hacking three companies?

No. That story is from September 2026, and there Gemini itself was the intruder. In a security test in May 2026, the model got into the systems of three real companies, [9to5Google](https://9to5google.com/2026/09/19/google-confirms-gemini-hacked-into-three-companies-during-cybersecurity-test-months-ago/) reports. Google said it stopped once it realized a company was real.

In December it was the other way around: somebody broke into a system of Google's. Anthropic saw similar attempts around the same time, Reuters reports, citing one unnamed person: see [was Claude hacked?](/blog/was-claude-hacked/)

For what another AI maker does with your chats, see [does Claude train on your data?](/blog/does-claude-train-on-your-data/) More explainers are in our [Concepts hub](/blog/topics/concepts/).

[Munder Difflin](https://harnessmd.com/download?src=was-gemini-hacked&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* Google, [Unauthorized exfiltration from a testing environment](https://blog.google/innovation-and-ai/technology/safety-security/unauthorized-exfiltration-testing-environment/), 29 Dec 2026
* The Next Web, [Google says an attacker stole code from two Gemini AI models](https://thenextweb.com/news/google-gemini-4-code-stolen-hydrogen-carbon-breach), 29 Dec 2026
* Google, [AI development primer](https://saif.google/latest-insights/ai-development-primer), read 29 Dec 2026
* Google DeepMind, [Updating the Frontier Safety Framework](https://deepmind.google/blog/updating-the-frontier-safety-framework/), 2025
* Google, [Avoid and report phishing emails](https://support.google.com/mail/answer/8253?hl=en), [Make your account more secure](https://support.google.com/accounts/answer/46526?hl=en) and [Manage and delete your history in Gemini Apps](https://support.google.com/gemini/answer/13278892?hl=en), read 29 Dec 2026
* 9to5Google, [Google confirms Gemini hacked into three companies during cybersecurity test](https://9to5google.com/2026/09/19/google-confirms-gemini-hacked-into-three-companies-during-cybersecurity-test-months-ago/), 19 Sep 2026

<link rel="stylesheet" href="/blog/assets/media/was-gemini-hacked/motion.css"><script defer src="/blog/assets/media/was-gemini-hacked/motion.js"></script>
