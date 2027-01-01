---
title: "Does Claude Train on Your Data? What Each Plan Does and Where the Switch Is"
seoTitle: "Does Claude Train on Your Data? Plans and the Switch"
description: "Does Claude train on your data? What Free, Pro, Max, Ultra, Team, Enterprise and the API do, where the switch is, and four checks before you paste."
date: 2026-12-27
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "does claude train on your data"
secondaryKeywords: ["is claude safe for confidential information", "claude privacy settings", "claude data privacy"]
tags: ["Guides", "Claude", "Privacy"]
faq:
  - q: "Does Claude Pro train on my chats?"
    a: "It can. Anthropic's Claude Code docs, read 27 Dec 2026, say it trains new models with data from Free, Pro, Max and Ultra accounts when the model improvement setting is on. Turn it off in Settings, under Privacy. Feedback you send and chats flagged for safety review are exceptions."
  - q: "Does Claude train on Team or Enterprise chats?"
    a: "Not by default. Anthropic's Privacy Center says it will not use inputs or outputs from its commercial products to train its models, unless you report feedback, such as with the thumbs buttons, or otherwise choose to allow it."
  - q: "Can Anthropic remove my old chats from a trained model?"
    a: "Anthropic says that if you turn the setting off, your data will still be included in training that has already started and in models already trained. Stored chats are left out of future training runs."
  - q: "Are incognito chats in Claude used for training?"
    a: "No. Anthropic says incognito chats are not used to improve Claude, even if you have turned model improvement on. They are still kept for 30 days by default, and on Team and Enterprise plans they appear in the data exports open to account owners."
  - q: "Does Claude train on my Google Drive files?"
    a: "Anthropic says the data it may use does not include raw content from connectors such as Google Drive. Content you copy directly into the conversation may be included."
---

Does Claude train on your data? If you want to paste client or company material into a Free, Pro, Max or Ultra account, a switch in your settings decides, with exceptions for feedback and flagged chats. On Team, Enterprise and the API, Anthropic does not train on it by default. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=does-claude-train-on-your-data&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Does Claude train on your data, plan by plan?

It can on the four personal plans, and by default it does not on the business plans. This table puts together Anthropic's pages for [personal](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training) and [commercial](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training) products, their storage pages and the [Claude Code docs](https://code.claude.com/docs/en/data-usage), read 27 Dec 2026. It is a plain reading, not legal advice.

| Plan | Used to train models? | How long is it kept? |
| --- | --- | --- |
| Free, Pro, Max, Ultra, switch on | Yes | New or resumed chats may be kept up to 5 years, de-identified, in training pipelines; deleted chats are left out of future training |
| Free, Pro, Max, Ultra, switch off | No, except feedback, flagged chats and training programs you join | Deleted chats leave the back end within 30 days; Claude Code data is kept 30 days |
| Team, Enterprise | Not by default | Chats stay until deleted, then leave the back end within 30 days; Claude Code data is kept 30 days as standard; Enterprise can [set its own period](https://privacy.claude.com/en/articles/10440198-configure-custom-data-retention-controls-for-enterprise-plans) of 30 days or more |
| API | Not by default | Deleted within 30 days, with exceptions |

These exceptions apply to every row. Feedback you send is kept for up to 5 years. A chat flagged as breaking the Usage Policy is kept for up to 2 years, and its safety scores for up to 7. Anthropic may also keep chats as required by law or to combat Usage Policy violations.

**In the EEA, Switzerland or the UK?** Anthropic's consumer terms for [the EEA and Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf) and for [the UK](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf), both effective 8 Oct 2025, say you will not use its services for individuals "for any commercial or business purposes". For client work there, a personal plan is the wrong plan, whatever the switch says.

## Where is the switch, and what happens to old chats?

It is in your Claude privacy settings, under the name Help Improve our AI models. Anthropic's [page on the switch](https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings), dated 3 Aug 2026, gives the same path for computer and phone:

1. Select your name, then **Settings**.
2. Select **Privacy**.
3. Under **Help Improve our AI models**, turn the switch off.

New users [pick a setting at sign up](https://www.anthropic.com/news/updates-to-our-consumer-terms), so look even if you do not remember choosing.

This switch is separate from [the Umber Finch file in Claude Desktop](/blog/what-is-umber-finch/), a fraud check that Anthropic tested in December 2026 and has turned off. It is also separate from [AI distillation](/blog/what-is-ai-distillation/), where another model is trained on Claude's answers. Sharing by mistake is a third matter: see [did Claude share your chat titles?](/blog/claude-chat-titles/)

With the switch off, and apart from the exceptions in the table, new chats are not used for future training and old chats are left out of future training runs. What you cannot call back is data in training already started, or in models already trained. So look before the first paste, not after. That train does not reverse.

<figure class="mg" data-scene="train"><img src="/blog/assets/media/does-claude-train-on-your-data/train.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. On a small railway platform, two carts of speech bubbles wait, labelled new chats and old chats, while a train labelled training already started pulls out. An agent pulls a lever labelled switch off, the gate closes, and the next train leaves without either cart. The carts roll back to a shelf while the first train keeps going in the distance. Tapping the scene plays it again."><figcaption>The switch stops the next train, not the one that has left.</figcaption></figure>

## Is Claude safe for confidential information?

Not on a personal plan without some thought, going by Anthropic's own advice. Its [help page on sensitive data](https://support.claude.com/en/articles/8325621-i-would-like-to-input-sensitive-data-into-my-chats-with-claude-who-can-view-my-conversations), dated 30 Oct 2026, tells users of personal plans to be thoughtful about sharing passwords, health records, financial details and confidential business documents.

A business plan gives you more to stand on. Anthropic's [Commercial Terms](https://www.anthropic.com/legal/commercial-terms), effective 17 Jun 2025, say it may not train models on customer content, and treat that content as the customer's confidential information. They cover the API and Claude for Work, which means Team and Enterprise.

Neither kind of plan answers the first question: may you share it at all? Your client contract or company policy decides that. On personal plans, Anthropic's [Privacy Policy](https://www.anthropic.com/legal/privacy) makes you responsible for having the right to submit what you paste.

## What do incognito chats and the thumbs buttons do?

An incognito chat stays out of training, and a thumb can put a chat in.

* **Incognito.** Anthropic says these chats are not used to improve Claude, even with the switch on. They are still [kept for 30 days](https://support.claude.com/en/articles/12260368-use-incognito-chats) by default. On Team and Enterprise, account owners can see them in data exports, so incognito does not mean hidden from your employer.
* **Thumbs up or down.** When you send feedback with a thumb button, Anthropic stores the entire conversation for up to 5 years, not only the answer you rated. Anthropic removes the link to your user ID first and may train on it. This holds on business plans too, where an owner can turn off the setting called Rate chats.

So do not rate an answer in a chat that holds client material.

<figure class="mg" data-scene="thumb"><img src="/blog/assets/media/does-claude-train-on-your-data/thumb.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person taps a round thumb button next to one short answer, labelled send feedback. The answer flies to a cabinet and pulls a long paper roll of chat behind it, labelled the entire conversation. The cabinet door closes, a calendar on it flips through its pages and stops at up to 5 years. Tapping the scene plays it again."><figcaption>Feedback sends the whole roll, not one answer.</figcaption></figure>

## What about Claude Code and connectors?

Claude Code follows the account you sign in with. On a personal plan the same switch covers your coding sessions; under commercial terms, Anthropic does not train on them unless your organization has chosen to provide its data. A report sent with `/feedback` is kept for 5 years. For saved rules and secrets on your own disk, see [Claude Code privacy](/blog/claude-code-privacy-and-secrets/).

Connectors, such as Google Drive, are treated differently from pasted text. Anthropic says raw connector content is not part of the data it may train on, but content copied directly into the chat may be.

## What should you check before you paste?

Four things, in this order:

1. **Right plan.** Client work goes in a Team, Enterprise or API account your company controls.
2. **Switch checked.** On a personal plan, Help Improve our AI models is off.
3. **Allowed to share.** Your contract or company policy permits an outside AI service.
4. **Names out.** Swap names, addresses and account numbers for labels such as Client A.

Our rule on any plan: never paste passwords, keys or card numbers.

<figure class="mg" data-scene="tray"><img src="/blog/assets/media/does-claude-train-on-your-data/tray.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A folder with a key and a bank card on top rides in a tray under four arches, labelled right plan, switch checked, allowed to share and names out. Each arch lights mint. At the last one a person lifts out the key and the card and puts them in a box labelled never paste. The folder rolls on to an agent, who opens it. Tapping the scene plays it again."><figcaption>Four checks, then paste.</figcaption></figure>

## Where to read next

If Claude edits your files, read [how to catch Claude changing your data](/blog/claude-changing-your-data/). More in the [Guides hub](/blog/topics/guides/).

Reviewing contracts or court papers for clients? Read [how to set up Claude for Legal](/blog/claude-for-legal/).

[Munder Difflin](https://harnessmd.com/download?src=does-claude-train-on-your-data&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. When it runs Claude Code, the rules above follow the Claude account you sign in with.

## Sources

All from Anthropic, read 27 Dec 2026:

* [Is my data used for model training? Personal plans](https://privacy.claude.com/en/articles/10023580-is-my-data-used-for-model-training)
* [Is my data used for model training? Commercial products](https://privacy.claude.com/en/articles/7996868-is-my-data-used-for-model-training)
* [How long do you store my data?](https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data)
* [How long do you store my organization's data?](https://privacy.claude.com/en/articles/7996866-how-long-do-you-store-my-organization-s-data)
* [Claude Code data usage](https://code.claude.com/docs/en/data-usage)
* [Privacy Policy](https://www.anthropic.com/legal/privacy)

<link rel="stylesheet" href="/blog/assets/media/does-claude-train-on-your-data/motion.css"><script defer src="/blog/assets/media/does-claude-train-on-your-data/motion.js"></script>
