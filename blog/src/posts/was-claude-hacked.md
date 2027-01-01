---
title: "Was Claude Hacked? What Anthropic Says and What to Check"
seoTitle: "Was Claude Hacked? How to Check Your Account"
description: "A security firm got into some of Anthropic's business systems in October 2026. What may have been seen, what the CEO says of December, and what to check."
date: 2027-01-01
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude hacked"
secondaryKeywords: ["was claude hacked", "anthropic hack", "anthropic hacked", "anthropic data breach", "claude account hacked"]
tags: ["Concepts", "Claude", "Anthropic", "Security"]
faq:
  - q: "Did hackers steal Claude's weights?"
    a: "Weights are the numbers a model learns in training. Of the October case, Anthropic says they were not accessed. Of the attacks in late December, Reuters reports, citing one unnamed person, that Anthropic found no impact on them."
  - q: "Who attacked Anthropic in December?"
    a: "We don't know. Reuters could not establish whether it was the same attacker who copied Gemini code from Google that month."
  - q: "Do I need to change my Claude password?"
    a: "There is none to change. Anthropic's help center says you can't create a dedicated password for a Claude account. Protect your inbox and any Google or Apple account you use to sign in. For company sign in, contact IT."
  - q: "Should I delete my Claude chats?"
    a: "Check your sessions first. Anthropic says the content of chats was not part of the October case. On a personal account, you can remove a chat from your history on claude.ai: hover over it in the sidebar, click the three dots, then Delete, then Delete again. At work, ask first: your company may have rules on keeping records."
  - q: "How do I know an email is really from Anthropic?"
    a: "Its help center says its marketing emails come from addresses ending in anthropic.com or claude.com. A sender's address can be faked, though. Open claude.ai yourself instead of clicking a link you didn't ask for."
  - q: "Is this the same as the Claude Code leak or the chat titles sent to Sift?"
    a: "No. In late March 2026, the source code of Claude Code, Anthropic's coding tool, got out by mistake. Anthropic called it a release packaging issue caused by human error, not a security breach. The chat titles were not a break in either: Anthropic says it sent them to Sift, a fraud prevention company, by mistake."
---

Was Claude hacked? Its maker was, in part. In October 2026, a security firm got into some of Anthropic's business systems. Contact and account details of business customers may have been seen, but no chats, passwords or payment details, Anthropic says. In late December, its CEO says, it avoided compromise in that week's attacks. Checked 1 Jan 2027.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=was-claude-hacked&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What happened in October and in December?

The security firm, Cathedral, got in on 8 October, [iNews24](https://m.inews24.com/v/2024097) reports.

| Question | October 2026 | Late December 2026 |
| --- | --- | --- |
| Who was it? | Cathedral, a security startup that tested Anthropic with AI agents, [Decrypt](https://decrypt.co/381860/ai-agents-hack-anthropic-business-systems-12-hours) reports | Not known. [Reuters](https://www.globalbankingandfinance.com/exclusive-anthropic-saw-unsuccessful-hacking-attempts-around/) could not establish whether it was the attacker who hit Google |
| Did they get in? | Yes, into "a limited set" of sales, HR and IT systems, Anthropic said | "We have avoided being compromised by this week's attacks," CEO Dario Amodei wrote, [AFP](https://www.freemalaysiatoday.com/category/business/2026/12/31/anthropic-ceo-says-hack-prevented-days-after-google-code-stolen) reports |
| Customer data? | Anthropic says business contact and enterprise account details may have been seen, but no chats, passwords or payment details | Anthropic found no impact, one unnamed person told Reuters |
| Source code, model weights? | Not accessed, Anthropic said | Anthropic found no impact, the same unnamed source told Reuters |

**October.** Decrypt reports that Cathedral got in through outside vendors' business software. Cathedral participated in a program that rewards testers. Anthropic says the access was unauthorized and incomplete reporting broke the rules. Cathedral's draft says it kept data access "to the absolute minimum".

**December.** On 29 December, a day before Amodei's post, Google said an attacker had copied code from versions of two Gemini models: see [Was Gemini hacked?](/blog/was-gemini-hacked/)

<figure class="mg" data-scene="wrongkeys"><img src="/blog/assets/media/was-claude-hacked/wrongkeys.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A raccoon stands on a crate at a big blue door and tries one odd key after another: one is far too large, one is bent, one is a fish. A sign on the door reads still closed. Behind the round window an agent screws on a second bolt, labelled one more. Tapping the scene plays it again."><figcaption>Amodei says Anthropic avoided compromise in that week's attacks and wants stronger security.</figcaption></figure>

## Was your account part of the October case?

Possibly, if your company buys Claude. In November, Anthropic emailed business customers about the October case. Copies that recipients shared carry the subject "Notice Regarding Your Organization's Account Information", [Enjoy](https://enjoy.dev/blog/anthropic-cathedral-breach/), an AI app maker, writes. By its account, the notice says:

* Possible exposure included names and email addresses, plus account ID, organization ID, plan tier, usage and spend metrics for enterprise accounts.
* Anthropic can't confirm whose details were viewed.
* The firm certified in writing that it deleted the data. Anthropic found no evidence of misuse.

By 9 November, Anthropic hadn't said whether personal Pro or Max accounts were involved, Enjoy reported.

[Yonhap](https://www.yna.co.kr/view/AKR20261109152000017) says Anthropic reported roughly 100 business accounts to South Korea's privacy regulator. [iNews24](https://www.inews24.com/view/wrlted/2024692) reports the regulator opened an investigation on 10 November.

Somebody who knows a name, an email address and a plan can write a convincing fake invoice. Ask whoever pays for Claude to verify bills and plan changes directly with the provider. Avoid emailed billing links. For questions, the notice names `privacy@anthropic.com`.

## How do you check who is signed in as you?

On the web, in your settings. At work, check with IT before making changes. The steps come from Anthropic's help pages on [active sessions](https://support.claude.com/en/articles/13124001-manage-your-active-sessions) and [logging out everywhere](https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions):

1. Open `claude.ai`, click your profile icon at the bottom left, then Settings, then Account.
2. Look at "Where you're logged in". An older layout calls it "Active sessions". Each entry shows the device and browser, a rough location and when it was last used or changed by a policy update.
3. If you don't recognize one, click the three dots next to it, choose "Log out" and confirm.
4. If unsure, choose "Log out of all devices" on the web. Mobile apps lack this button. Confirming signs you out everywhere and revokes Claude Code tokens from `setup-token` for automated builds.

| Button | Logs out | Leaves alone |
| --- | --- | --- |
| "Log out" on a browser session | That browser session | Claude Code. Check its entries separately here or in Settings, then Claude Code |
| "Log out of all devices" on the web | Browsers, phones, desktop apps, Claude Code, Claude in Chrome and Claude in Slack | Your API keys |

<figure class="mg" data-scene="flippers"><img src="/blog/assets/media/was-claude-hacked/flippers.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Three pairs of shoes stand on a mat inside a sunny front door. Two have tags that read my laptop and my phone. The third is a pair of wet green flippers with a tag that asks whose are these. A person puts one on, shakes their head and sets the pair outside. The cat lies down in the free spot. Tapping the scene plays it again."><figcaption>Go through the list like the shoes at your front door. What isn't yours goes out.</figcaption></figure>

## How do you protect your sign in?

A Claude account has [no password of its own](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account). Personal accounts can use Google or email links. Apple sign in works on the web and iOS if you signed up with Apple. So:

1. **Secure your inbox and any Google or Apple account you use for Claude.** Check for unfamiliar devices. Use unique passwords and turn on a second step or a passkey.
2. **If you suspect misuse, choose "Log out of all devices"** on claude.ai in a browser and confirm. Sign in again as needed. API keys stay active.
3. **Ignore login emails you didn't ask for.** Claude's own has the subject "Secure link to log in to Claude.ai".

### A note for your team

```text
Subject: The news about attacks on Anthropic

In October, a security firm got into some of Anthropic's
business systems. Anthropic says contact and account details of
business customers may have been seen, but no chats, passwords
or payment details. On 30 December, its CEO said the company had
avoided compromise in that week's attacks.

* On claude.ai, open Settings, then Account. If you see a device
  you don't recognize, tell [name] right away and ask IT what
  to do.
* Ignore unexpected login links. To check bills, go to
  your usual billing contact.
* Never paste an API key into a chat, an email or a shared file.
```

## Can it happen again?

Yes. On 10 December, Anthropic [said](https://www.anthropic.com/news/risk-report-updates) no leading AI lab then seemed secure enough to keep the most sophisticated attackers with ample resources from stealing model weights.

In [April](https://anthropic.com/aug-2026-risk-report#page=148), Anthropic confirmed contractors had unauthorized access to Mythos Preview. It found no customer data exposed. Its [September report](https://www.anthropic.com/threat-intelligence-report-september-2026) separately describes misuse of API keys stolen from customers' systems. Anthropic says its systems were never compromised in that case. An API key lets software sign in. Suspect yours leaked? [Delete it immediately](https://support.claude.com/en/articles/8384961-what-should-i-do-if-i-suspect-my-api-key-has-been-compromised) in the Claude Console, create another and store it securely. See [Claude Code, privacy and secrets](/blog/claude-code-privacy-and-secrets/).

<figure class="mg" data-scene="sparekey"><img src="/blog/assets/media/was-claude-hacked/sparekey.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In front of a small yellow house a shiny key labelled API key sticks out from under a flower pot. A duck waddles closer and pulls at it. The person who lives there comes out, takes the key, locks it in a small cabinet labelled key store and gives the duck a biscuit instead. Tapping the scene plays it again."><figcaption>Whoever finds a key like this doesn't need to break in.</figcaption></figure>

More: [the chat titles sent to Sift](/blog/claude-chat-titles/), our [Concepts hub](/blog/topics/concepts/) and our [AI guides for teams and professionals](/blog/for/teams/).

[Munder Difflin](https://harnessmd.com/download?src=was-claude-hacked&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* Decrypt, [AI agents found a way into Anthropic's business systems](https://decrypt.co/381860/ai-agents-hack-anthropic-business-systems-12-hours), Oct 2026, on a Washington Post report of 26 Oct
* Yonhap, [report on the notice to South Korea's regulator](https://www.yna.co.kr/view/AKR20261109152000017), 9 Nov 2026, in Korean
* Enjoy, [what Anthropic's notice says](https://enjoy.dev/blog/anthropic-cathedral-breach/), updated 9 Nov 2026
* Reuters, [Anthropic saw unsuccessful hacking attempts](https://www.globalbankingandfinance.com/exclusive-anthropic-saw-unsuccessful-hacking-attempts-around/), printed by Global Banking and Finance, 30 Dec 2026
* AFP, [Anthropic CEO says hack prevented](https://www.freemalaysiatoday.com/category/business/2026/12/31/anthropic-ceo-says-hack-prevented-days-after-google-code-stolen), printed by Free Malaysia Today, 31 Dec 2026
* Anthropic, [risk report updates](https://www.anthropic.com/news/risk-report-updates), 10 Dec 2026, and [threat intelligence report](https://www.anthropic.com/threat-intelligence-report-september-2026), Sep 2026
* Anthropic help: [active sessions](https://support.claude.com/en/articles/13124001-manage-your-active-sessions), [log out everywhere](https://support.claude.com/en/articles/10310342-how-do-i-log-out-of-all-active-sessions), [log in](https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account), [API keys](https://support.claude.com/en/articles/8384961-what-should-i-do-if-i-suspect-my-api-key-has-been-compromised), [delete a chat](https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation) and [official email addresses](https://support.claude.com/en/articles/10416553-official-anthropic-marketing-email-addresses), read 1 Jan 2027
* The Hacker News, [Claude Code source leaked](https://thehackernews.com/2026/04/claude-code-tleaked-via-npm-packaging.html), 1 Apr 2026

<link rel="stylesheet" href="/blog/assets/media/was-claude-hacked/motion.css"><script defer src="/blog/assets/media/was-claude-hacked/motion.js"></script>
