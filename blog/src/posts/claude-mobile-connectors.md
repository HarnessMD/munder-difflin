---
title: "Claude Mobile Connectors: How Do You Reach Your Office From Your Phone?"
seoTitle: "Claude Mobile Connectors: Your Office on Your Phone"
description: "Use Claude mobile connectors with your own office of agents: add Munder Difflin once in the browser, switch it on in the phone app, and ask or hand off work."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "claude mobile connectors"
secondaryKeywords: ["custom connector claude", "claude mcp", "claude app connectors", "claude connectors iphone", "claude connectors android"]
tags: ["Guides", "MCP", "Claude", "Integrations"]
faq:
  - q: "Can I add a custom connector in the Claude app on my phone?"
    a: "Add it in a browser on your computer. Anthropic's help article, read 30 Dec 2026, says installing connectors on mobile is in beta, and that Claude Desktop and the web remain the primary path for custom connectors. Once it is connected there, you can use it in the Claude app on iPhone and Android."
  - q: "Does this work on Claude's Free plan?"
    a: "Yes. Anthropic lists custom connectors for Free, Pro, Max, Ultra, Team and Enterprise, and Free allows one. If you live in the EEA, Switzerland or the UK, use Claude Team or Enterprise for business. On the Munder Difflin side you need Pro, on trial or paid. Max and a Teams seat include it."
  - q: "Can I approve a hand off from my phone?"
    a: "No. If Ask me before each hand off is on, the yes is given in the Inbox of the Munder Difflin app on your computer. There is no phone app of ours. An approval that Claude shows in the chat is a separate one and doesn't replace it."
  - q: "Does my computer have to be on?"
    a: "Yes for immediate work on that computer. If it's off, tasks sent there wait up to 7 days, then expire. A search goes to your private cloud copy, if you turned that on. On Max, Claude can send a hand off to your Cloud Office instead."
  - q: "Is Munder Difflin an official Claude connector?"
    a: "No. It is a custom connector you add yourself by its address. Anthropic says custom connectors link Claude to services it hasn't verified, so connect only to servers you trust."
---

Claude mobile connectors let you reach the agents on your computer while you're out with a phone. Add Munder Difflin once as a custom connector, in the browser on your computer. Then open the Claude app on iPhone or Android, tap + in a chat and switch it on. Ask what your agents know, or send work. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-mobile-connectors&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## How do Claude mobile connectors work?

A connector is saved to your Claude account, not to one device. [Anthropic's page](https://claude.com/docs/connectors/getting-started.md) says a connected one is available "on the web, desktop, and mobile", and you choose in each conversation whether Claude can use it.

[Its help article](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities) says installing connectors on mobile is in beta, and that Claude Desktop and the web "remain the primary path for custom connectors". So add ours at your computer. It's a custom connector (MCP) you add yourself. Anthropic hasn't verified it.

## What do you need first?

You need our Pro, a Claude account and your computer.

* **Munder Difflin with Pro**, on trial or paid. Max and a Teams seat include Pro. The free monthly allowance doesn't cover this connection.
* **A Claude account.** Free allows one custom connector. On Team and Enterprise an Owner adds it first, then you connect.
* **For business if you live in the EEA, Switzerland or the UK:** Claude Team or Enterprise. Anthropic's consumer terms there ([EEA and Switzerland](https://assets.claude.com/399b2834d66aef85393d3c0ebe02a68c58dd59a3.pdf), [UK](https://assets.claude.com/cd099a54334ea9929bbd4747c17a95fdfe654021.pdf)) rule out business use of the personal plans.
* **Your computer on** for the setup, with our app open and signed in.

## How do you set it up?

Sign in to Claude in your computer's browser. Start in our app. On Team or Enterprise, after step 1 find Munder Difflin under **Customize**, **Connectors** in Claude and skip to step 4.

1. In Munder Difflin, open **Integrations**, then the **AI tools** tab. Under **What AI tools may do**, keep **Search and read** or pick **Read and hand off work**.
2. In the same tab, under **Connect your AI**, choose **Add to Claude**. Claude opens with the name and address filled in.
3. Check both and choose **Continue**. Keep the sign in settings Claude found, then **Continue** and **Add**.
4. In the browser, sign out of any other Munder Difflin account first. Choose **Connect** if shown. Sign in with the account your app uses. Keep keys and passwords out of chat.
5. Use the same Claude account in the phone app. Anthropic gives one path for web, desktop and mobile. Tap **+** in chat and turn on Munder Difflin under **Connectors** or **Plugins**.

By hand, use this address with our [Claude guide](/blog/connect-munder-difflin-to-claude/), which covers sign in errors too.

```text
https://mcp.harnessmd.com/mcp
```

<figure class="mg" data-scene="bowtie"><img src="/blog/assets/media/claude-mobile-connectors/bowtie.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person presses a button labelled Add to Claude on a chubby computer with feet, and a big mint bow tie pops onto it. The same bow tie, tiny, pops onto the phone beside it. The person carries the phone to the door, and a switch labelled Munder Difflin slides on. Tapping the scene plays it again."><figcaption>Add it once on the computer. On the phone, just switch it on.</figcaption></figure>

## How do you know it worked?

Ask on the phone: "What is my Munder Difflin office status?" The answer says whether your computer is online, when the cloud copy last synced and [what this connection may do](https://munderdiffl.in/connect). If Claude asks before it uses a tool, **Allow once** covers that one use.

## What can you ask from your phone?

Search office memory or assign work. With your computer off, searches reach only your last cloud copy, if any.

**On the train.** **Search and read** is enough.

```text
Search my Munder Difflin office: what did we decide about ___,
and what is still open? Give me the decision, its date and the source.
If you find nothing, say so. Don't start any work.
```

**Before a meeting.** Choose **Read and hand off work**. Leave the app running. With **Ask me before each hand off** on, work waits for approval at your computer.

```text
Hand this to ___ (agent) in my Munder Difflin office.
I meet ___ at ___. Write one page from our notes and task cards:
what we promised, what is late, three questions to ask.
Name the source of each point. If something is missing, say so.
Put the whole page in your result, so I can read it on my phone.
Contact nobody. Don't buy, change or delete anything.
```

It becomes a task on your board. Later ask: "What came back from my last hand off?" If the agent has a question, Claude can pass on your answer.

## How do you say yes when you are away from the computer?

Not from the phone. Our yes is given in the app on your computer, so decide before you leave. The switch **Ask me before each hand off** starts off.

* **Off:** the task goes straight to the agent you name.
* **On:** each hand off, message and temp waits in the **Inbox** until you're back and approve it.

Our advice: turn it on if your agents can send, pay or delete. A line in a request is no lock. An approval Claude shows in the chat doesn't replace ours.

<figure class="mg" data-scene="marshmallow"><img src="/blog/assets/media/claude-mobile-connectors/marshmallow.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A task card floats through the office window into a tray labelled Inbox, while a person waves from a train far away. A small agent sits beside the tray, sits on its hands, sniffs at the card and turns its chair away. The person comes in with a suitcase and says yes, and the agent dashes off with the card. Tapping the scene plays it again."><figcaption>With the switch on, the task waits in the Inbox for your yes.</figcaption></figure>

## What happens when your computer is off?

A question can still get an answer. A task waits up to 7 days.

**Searches** go to your private cloud copy, if you turned it on under **Memory**, **Privacy and sync**. Press **Sync now** before you leave ([memory guide](/blog/munder-difflin-office-memory/)). Every answer says which one answered and when it was synced.

**Hand offs** wait for your computer, then expire. On Max, Claude can send them to your [Cloud Office](/blog/munder-difflin-cloud-office/) instead, which works while your computer sleeps.

<figure class="mg" data-scene="campchair"><img src="/blog/assets/media/claude-mobile-connectors/campchair.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. The blind of a small office front is down, labelled computer off, and a thick book labelled cloud copy hangs beside the door. A speech bubble with legs, labelled a question, finds its line in the book and skips away. A card labelled a task waits up to 7 days unfolds a camping chair. The blind goes up and the card walks in. Tapping the scene plays it again."><figcaption>With the computer off, a cloud copy can answer. A task for that computer waits.</figcaption></figure>

## What if it doesn't work on the phone?

Look for your case here.

| What you see | Likely reason | What to do |
| --- | --- | --- |
| Munder Difflin isn't under **+** | Another Claude account, or no new login | Check the account. Anthropic says it's there the next time you log in on the phone |
| Claude answers without your office | It's off in this chat | Turn it on under **+** and name Munder Difflin |
| It searches but can't hand off | **Search and read** is set | Change it in our app |
| The task doesn't start | It waits for your yes or your computer | Ask for the office status. Don't send it twice |

## What stays private?

Not everything: your questions and the answers leave your computer.

* **Our server** reads searches and their results in plain text without storing them. Waiting tasks are sealed. The server keeps each hand off's progress and result until 7 days after it ends.
* **The cloud copy**, if you use it, remains searchable at Supermemory after copying stops. Use **Delete cloud copy** to remove it.
* **Claude** gets questions and answers, under Anthropic's terms.
* **Lost the phone?** Set **What AI tools may do** to **Nothing**. That stops every AI tool.

The same address works in [other AI apps](/blog/connect-munder-difflin-to-ai-with-mcp/). More: [all guides](/blog/topics/guides/). [Munder Difflin](https://harnessmd.com/download?src=claude-mobile-connectors&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

Read 30 Dec 2026:

* Anthropic: [Get started with connectors](https://claude.com/docs/connectors/getting-started.md), [add one by address](https://claude.com/docs/connectors/custom/add-unlisted.md), [use connectors](https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities), [custom connectors](https://support.claude.com/en/articles/11175166)
* Munder Difflin: [Office Connect](https://munderdiffl.in/connect)

<link rel="stylesheet" href="/blog/assets/media/claude-mobile-connectors/motion.css"><script defer src="/blog/assets/media/claude-mobile-connectors/motion.js"></script>
