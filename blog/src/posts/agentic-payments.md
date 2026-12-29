---
title: "Agentic Payments: What an AI Agent Can Buy, and What You Approve"
seoTitle: "Agentic Payments: What Agents Can Buy, What You Approve"
description: "Agentic payments for small businesses: what Claude Duet, Google and Razorpay let an agent buy today, ChatGPT Wallet's status, who approves, and a safe setup."
date: 2026-12-29
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "agentic payments"
secondaryKeywords: ["ai agent payments", "agentic commerce", "chatgpt wallet", "claude duet link", "razorpay ace", "agent payments protocol"]
tags: ["Concepts", "AI Agents", "Human-in-the-Loop", "founders"]
faq:
  - q: "Can an AI agent pay without asking me?"
    a: "Not by default in the tools on this page. The help pages for Claude Duet, ChatGPT Wallet and Google's agentic checkout, read 27 Dec 2026, all describe your approval before a purchase. But some services let you approve a limit in advance, such as a Link balance or UPI Reserve Pay. Up to that limit, the agent can pay without asking again."
  - q: "Can I pay with ChatGPT today?"
    a: "OpenAI's help page, read 27 Dec 2026, says ChatGPT Wallet is temporarily unavailable. It was built for eligible Plus and Pro users in the United States who have a dot."
  - q: "Should I give an AI agent my card number?"
    a: "Not in the chat. OpenAI's Wallet page says to enter card details in its secure form, not in chat. With Link, Anthropic says Claude Duet can see the last four digits and your billing address, but does not have access to your full card number."
  - q: "Who is responsible if the agent buys the wrong thing?"
    a: "It depends on the tool. Link's FAQ says you are responsible for all purchases your agent makes, even if it buys a different product by accident. For a wrong item, Google sends you to the merchant. Anthropic asks you to contact its support if Claude Duet chose a different product than you requested."
  - q: "Can an AI agent pay by UPI?"
    a: "It can prepare the payment. In Razorpay's agent checkout, its docs, read 27 Dec 2026, say only the customer can approve a UPI payment, in their own UPI app. With UPI Reserve Pay, the customer approves a limit for one shop once, and payments within it need no new PIN. Cash on delivery on Magic Checkout is different: the agent places the order. It is told to get the customer's yes first, but Razorpay says it cannot check that."
---

For owners of small and mid size businesses: agentic payments mean that an AI agent finds the item, fills in the order and pays from a card or wallet you connected, once you say yes. The tools below are built to ask you first. Country, limits and who helps you afterwards differ. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agentic-payments&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What can an AI agent pay for today?

Ordinary online orders, such as printer ink or shipping labels, in a few countries and at shops that accept it. From the makers' help pages, read 27 Dec 2026:

| Tool | Who can use it | Who approves | If it goes wrong |
| --- | --- | --- | --- |
| [Claude Duet with Link](https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet) | Pro, Max and Ultra plans in the US, Brazil, Canada, Japan, Mexico and Singapore. [Announced](https://claude.com/changelog/claude-duet-pays-with-link) 21 Oct 2026 as a research preview | You, each purchase, in Link | The store for refunds, Link Support for a payment you do not recognize |
| [Claude Duet with Shop Pay](https://support.claude.com/en/articles/17666489-how-to-use-shop-pay-with-claude-duet) | The same plans, US only, with a US payment method | You, each purchase, in Shop Pay | The store, or Shop support for a charge |
| [Google's agentic checkout](https://support.google.com/googlepay/answer/16421147) | US and Australia, in English, at select merchants. The page's section on fixing issues names only the US | You [confirm](https://support.google.com/googleshopping/answer/13971184) item, card and address. If the price then goes up, it does not buy | The merchant |
| [ChatGPT Wallet](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet) | "Temporarily unavailable". Built for eligible Plus and Pro users in the US who have a [dot](/blog/what-is-chatgpt-dots/) | You, each purchase, with Face ID or similar | The merchant for refunds, your card issuer for disputed charges |

In Claude Duet, you approve the amount. The agent then pays with a one time card that works once, up to that amount. [Link's FAQ](https://support.link.com/questions/link-agent-wallet-faq) lists the same countries without Brazil, so check your account first. Stripe, which owns Link, [also names](https://stripe.com/use-cases/agentic-commerce/agents) Meta Muse, for US customers, and Grok Bot as agents that pay with it.

<figure class="mg" data-scene="press"><img src="/blog/assets/media/agentic-payments/press.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent with a full basket waits beside a tall metal card press and holds up a slip. A person puts a hand on a yellow plate, with the label you approve the amount. The press lights up and pushes out a plain card, labelled one time card. The agent hands the card over at a shop counter and the card breaks into small pixels, with the label works once. Tapping the scene plays it again."><figcaption>In Claude Duet you approve the amount. The one time card works once.</figcaption></figure>

## What do you still approve yourself?

The shop, the item and the total, before the money moves. Read them on the approval screen, not in the chat: a web page or an email [can carry instructions](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) meant to redirect the agent.

Three details in the small print matter:

* **A yes given in advance.** In the US, [except New York](https://docs.stripe.com/agentic-commerce/agents/link-agent-wallet/balance-and-approval-policies), Link also offers a [balance](https://support.link.com/questions/set-up-a-balance-for-agent-wallet-purchases) with a limit per purchase that you choose. Up to that limit, the agent need not ask again. To be asked each time, do not set one up. If you have one, set the limit to $0: Link's help page, read 27 Dec 2026, says that stops the agent from skipping approvals. Anthropic says Claude Duet is designed to ask before paying, even if you have set a rule. [OpenAI's Wallet terms](https://openai.com/policies/chatgpt-wallet-terms/) mention approval in advance too.
* **Who carries the mistake.** Link's FAQ says you are responsible for all purchases your agent makes, even if it buys a different product by accident. OpenAI's terms say it assumes no liability for purchases, and that the dispute rights in your card agreement still apply.
* **Whose card.** For a business card, OpenAI's terms say your organization must permit you to store it.

## What about UPI in India?

The customer approves, in their own UPI app. [Razorpay's post of 21 Dec 2026](https://razorpay.com/blog/razorpay-ace-agentic-commerce) says ACE is live with more than 5,000 brands. On a brand's own site, the agent fills in the order and creates a UPI link or QR code. A limit in advance exists too: [UPI Reserve Pay](https://razorpay.com/docs/payments/recurring-payments/upi-reserve-pay), which Razorpay activates on request. Its docs, read 27 Dec 2026, say a customer can approve up to ₹10,000 once, for up to 90 days. The shop's charges within that need no new PIN. More such options are being built with NPCI and card networks.

<figure class="mg" data-scene="relay"><img src="/blog/assets/media/agentic-payments/relay.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An office corridor is painted as a running track with a white line across the middle. An agent runs in with a rolled up order form, with the label the agent fills in the order, and stops exactly on the line. A customer takes the form, reads it and taps a plain phone once, with the label the customer approves in their UPI app. A parcel lands at the end of the track. Tapping the scene plays it again."><figcaption>The agent fills in the order. The customer approves in their UPI app.</figcaption></figure>

Do you sell through Razorpay's Magic or Standard Checkout? Its [docs](https://razorpay.com/docs/payments/agent-ready-checkout) say the agent tools are on by default. With cash on delivery on Magic Checkout, the agent places the order. It is told to get the customer's yes first, but Razorpay says it cannot check that. See [what WebMCP means for your shop](/blog/what-is-webmcp/).

## Are Visa, Mastercard and American Express ready?

Partly. All three have a programme for agent payments, each at its own stage. Ask your bank what it offers.

* **Visa** says its [Intelligent Commerce](https://www.visa.com/en-us/solutions/intelligent-commerce) product is still being deployed. Its [plan with OpenAI](https://corporate.visa.com/en/sites/visa-perspectives/innovation/visa-openai-partnership.html), of 10 June 2026, names spending limits and approval thresholds set by the consumer or business.
* **Mastercard's** [developer notes](https://developer.mastercard.com/mdes-customer-service/documentation/release-history/release-notes-july2026/) say card issuers enabled for Agent Pay can set limits per day, week, month or transaction.
* **American Express** says that "in the future" it will [protect eligible customers](https://www.americanexpress.com/en-us/company/agentic-commerce/) from charges related to a registered agent's error, if the agent sent it what the customer approved.

There is also [AP2](https://ap2-protocol.org/), an open protocol that Google said on 28 Apr 2026 it was [donating to the FIDO Alliance](https://blog.google/products-and-platforms/platforms/google-pay/agent-payments-protocol-fido-alliance/). The buyer approves one checkout or a set of limits, and the signed record can serve as evidence. How that settles a dispute is outside the scope of version 0.2.

## What is a safe agentic payments setup for a small business?

One agent, one card, a cap, and a person's yes on every payment. This setup is ours, not a maker's. Copy it into your agent's instructions. An instruction is not a lock, so also set the cap in the wallet or with your card issuer, if they offer one.

```text
You may: search, compare, fill the basket, prepare the order.
Shops: only the ones on this list: ___
Cap: ___ per purchase, ___ per month. Over the cap: stop.
Under the cap: ask me before every payment. Show shop, items, total, delivery address, and if it repeats.
Leave to a person: new suppliers, changed bank details, invoices, payroll, tax, refunds, subscriptions.
Never ask for or accept card numbers, security codes or passwords in the chat.
After an order: save the shop's confirmation. If there is none, do not try again. Tell me.
```

<figure class="mg" data-scene="barrier"><img src="/blog/assets/media/agentic-payments/barrier.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A car park height bar with the sign cap hangs across a lane in an office. An agent pushes a tall parcel, bumps the bar and turns round, with the label over the cap: stop. It comes back with a low parcel, rolls under the bar and stops at a desk, with the label under the cap: ask me. A person checks the slip and stamps it, and only then a gate opens. Tapping the scene plays it again."><figcaption>Over the cap: stop. Under the cap: ask me.</figcaption></figure>

This is not financial advice. Start with one cheap order you can return.

## What can agents do before the payment?

Most of the work: compare quotes, check an invoice against the order, draft the purchase list. None of that needs a card. [Munder Difflin](https://harnessmd.com/download?src=agentic-payments&cta=end) is not a payment tool. It runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. See [what Claude Duet is](/blog/what-is-claude-duet/), or our [Concepts hub](/blog/topics/concepts/).

## Sources

Read 27 Dec 2026:

* [Anthropic](https://support.claude.com/en/articles/17666484-how-to-use-link-by-stripe-with-claude-duet), [OpenAI](https://help.openai.com/en/articles/20001654-making-purchases-with-chatgpt-wallet), [Google](https://support.google.com/googlepay/answer/16421147), [Razorpay](https://razorpay.com/blog/razorpay-ace-agentic-commerce)
* [Visa](https://www.visa.com/en-us/solutions/intelligent-commerce), [Mastercard](https://developer.mastercard.com/mdes-customer-service/documentation/release-history/release-notes-july2026/), [American Express](https://www.americanexpress.com/en-us/company/agentic-commerce/), [AP2](https://ap2-protocol.org/)

<link rel="stylesheet" href="/blog/assets/media/agentic-payments/motion.css"><script defer src="/blog/assets/media/agentic-payments/motion.js"></script>
