---
title: "Why Claude Opus 5.6 stops or switches model, and what to do"
seoTitle: "Claude Opus 5.6 Stops or Switches Model? Five Reasons, Five Fixes"
description: "Claude Opus 5.6 stops for five common reasons: a safety check, a usage limit, a long chat, a permission request or a cut off reply. How to tell, and the fix."
date: 2026-12-24
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "claude opus 5.6 stops"
secondaryKeywords: ["why does claude keep stopping", "claude switched models", "claude opus 5.6 refuses", "claude stopped mid task"]
tags: ["Guides", "Models", "Claude"]
faq:
  - q: "Why did Claude switch from Opus 5.6 to another model?"
    a: "A safety check flagged something in the chat. Anthropic's help page, read 24 Dec 2026, says Claude then runs the blocked request again on a less capable model in the same conversation, shows a notice and labels the reply with the model that answered."
  - q: "How do I get back to Opus 5.6 after a switch?"
    a: "Choose it again in the model picker. Anthropic says the picker stays on the less capable model for the rest of the conversation until you change it, and that the same request can be flagged again while it is still in the chat."
  - q: "Can a file I attached make Claude stop?"
    a: "Yes. Anthropic says the checks review everything the model reads, including memory, connector content, web search results and files, so content you didn't type can trigger a switch."
  - q: "Can I turn automatic model switching off?"
    a: "Yes. Go to Settings, then Capabilities, and turn off 'Switch models when a message is flagged'. A flagged request then pauses the conversation instead of switching."
  - q: "Does starting a new chat reset my usage limit?"
    a: "No. A new chat helps with the length limit, which belongs to one conversation. Usage limits cover all your conversations and reset at the time shown in Settings, under Usage."
---

If you use Claude at work and Claude Opus 5.6 stops partway, it is usually one of five things: a safety check, a usage limit, a chat that got too long, a request for your permission, or a reply that was cut off. The screen usually tells you which. Each has its own fix. Checked 24 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-keeps-stopping&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## Do this first

1. **Read the message on screen**, and check which model name is on the last reply.
2. **If it shows a reset time**, you hit a usage limit. Wait for it, or see the table.
3. **If a notice says the model changed**, a safety check stepped in. Read the reply first.
4. **If Claude is asking you something**, answer it. The task is waiting for you.
5. **If the reply just ends**, paste this in the same chat:

```text
Your last reply was cut off. Here is my request, and your reply so far:
[paste both]
Pick up from the last line. Don't start again.
```

That last step follows Anthropic's page on [partial replies](https://support.claude.com/en/articles/8114518-claude-s-response-to-my-prompt-is-too-brief), read 24 Dec 2026.

## Which reason is it?

Match what you see to a row. The messages in quotation marks come from Anthropic's page on [error messages](https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages), read 24 Dec 2026.

| What you see | What it means | What to do |
| --- | --- | --- |
| A notice, and another model's name on the reply | Safety check | Use the reply, edit your message, or switch back |
| "5-hour limit reached" or "You've reached your weekly limit" | Usage limit | Wait for the reset, or use credits on a paid plan |
| "Your message will exceed the length limit for this chat" | Chat too long | Attach less, or start a new chat |
| Claude asks you to approve a step | Permission | Allow it or decline it |
| The reply ends mid sentence | Reply cut off | Ask it to pick up from there |

<figure class="mg" data-scene="signs"><img src="/blog/assets/media/claude-opus-5-6-keeps-stopping/signs.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An office monitor shows five signs in turn, and each slides into its own tray on a shelf, which lights up green. A model changed notice goes to safety check. 5-hour limit reached goes to usage limit. Length limit for this chat goes to chat too long. Asks you to approve goes to permission. Ends mid sentence goes to reply cut off. Tapping the scene plays it again."><figcaption>Five signs, five reasons. Based on Anthropic's help pages, read 24 Dec 2026.</figcaption></figure>

## Why did Claude switch to another model?

An automated safety check flagged something, so Claude ran your request again on a less capable model. In the Claude apps this is on by default, says Anthropic's page on [why Claude switched models](https://support.claude.com/en/articles/16049681-why-claude-switched-models-in-your-conversation-with-opus-models), read 24 Dec 2026. Where a flagged Opus 5.6 request can go:

* **Offensive cybersecurity:** Opus 4.8.
* **Higher risk biology:** Opus 5.
* **Research on building frontier AI models:** Opus 5.5.
* **Breaking cryptography, and some related math:** usually Opus 5.5.
* **Harmful images, or attempts to extract Claude's internal reasoning:** no switch. Claude just stops.

Our [Opus 5.6 safeguards page](/blog/claude-opus-5-6-safeguards/) covers most of these topics. The check reads your message, memory, connectors, web results and files. A flag can come from any of these, even text you never typed.

<figure class="mg" data-scene="reads"><img src="/blog/assets/media/claude-opus-5-6-keeps-stopping/reads.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A magnifying glass moves along five items on a desk: your message, memory, connectors, web results and files. The first four get a small green tick. At the files folder a yellow flag pops up, and a line appears that reads a flag can come from any of these. Tapping the scene plays it again."><figcaption>The check covers everything Claude reads. Anthropic's help page on model switches, read 24 Dec 2026.</figcaption></figure>

Anthropic says the checks sometimes flag harmless requests. One [user report on GitHub](https://github.com/anthropics/claude-code/issues/119468), opened 22 Dec 2026, describes a session paused under the cryptography safeguard during what the person calls everyday help.

## What should you do after a switch?

Decide whether the reply is good enough, because the switch lasts. Anthropic says the model picker stays on the less capable model for the rest of the conversation until you change it.

* **Switch back** in the model picker when you want Opus 5.6 again.
* **Edit your message** if it gets flagged again. Anthropic says this often helps, because the original request is still in the chat. Say honestly what the work is and who it is for.
* **Start a new chat** for the next, unrelated task.
* **Report a wrong stop** with "Send feedback". Anthropic says these reports help it narrow the checks.
* **Apply for verified access** if this is your job. The [Cyber Verification Program](https://support.claude.com/en/articles/14604842-cyber-verification-program) takes organizations and, for its Defense Access tier, individuals. It doesn't lift cryptography blocks. The [Life Sciences Verification Program](https://www.anthropic.com/news/life-sciences-verification-program) launched for teams and institutions, not individual plans.

Prefer to choose each time? In Settings, under Capabilities, turn off "Switch models when a message is flagged". Claude then pauses instead of switching.

<figure class="mg" data-scene="picker"><img src="/blog/assets/media/claude-opus-5-6-keeps-stopping/picker.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A chat window has a model picker that reads Opus 5.6. A blue notice slides in and the picker flips to Opus 5. Two more replies arrive, both tagged Opus 5, with a label that reads stays here. A cursor then clicks the picker, it flips to Opus 5.6, and a label reads you switch back. Tapping the scene plays it again."><figcaption>The picker stays here, on the other model, until you switch back. Anthropic's help page, read 24 Dec 2026.</figcaption></figure>

## Is it a usage limit or a chat that got too long?

A usage limit covers all your chats and comes with a reset time, while a length limit is about one conversation. Anthropic's page on [usage and length limits](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), read 24 Dec 2026, gives the details:

* **Usage:** paid plans have weekly limits and, except on verified Ultra accounts, a five hour session limit. Both are in Settings, under Usage. With usage credits on, work continues at extra cost.
* **Length:** on paid plans with code execution on, Claude summarizes earlier messages by itself, so this error is rare. A very large first message can still cause it. Split the file, or start a new chat.

A new chat won't lift a usage limit. If the message mentions "capacity constraints", it isn't you: try again in a few minutes.

## Why does Opus 5.6 keep asking for permission?

It can be more cautious than you need when it carries out a task for you, according to Anthropic's [prompting guide](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), read 24 Dec 2026. Say what it may do in your first message:

```text
Go ahead with every step of this task. Tell me about small side effects at the end.
Ask me first before you send, delete, publish or pay for anything.
```

In Cowork, check the permission setting in the message box too. Anthropic's [Cowork safety page](https://claude.com/docs/cowork/safety), read 24 Dec 2026, describes Auto, which keeps working, and Manual, which asks before new tools or sites. Keep Manual for sensitive files, sending messages and purchases. See also [how to prompt Opus 5.6](/blog/prompting-claude-opus-5-6/).

## When won't these steps help?

They won't help when Claude declines because of what you asked for. If an honest description still gets flagged, use the model it switched to, or apply for verified access. Don't disguise the request.

## If you hand work to several agents

One stopped chat is easy to spot. Five are not. [Munder Difflin](https://harnessmd.com/download?src=claude-opus-5-6-keeps-stopping&cta=end) runs engines such as Claude Code, Codex and Gemini CLI as a team of agents on your own computer, on subscriptions you already pay for. See also our [guides](/blog/topics/guides/) and [Opus 5.6 for knowledge work](/blog/claude-opus-5-6-for-knowledge-work/).

## Sources

* Anthropic, [Why Claude switched models in your conversation with Opus models](https://support.claude.com/en/articles/16049681-why-claude-switched-models-in-your-conversation-with-opus-models), read 24 Dec 2026
* Anthropic, [Troubleshoot Claude error messages](https://support.claude.com/en/articles/12466728-troubleshoot-claude-error-messages), read 24 Dec 2026
* Anthropic, [How do usage and length limits work?](https://support.claude.com/en/articles/11647753-how-do-usage-and-length-limits-work), read 24 Dec 2026
* Anthropic, [Claude's response to my prompt is too brief](https://support.claude.com/en/articles/8114518-claude-s-response-to-my-prompt-is-too-brief), read 24 Dec 2026
* Anthropic, [Prompting Claude Opus 5.6](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/prompting-claude-opus-5-6), read 24 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/claude-opus-5-6-keeps-stopping/motion.css"><script defer src="/blog/assets/media/claude-opus-5-6-keeps-stopping/motion.js"></script>
