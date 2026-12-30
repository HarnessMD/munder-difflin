---
title: "Claude Cyber Verification Program: Who Can Apply and Which Level You Need"
seoTitle: "Claude Cyber Verification Program: Who Can Apply"
description: "Claude's Cyber Verification Program: which level fits your security work, who can apply, what you give up and what stays blocked. Checked 27 Dec 2026."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude cyber verification program"
secondaryKeywords: ["claude defense access", "anthropic cyber verification program", "claude red team access"]
tags: ["Guides", "Claude", "Security"]
faq:
  - q: "Can one person join the Cyber Verification Program?"
    a: "Yes, for Defense Access only. Anthropic's help page, read 27 Dec 2026, names independent researchers, open source maintainers and bug bounty hunters. Red Team Access and Specialized Access take organizations only."
  - q: "How long does approval take?"
    a: "Anthropic's help page, read 27 Dec 2026, gives a target of two days for Defense Access and two weeks for Red Team Access, and says Red Team reviews currently take longer because of high demand. Specialized Access has no set target."
  - q: "Can I use it with zero data retention?"
    a: "Not as an individual. For organizations, Anthropic's help page, read 27 Dec 2026, names one exception: those that had a retention exemption for Fable or Mythos models made available before 15 December 2026 can use legacy zero data retention for internal use. Zero data retention for Opus 5.6 doesn't carry over by itself."
  - q: "Does approval cover security work for my clients?"
    a: "Not by itself. Every level covers internal use, meaning your own organization's systems and bug bounty research you do independently. Work for customers needs a separate approval."
  - q: "Does it work on Amazon Bedrock?"
    a: "For now only if your organization has a data retention exemption for Fable or Mythos models that covers the program, says Anthropic's help page, read 27 Dec 2026. Your account team can check. For verified U.S. public sector teams, Anthropic announced access through Bedrock in AWS GovCloud (US) on 30 November 2026, with additional eligibility requirements."
---

The Claude Cyber Verification Program gives approved security professionals fewer cyber blocks. One person can apply for its first level, Defense Access; Red Team Access and Specialized Access take organizations only. For people whose authorized security work Claude stops: which level fits, what you give up and what stays blocked. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-cyber-verification-program&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

Facts: [Anthropic's help page](https://support.claude.com/en/articles/14604842-cyber-verification-program), read 27 Dec 2026, unless another source is named.

## What is the Claude Cyber Verification Program?

It is Anthropic's check of who you are and what security work you do. If you pass, cyber safeguards loosen, by level, on Claude Mythos 5.1 and 5.2, Opus 5.5 and 5.6, and Sonnet 5.5 and 5.6.

You don't need it to review code, patch known issues or triage alerts. You may need it when Claude blocks work such as validating an exploit.

## Which level do you need?

Defense Access if you protect systems, Red Team Access if your core work is attacking them with permission.

| Your work | Level | Who can apply | Plans |
| --- | --- | --- | --- |
| Security operations, incident response, malware analysis, detection engineering, vulnerability triage and validation | **Defense Access** | Organizations and individuals | Pro, Max, Ultra, Team, Enterprise, API |
| Authorized penetration testing, red teaming, exploit development | **Red Team Access** | Organizations only, up to 75 approved users | Enterprise, API |
| Authorized testing of critical systems, such as power grids | **Specialized Access** | Organizations only, up to 25 approved users | Enterprise, API |

<figure class="mg" data-scene="pool"><img src="/blog/assets/media/claude-cyber-verification-program/pool.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A bright pool is labelled Defense Access, the diving board behind it Red Team Access and a far, high tower Specialized Access. One swimmer shows a card and slides into the pool, then walks to the ladder of the board, where the attendant points at a sign that reads organizations only. The swimmer goes back into the pool, and a team in matching caps climbs up to the board. Tapping the scene plays it again."><figcaption>One person can use the pool. The board and the tower are for organizations only.</figcaption></figure>

Defense Access is not a small penetration testing licence. In Anthropic's own test with Opus 5.5 ([post of 6 Oct 2026](https://www.anthropic.com/news/cyber-verification-program)), 46 of 50 attempts at attack exercises were still blocked at some point with it. With Red Team Access, none were.

## How do you apply?

In Anthropic's Verification Portal, linked from the help page. Settle four things first, because you can't edit or cancel an application once it is in:

1. **The right account.** Approval doesn't carry over to your other organizations, and a Claude account and a Console account count as two. For an organization, one owner or admin applies for everyone.
2. **Business or individual.** Verified as an individual, you can apply only for Defense Access.
3. **Proof.** Red Team Access asks for more, such as a testing accreditation or a recent CVE credit, depending on who you are.
4. **Your work.** Our worksheet, to fill in truthfully:

```text
Who we are (name as registered): ___
What we protect or test: ___
Who authorizes that work: ___
What we use Claude for: ___
What Claude blocks today (task, model, date): ___
Who will use the access: ___
```

The target is two days for Defense Access and two weeks for Red Team Access, currently longer because of high demand. Specialized Access has none. If you already qualify for a lower level, you get that one while the review goes on.

## What do you give up?

Some privacy, some convenience and, at first, client work.

* **An identity check.** You need a physical government photo ID and maybe a live selfie. Organizations also give legal name, address and registration number. A company called Persona holds the images. Anthropic can view them when needed, and says it doesn't train models on them ([identity page](https://support.claude.com/en/articles/14328960-identity-verification-on-claude)).
* **Data retention.** It is required, with one exception for some organizations (see the FAQ). The standard period for Opus 5.6 and Mythos models is at least 30 days ([covered models](https://support.claude.com/en/articles/15425695-covered-models)). For individuals, all traffic under the access is kept and monitored.
* **Easy sign in.** Defense Access needs multi-factor authentication now, and API keys replaced at least every seven days. Individuals may sign in only through Google or an equivalent identity provider. From 28 February 2027, codes from an authenticator app no longer count and the Console allows no API keys for Defense Access, not even weekly ones. Miss that date and access turns off until you comply ([security requirements](https://support.claude.com/en/articles/17202708-cyber-verification-program-security-requirements)). The two higher levels ask for this and more from day one.
* **Client work.** Serving customers without a separate approval breaks the terms.

<figure class="mg" data-scene="carbon"><img src="/blog/assets/media/claude-cyber-verification-program/carbon.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. At a bright counter an engineer hands over a photo card and gets a mint stamp, labelled identity check. The engineer then writes letters on a pad with blue carbon paper. The agent answers each letter at once, while the pale blue copy slides into a drawer labelled data retention. Tapping the scene plays it again."><figcaption>First the identity check, then data retention: a copy stays behind.</figcaption></figure>

## What stays blocked at every level?

Anthropic prohibits some activity at every level, including mass destruction of data or devices, denial of service attacks, physical damage, extortion, election interference and any request with stated malicious intent.

The program changes cyber safeguards only: those for biology and cryptanalysis still apply. And Anthropic warns that allowed security work may still be refused at times.

## Does it work on every cloud?

Not for everyone: on Amazon Bedrock you need a data retention exemption that covers the program. On Claude Platform on AWS, Google Cloud and Microsoft Foundry, link your cloud account before you apply. Google marks its version as a [Preview](https://docs.cloud.google.com/gemini/platform/models/partner-models/claude/cyber-verification-program) and says the program doesn't reduce blocks on Claude Fable models there.

## What if you are approved and still blocked?

Check that somebody switched it on. On Pro, Max, Ultra and Team, access turns on by itself. On Enterprise, your admin gives you access through a role; in the Console, through a workspace that isn't the default one. For a linked cloud account, turn your level on in the portal; on Google Cloud Agent Platform, also accept Google's addendum and turn on data sharing for each model and location.

<figure class="mg" data-scene="lamp"><img src="/blog/assets/media/claude-cyber-verification-program/lamp.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An engineer with a framed certificate labelled approved clicks a desk lamp again and again, but it stays off. Its cable runs under the wall into the next room, where the plug lies on the carpet beside an admin eating a sandwich. The admin plugs it in, labelled your admin gives you access, and the lamp lights up. Tapping the scene plays it again."><figcaption>Approved is not switched on. On Enterprise and in the Console, your admin gives you access.</figcaption></figure>

Then check that the task fits your level. If it does, use the report form linked at the end of Anthropic's 6 October post.

## What can you do while you wait, or if the answer is no?

Keep using the normal models for code review, known fixes and alert triage. If Claude switches models on you, [see why](/blog/claude-opus-5-6-keeps-stopping/).

* **Describe the work as it is.** If an honest request is blocked, don't dress it up. Do that task with your usual tools.
* **Apply again** after seven days, best with stronger evidence.
* **Hired outside testers?** For Red Team Access, the testing firm should apply.

Google and OpenAI also require approval for their cyber models: see [our comparison](/blog/gemini-titanium/). For personal plans, see also [does Claude train on your data](/blog/does-claude-train-on-your-data/).

[Munder Difflin](https://harnessmd.com/download?src=claude-cyber-verification-program&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. The safeguards of your Claude account still apply. More in our [guides](/blog/topics/guides/).

## Sources

Anthropic: [program help page](https://support.claude.com/en/articles/14604842-cyber-verification-program), [security requirements](https://support.claude.com/en/articles/17202708-cyber-verification-program-security-requirements), [post of 6 Oct 2026](https://www.anthropic.com/news/cyber-verification-program), [GovCloud article](https://claude.com/resources/articles/claude-mythos-5-2-in-aws-govcloud). Google Cloud: [program page](https://docs.cloud.google.com/gemini/platform/models/partner-models/claude/cyber-verification-program). All read 27 Dec 2026.

<link rel="stylesheet" href="/blog/assets/media/claude-cyber-verification-program/motion.css"><script defer src="/blog/assets/media/claude-cyber-verification-program/motion.js"></script>
