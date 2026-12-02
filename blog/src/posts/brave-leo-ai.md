---
title: "Ask AI about a web page with Brave Leo, no account needed"
description: "Leo is the free AI helper built into the Brave browser. What you need, the steps, what Brave keeps, how to turn chat history off, and the limits."
date: 2026-12-03
category: ai-tools
categoryLabel: "AI tools"
type: Guide
primaryKeyword: "brave leo ai"
secondaryKeywords: ["brave leo", "brave ai assistant", "summarize web page ai", "ask ai about this page", "brave leo free"]
tags: ["Guides", "Getting Started", "Privacy"]
faq:
  - q: "Is Brave Leo free?"
    a: "Yes. Brave's Leo page says \"Brave Leo is free to use\". Its privacy policy adds that it is \"free to use with limited access\"."
  - q: "Do you need an account?"
    a: "No. Brave's Leo page says \"No account or signup is required to access the free Brave Leo experience.\""
  - q: "Does the page you ask about leave your device?"
    a: "Yes. Brave's privacy policy says Brave shares \"the prompt and content of the page or pages you're viewing\" with Leo's server. Leo's text in Brave's source code says they are \"sent to Brave servers\"."
  - q: "Does Brave keep your chats?"
    a: "Brave's privacy policy says the page and your question go to Leo's server, then says \"We don't store or retain prompts, responses, context, or personal data on our servers. We may cache large prompts to improve performance but these are deleted within minutes.\" Chat history is kept \"locally on your device\"."
---

[Brave Leo](https://brave.com/leo/) is the AI helper in the Brave browser: open it beside a web page and ask about that page. Brave's Leo page says "Brave Leo is free to use" and "No account or signup is required to access the free Brave Leo experience." Brave's [privacy policy](https://brave.com/privacy/browser/) says the page is shared with Leo's server. Checked 2 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You do not need it for this guide; its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

Checked on 2 Dec 2026 against Brave's [Leo page](https://brave.com/leo/), its [browser privacy policy](https://brave.com/privacy/browser/) and the text in Brave's source code ([Leo](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp) and [Settings](https://raw.githubusercontent.com/brave/brave-core/master/app/brave_settings_strings.grdp)). Names in quotes are theirs. Some labels come from Brave's development text, so check them against your own browser.

## What is Brave Leo?

Leo is an AI helper that sits inside the Brave browser and can answer questions about the page you have open. Brave calls it "The smart AI assistant built right in your browser." Its [page](https://brave.com/leo/) says you can ask Leo "to summarize webpages, generate content, translate, analyze text, and more. Without leaving the tab."

## What do you need?

You need the Brave browser and an internet connection, and nothing else.

* A device: [Brave says](https://brave.com/leo/) Leo is in the browser "for desktop (macOS, Windows, and Linux) and mobile (Android and iOS)".
* No account: [Brave says](https://brave.com/leo/) "No account or login is required. Just open and chat."
* No payment: Leo Premium is optional. [Brave says](https://brave.com/privacy/browser/) it gives "more models, higher usage limits, and early access to new features".

<figure class="mg" data-scene="doormat"><img src="/blog/assets/media/brave-leo-ai/doormat.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a lilac door stands closed above a sky doormat that reads Just open and chat. A yellow key floats beside the door, then drifts aside unused as the door swings open on its own. Behind the door a mint chat card appears under a blue label that reads No account. Tap the door to close it and open it again."><figcaption>Brave's Leo page says "No account or login is required. Just open and chat." Read 2 Dec 2026.</figcaption></figure>

## How do you ask about a page, step by step?

You open the page, open Leo beside it, and type a question.

1. Download Brave from [Brave's own site](https://brave.com/download/) or your phone's app store, and open it.
2. Open the page you want help with, such as a long returns policy or a set of terms.
3. On a computer, "click the Leo AI icon in the toolbar". On a phone, "Tap the Brave menu button and choose the Leo AI icon." ([Brave's Leo page](https://brave.com/leo/))
4. Ask for a summary first. Brave's [development text](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp) offers a ready prompt named "Summarize this page".
5. Ask your own question about the page, such as what the deadline is or what a fee covers.
6. Open the part of the page Leo points to and read it yourself.

<figure class="mg" data-scene="openbook"><img src="/blog/assets/media/brave-leo-ai/openbook.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a lilac book lies open. A sky question bubble rises from its page with the words Summarize this page, and a mint answer card unfolds below it with plain soft white lines. A yellow bookmark then slides onto the part of the page the answer points to. Tap the book to clear the bubble and the card and ask again."><figcaption>Brave's development text offers a ready prompt named "Summarize this page". Brave's source code, read 2 Dec 2026.</figcaption></figure>

## How do you turn chat history off?

You turn it off on the Leo page of the browser's settings, where one switch controls whether conversations are stored. Brave's [privacy policy](https://brave.com/privacy/browser/) says: "You can disable conversation history entirely or delete individual conversations".

* To get there, Brave's [development text](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp) says: "Go to Settings > Leo."
* Read the warning before you switch it off. Brave's [development text](https://raw.githubusercontent.com/brave/brave-core/master/app/brave_settings_strings.grdp) says it "will permanently erase all previously stored conversations. This action can't be undone."
* For one chat you do not want kept, use a temporary chat. [Brave says](https://brave.com/leo/) "Temporary chats don't log in your history. Instantly delete chats when they're closed."
* Brave [also says](https://brave.com/privacy/browser/) "Conversations in Private Windows or Private Windows with Tor are never saved to history."

## What does it get wrong?

Leo can give wrong answers, and Brave says so plainly. Its [page](https://brave.com/leo/) states that "Leo's responses may contain misleading information and/or factual inaccuracies."

* Check what matters. Brave's advice: "Always double-check Leo's responses (for example, try the same query on Brave Search) before quoting them."
* Be careful with big topics. Brave [asks](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp) for "caution with any answers related to health, finance, personal safety, or similar".
* Some pages do not work. One message in Brave's development text reads: "The summarizer feature is currently available only for select articles and other long-form web pages."

## Is it private?

Brave's [Leo page](https://brave.com/leo/) says "Leo doesn't retain or share chats", but the page you ask about is still sent to Brave. Leo's text in Brave's [source code](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp) says the content of the page, any text you highlight and your question "will be sent to Brave servers in order for Leo to provide a response".

* Shared with Leo's server, says Brave's [privacy policy](https://brave.com/privacy/browser/): "the prompt and content of the page or pages you're viewing".
* Not stored, [Brave says](https://brave.com/privacy/browser/): "We don't store or retain prompts, responses, context, or personal data on our servers."
* One exception: "We may cache large prompts to improve performance but these are deleted within minutes."
* No address: "We do not collect identifiers that can be linked to you (such as IP address)."
* Some counting: Brave says it extracts "non-identifying metadata, such as the broad category of a user query".
* Feedback is different. A thumbs up or down sends the "full text of the current conversation", deleted "after 1 year".

<figure class="mg" data-scene="hotairballoon"><img src="/blog/assets/media/brave-leo-ai/hotairballoon.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background, a soft white hot air balloon lifts a lilac page card up to a blue cloud while a sky label reads sent to Brave servers. The balloon floats back down carrying a mint answer card. At the cloud, a yellow tag reads deleted within minutes and the cloud empties. Tap the balloon to send the page up again."><figcaption>The page you ask about is "sent to Brave servers", says Leo's text in Brave's source code (read 2 Dec 2026). Brave's privacy policy of 23 Sep 2026 says prompts are not stored, but large prompts may be cached and are "deleted within minutes".</figcaption></figure>

[Brave itself says](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp): "Don't submit sensitive or private information to Brave Leo". Our view: keep bank pages, medical results and anything with an ID number out of it.

Also on this blog: [How to ask AI a private question with Duck.ai, free, no account](/blog/duck-ai-private-chat/).

## What if it does not work?

Most problems are the free limit, a page Leo cannot read, or a chat that has grown too long. The messages quoted here come from Brave's development text.

* "Response rate limit reached". [Brave says](https://brave.com/leo/) Leo "may be more or less accessible depending on traffic levels and usage". Try again later.
* Leo will not summarize the page. Select the text you need, then ask about that.
* "This conversation is long and Leo may start forgetting things soon." Start a new conversation.
* A model shows a "Premium" label. Brave's [development text](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp) has a button named "Switch to the free model".

Also on this blog: [Translate a menu offline with the Google Translate camera](/blog/google-translate-camera-offline/). More guides like these are on the [AI tools](/blog/topics/ai-tools/) page.

## Sources

Checked on 2 Dec 2026:

* Brave's Leo page: [Brave Leo AI](https://brave.com/leo/)
* Brave's [Browser Privacy Policy](https://brave.com/privacy/browser/), last updated 23 Sep 2026
* Brave's wiki page [Brave Leo](https://github.com/brave/brave-browser/wiki/Brave-Leo), last edited 16 Jul 2025
* Leo's English text and the Settings text in Brave's source code, development branch: [Leo](https://raw.githubusercontent.com/brave/brave-core/master/components/resources/ai_chat_ui_strings.grdp) and [Settings](https://raw.githubusercontent.com/brave/brave-core/master/app/brave_settings_strings.grdp)
* Brave's [Premium page](https://brave.com/premium/) and [download page](https://brave.com/download/)

This guide is independent. It is not made, checked or paid for by Brave.

<link rel="stylesheet" href="/blog/assets/media/brave-leo-ai/motion.css"><script defer src="/blog/assets/media/brave-leo-ai/motion.js"></script>
