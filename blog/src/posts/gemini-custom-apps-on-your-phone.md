---
title: "Gemini Custom Apps on Your Phone: How Do You Reach Your Office?"
seoTitle: "Gemini Custom Apps on Your Phone: Setup and First Requests"
description: "Gemini custom apps are connected on the web, then work in the phone app. Google's conditions, the steps for your own office of agents, and what fails."
date: 2026-12-30
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "gemini custom apps"
secondaryKeywords: ["gemini mcp", "gemini custom mcp", "gemini connected apps", "gemini custom app on phone", "gemini mcp server"]
tags: ["Guides", "MCP", "Gemini", "Integrations"]
faq:
  - q: "Can I connect a custom app in the Gemini mobile app?"
    a: "No. Google's page, read 30 Dec 2026, says you can only connect custom apps in the Gemini web app, at gemini.google.com. It has steps for a computer and for the browser on a phone or tablet. Once connected, the custom app is available in the Gemini mobile app and in the web app."
  - q: "Can I use Gemini custom apps outside the US or with a work account?"
    a: "Not for now. Google's page asks you to be 18 or over and in the US, signed in with a personal Google Account, with History on, and says custom apps are only available in English. Work and school accounts are left out for now."
  - q: "Which Munder Difflin plan do I need?"
    a: "Pro, on trial or paid. Max and a Teams seat include it. The free monthly allowance does not cover connecting an AI app."
  - q: "Can I approve a hand off from my phone?"
    a: "You can answer Gemini's own question in the Gemini chat. If you turn on Ask me before each hand off in Munder Difflin, that second yes is given in the Inbox of our app on your computer."
  - q: "Does Google check Munder Difflin?"
    a: "No. It is a custom app you add yourself by its address. Google says it does not control, monitor or secure third party MCP servers, so connect only servers you trust."
---

Gemini custom apps require a personal Google Account, English and History on. You must be 18 or over and in the US. With Munder Difflin Pro, connect only on the web at gemini.google.com. Then use @ on your phone or the web. Checked 30 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=gemini-custom-apps-on-your-phone&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What do Gemini custom apps need?

They need the right Google account, and our office needs Pro. A custom app is Google's name for a tool you link by its MCP server address, so "Gemini custom MCP" means the same thing.

[Google's page](https://support.google.com/gemini/answer/17209137?hl=en) sets these conditions for now:

* You're 18 or over and in the US.
* You sign in with a personal Google Account. Work and school accounts are left out.
* **History** is on. Custom apps are unavailable while it's off.
* You use Gemini in English.

<figure class="mg" data-scene="tulip"><img src="/blog/assets/media/gemini-custom-apps-on-your-phone/tulip.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A big tulip stands open on a sunny window sill with a tiny office inside. A person dusts the flower pot and bumps a switch from History on to History off, and the tulip closes over the agents, with one foot still sticking out. The person flips the switch back, the tulip opens and the agents carry on. Tapping the scene plays it again."><figcaption>Custom apps are unavailable while History is off.</figcaption></figure>

On our side you need **Pro**, on trial or paid. Max and a Teams seat include it. The free monthly allowance doesn't cover this connection. Have the app open and signed in for the setup.

Google says it doesn't control, monitor or secure third party MCP servers. Ours is one you add yourself. It isn't listed or endorsed by Google.

## How do you connect your office to Gemini?

Connect it once in a browser, with the same Google Account you use on your phone. This is the address:

```text
https://mcp.harnessmd.com/mcp
```

1. In Munder Difflin, open **Integrations**, then the **AI tools** tab. Under **What AI tools may do**, keep **Search and read** or pick **Read and hand off work**.
2. On your computer, open [gemini.google.com](https://gemini.google.com).
3. Click **Settings**, then **Connected Apps**. If you don't find it, click **Personal Intelligence** first.
4. Under "Custom apps", paste the address into **Add a custom app link to get started**. If you've connected one before, click **Add a custom app**.
5. Click **Next** and follow the screen. On the page that opens, sign in with your Munder Difflin account. No key or password goes into a chat.

In your phone or tablet browser at gemini.google.com, tap **Menu**, **Settings**, then **Connected Apps** (under **Personal Intelligence** if needed). Tap **Add a custom app**, paste the address and follow step 5.

Our [Gemini guide for the web](/blog/connect-munder-difflin-to-gemini/) explains which account goes where.

<figure class="mg" data-scene="beanstalk"><img src="/blog/assets/media/gemini-custom-apps-on-your-phone/beanstalk.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person plants one bean in a pot labelled connect once. A beanstalk shoots up past two balconies, one with a computer labelled web app and one with a phone labelled mobile app. The same small office house grows on it at both balconies, and an agent waves from each window. Tapping the scene plays it again."><figcaption>You connect once in the web app. After that it's in the mobile app too.</figcaption></figure>

## How do you use it in the Gemini mobile app?

Type **@**, pick Munder Difflin, write your request and tap **Submit**. That's how [Google describes it](https://support.google.com/gemini/answer/13695044?hl=en&co=GENIE.Platform%3DAndroid) for Connected Apps on a phone.

Ask “What is my Munder Difflin office status?” Look for your plan. Avoid confidential searches. People may review chats. Depending on your Gemini History settings, Google may train models on prompts and office results.

**In front of a client's door.** **Search and read** is enough.

```text
What does my office know about ___? Give me three facts
I should have in mind right now, each with its date and source.
If you find nothing, say so. Don't start any work.
```

For this task, choose **Read and hand off work**. With **Ask me before each hand off** on, work waits for approval at your computer.

```text
Hand this to ___ (agent) in my office: compare the three venues
in our notes by price, size and cancellation terms. One page.
If a price is missing, say so. It's a draft for me:
don't book, send, change or delete anything.
```

The hand off becomes a task on your board. Later, pick Munder Difflin again and ask: "What came back from my last hand off?"

## Who says yes before work starts?

Gemini asks you first. Our app asks a second time, if you want it to.

* **Gemini's question.** Google says Gemini currently requires manual confirmation for any write actions, and adds that Gemini can make mistakes. So read the text before you confirm. You asked for "three venues", and it may say "thirty venues".
* **Our switch.** **Ask me before each hand off** is off at the start. Turn it on, and each hand off, message and temp waits in the **Inbox** until you approve it.

<figure class="mg" data-scene="cottages"><img src="/blog/assets/media/gemini-custom-apps-on-your-phone/cottages.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person asks a messenger agent for three venues. The agent holds up a card that says thirty venues, and thirty small houses on legs line up behind it. The person stops with a finger above a button labelled confirm, corrects the card to three venues, and most of the houses walk home. Tapping the scene plays it again."><figcaption>Read what Gemini is about to send before you confirm.</figcaption></figure>

Our yes is given in the app on your computer, not on the phone. So decide before you leave. With the switch off, work can start while you're out. If your agents can send, pay or delete, turn it on and let the task wait.

## What happens when your computer is off?

Tasks for that computer wait. Searches can use your cloud copy if enabled.

* **A search** goes to your private cloud copy, if you turned it on under **Memory**, **Privacy and sync**. The answer says which one answered and when it was synced.
* **A hand off** waits up to 7 days for your computer, then expires. On Max it can go to your [Cloud Office](/blog/munder-difflin-cloud-office/), which works while your computer sleeps.

## What if Gemini doesn't reach your office?

Look for your case here first.

| What you see | Likely reason | What to do |
| --- | --- | --- |
| No "Custom apps" in the settings | An unmet requirement | Check your age (18 or over), US location, personal Google Account, English and **History** setting |
| Gemini answers from general knowledge | It didn't use your office | Type **@**, pick Munder Difflin, ask again |
| It searches but can't hand off | **Search and read** is set | Change it in our app |
| The task doesn't start | It waits for your yes or for your computer | On the computer, open **Integrations**, **AI tools**, **Requests** |

The [Claude app](/blog/claude-mobile-connectors/) is another way in from a phone in supported countries. You must be at least 18 and meet any higher local age requirement. For business in the European Economic Area, Switzerland or the UK, use Claude Team or Enterprise.

## What stays private?

[Our server](https://munderdiffl.in/connect) reads searches and results in plain text without storing them. The desktop app keeps requests and replies for 7 days after they end. Waiting hand offs are sealed. The server keeps progress and results until 7 days after each hand off ends.

What reaches Gemini is under Google's terms. Its [Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en) asks you not to enter confidential information you wouldn't want a reviewer to see or Google to use to improve its services. Google also warns that Gemini may share information from your chat and other sources, such as Connected Apps, with a custom app.

Set **What AI tools may do** to **Nothing** for all AI tools. For Gemini alone, switch off Munder Difflin in **Connected Apps** at gemini.google.com. More: [all guides](/blog/topics/guides/), [other AI apps](/blog/connect-munder-difflin-to-ai-with-mcp/). [Munder Difflin](https://harnessmd.com/download?src=gemini-custom-apps-on-your-phone&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for.

## Sources

* Google, [Connect and manage custom apps for Gemini Apps](https://support.google.com/gemini/answer/17209137?hl=en) (computer, Android and iPhone versions), read 30 Dec 2026
* Google, [Use and manage Connected Apps in Gemini](https://support.google.com/gemini/answer/13695044?hl=en&co=GENIE.Platform%3DAndroid) and [Gemini Apps Privacy Hub](https://support.google.com/gemini/answer/13594961?hl=en), read 30 Dec 2026
* Munder Difflin, [Office Connect](https://munderdiffl.in/connect), read 30 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/gemini-custom-apps-on-your-phone/motion.css"><script defer src="/blog/assets/media/gemini-custom-apps-on-your-phone/motion.js"></script>
