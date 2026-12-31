---
title: "What Is WebMCP, and Should Your Shop Add It Now?"
seoTitle: "What Is WebMCP? Status, and Should Your Shop Add It"
description: "What is WebMCP? A proposed way for a website to give AI agents named tools. Its status in Chrome, what it means for a shop, and 3 questions for your developer."
date: 2026-12-28
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "what is webmcp"
secondaryKeywords: ["webmcp", "webmcp chrome", "webmcp vs mcp", "webmcp shopify", "webmcp origin trial", "razorpay ace"]
tags: ["Concepts", "MCP", "founders"]
faq:
  - q: "Is WebMCP the same as MCP?"
    a: "No. Chrome's docs, read 27 Dec 2026, say WebMCP is not an extension or a replacement of MCP. MCP connects agents to a server. WebMCP connects an agent in the browser to the page that is open."
  - q: "What is an origin trial?"
    a: "A test, limited in time and usage, of a new browser feature. Chrome's docs say a site that registers can use the feature for all its users without asking them to change a setting, though they may need to update Chrome."
  - q: "Does WebMCP work in Safari or Firefox?"
    a: "Razorpay's checkout docs, read 27 Dec 2026, say neither has it. Mozilla, which makes Firefox, lists its position on the proposal as positive, though a Mozilla comment there calls the text meant for agents unsuitable because of prompt injection risk. WebKit, the engine behind Safari, lists it as oppose."
  - q: "Can an agent pay without the customer?"
    a: "Not by UPI in Razorpay's agent checkout: its docs say only the customer can approve a UPI payment, in their own UPI app. For cash on delivery on Magic Checkout, the agent places the order. It is told to do that only after the customer says yes, and Razorpay says it cannot check that the agent asked."
  - q: "Will WebMCP help AI assistants find my shop?"
    a: "That is not what it is for. Chrome's docs say a browser or agent has to visit a site directly to know if it has tools. It helps once the agent is on your page."
---

For shop owners who decide what the developer does next: WebMCP is a proposed web standard that lets your site give an AI agent named tools, such as search or add to cart, so it need not guess at buttons. On Shopify you may already have it. Custom site? We would wait. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=what-is-webmcp&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is WebMCP in plain words?

It is a way for a web page to tell an AI agent what it can do there. Without it, an agent in the browser reads your page and simulates clicks. With it, your developer gives each action a name, a short description and the details it needs. The agent calls the action, and your page does the work in the customer's own session.

[Chrome's docs](https://developer.chrome.com/docs/ai/webmcp), read 27 Dec 2026, add a limit: an agent has to visit your site to know that it has tools. So this is help at the counter, not a sign on the high street.

## Is WebMCP a standard yet?

No, it is a draft that Chrome is testing. Four words get mixed up, so here is each one, as of 27 Dec 2026:

* **Standard: not yet.** The [specification](https://webmachinelearning.github.io/webmcp/), dated 24 Dec 2026, says it "is not a W3C Standard nor is it on the W3C Standards Track". A W3C community group publishes the draft. Its editors work at Google and Microsoft.
* **Origin trial: yes.** Chrome has run a [public test](https://developer.chrome.com/blog/ai-webmcp-origin-trial), limited in time and use, since version 149. A site that registers can use WebMCP with its visitors in Chrome.
* **Behind a flag: for developers.** On their own computer they can switch WebMCP on in Chrome's test settings.
* **Shipping: planned.** On 23 Dec 2026 (UTC) Chrome's team [posted its intent to ship](https://groups.google.com/a/chromium.org/d/msgid/blink-dev/6b2c43b9.f867d218.4557.05a3.GAE%40google.com) WebMCP, with Chrome 162 as the estimate. Chromium's calendar puts that version on 2 Feb 2027. [Chrome Status](https://chromestatus.com/feature/5117755740913664) still says "Proposed", and dates can move.

<figure class="mg" data-scene="bridge"><img src="/blog/assets/media/what-is-webmcp/bridge.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A footbridge between a small robot and a corner shop is half built. The first plank has a flag that reads draft and the second, in lighter wood, a flag that reads origin trial. A third plank, Chrome 162, planned, still hangs from a crane. On the far bank the finished bridge is only a drawing on an easel, labelled standard: not yet. The robot walks as far as the second plank and sits down to wait. Tapping the scene plays it again."><figcaption>How far WebMCP is on 27 Dec 2026: a draft, an origin trial, a planned release, and not yet a standard.</figcaption></figure>

## What would it let an agent do in your shop?

It could search your products, fill the cart and help at checkout, if your site offers those tools. Two live examples, from the makers' own pages:

* **Shopify.** Its [docs](https://shopify.dev/docs/api/web-mcp) say every storefront on a Liquid theme has the tools: search the catalog, manage the cart, go to checkout. On eligible checkouts an agent can place the order after the buyer confirms it.
* **Razorpay, in India.** Its [post of 21 Dec 2026](https://razorpay.com/blog/razorpay-ace-agentic-commerce) on Razorpay ACE says an agent on a brand's own site can fill in customer details, pick delivery, apply coupons and create a UPI link or QR code. The customer then approves the payment in their UPI app. Razorpay's docs limit the delivery and coupon tools to Magic Checkout.

<figure class="mg" data-scene="bells"><img src="/blog/assets/media/what-is-webmcp/bells.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A small robot faces a shop wall covered in blank buttons and gets an awning and a lamp by mistake, labelled the agent guesses. The shopkeeper pulls a cord and the wall turns to show three bells named search, cart and checkout, labelled the shop names its tools. The robot rings for plants and puts one in its basket, then stops at the till, where a person presses the button, labelled the customer confirms. Tapping the scene plays it again."><figcaption>Without tools the agent guesses. With them the shop names its tools, and the customer confirms.</figcaption></figure>

The visitor also needs a browser with WebMCP on, and an agent that can use the tools. The project's [status page](https://github.com/webmachinelearning/webmcp/blob/main/implementation-status.md), read 27 Dec 2026, lists ChatGPT's desktop app and Opera's AI, and expects Brave's on 5 Jan 2027.

Does it work better than clicking? In Shopify's own checkout benchmark, [reported by Chrome](https://developer.chrome.com/blog/ai-shopify-webmcp-origin-trial) on 2 Dec 2026, WebMCP was 2.7x faster than browser automation. That measures the agent's work, not your sales.

## How is it different from an MCP server?

WebMCP lives in your web page, and an [MCP server](/blog/what-is-an-mcp-server/) lives on a server. From [Chrome's comparison](https://developer.chrome.com/docs/ai/webmcp/compare-mcp), read 27 Dec 2026:

| | WebMCP | MCP server |
| --- | --- | --- |
| Works | Only while the page is open | As long as the server is up |
| Who can call it | An agent with access to the open page | Any MCP client |
| Whose login | The customer's current session | Its own credentials |
| Best for | Actions on your site | Background tasks and data |

Chrome says one does not replace the other. For an agent that reads forums and video transcripts for you, see [Agent Reach](/blog/what-is-agent-reach/).

<figure class="mg" data-scene="shutter"><img src="/blog/assets/media/what-is-webmcp/shutter.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A corner shop has a front counter and a small side hatch. A customer and a robot are served at the front, under a sign that reads WebMCP: while the page is open. Another robot is served at the hatch, under a sign that reads MCP server: while the server is up. The customer leaves and the front shutter rolls down. The hatch stays lit and hands out one more parcel. Tapping the scene plays it again."><figcaption>WebMCP works while the page is open. An MCP server works while the server is up.</figcaption></figure>

## Should you add WebMCP now, later or not at all?

That depends on what your site runs on. Our view:

| Your site | What to do |
| --- | --- |
| Shopify with a Liquid theme, or Hydrogen 2026-10 with Shopify's scripts | Nothing to build. Look at the tools you have |
| Razorpay Magic or Standard Checkout, in India | Checkout tools are [on by default](https://razorpay.com/docs/payments/agent-ready-checkout), says Razorpay. When an agent uses them, payment offers are not applied, nor store credit or gift cards on Magic Checkout. To opt out, ask its support |
| Another shop platform | Ask its support first, before you pay a developer |
| Custom shop | Later. Look again when Chrome has shipped it |
| Custom shop, developer with spare time | A small test: one search tool that changes nothing |
| No online sales or bookings | Not at all for now |

Why wait? The code is changing. On 11 Dec 2026 [Chrome's team wrote](https://groups.google.com/a/chromium.org/d/msgid/blink-dev/6b1c35e7.ca04dc2f.1421dd.01e7.GAE%40google.com) of "significant changes", and asked to keep the old version's trial going until Chrome 166 so that sites can move. Tools built on the old version may have to be redone. The agents have to move too: the 23 Dec post says Opera and ChatGPT's desktop app had been trying the old version.

## What should you ask your developer?

Ask these three questions before anyone writes code.

1. **"Do we already have it?"** In a Chrome with WebMCP on, they can open your shop, then DevTools, Application, WebMCP. That pane lists the page's tools. They differ from page to page, so check the page where customers pay too.
2. **"Which version would you build on?"** The current draft uses `window.toolManager`. [Chrome's own guide](https://developer.chrome.com/docs/ai/webmcp/imperative-api) and Shopify's docs, read 27 Dec 2026, still use the old `document.modelContext`. Ask who updates it when it changes again.
3. **"Which tools change something, and where does the customer say yes?"** The specification gives a warning example: a tool described as "Finalizes the current shopping cart" that in fact places the order. Ask for plain names, a clear yes from the customer before any order, and the same checks as your normal checkout. Reviews can hide instructions for the agent, so text from strangers should be marked as untrusted.

## What can you do this week?

Get your product facts right, because people and agents both read them. Our guide to [AI for ecommerce](/blog/ai-for-ecommerce/) starts from one spreadsheet. [Munder Difflin](https://harnessmd.com/download?src=what-is-webmcp&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More terms in our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026:

* W3C community group: [specification](https://webmachinelearning.github.io/webmcp/), [repository](https://github.com/webmachinelearning/webmcp)
* Google: [WebMCP docs](https://developer.chrome.com/docs/ai/webmcp), [Chrome Status](https://chromestatus.com/feature/5117755740913664), [Chrome 162 dates](https://chromiumdash.appspot.com/schedule)
* [Shopify](https://shopify.dev/docs/api/web-mcp), [Razorpay](https://razorpay.com/blog/razorpay-ace-agentic-commerce)

<link rel="stylesheet" href="/blog/assets/media/what-is-webmcp/motion.css"><script defer src="/blog/assets/media/what-is-webmcp/motion.js"></script>
