---
title: "Codex Max Plan? What ChatGPT Pro Gives You in Codex (Dec 2026)"
description: "There is no Codex Max plan. ChatGPT Pro costs $100, $200 or $500 a month (Dec 2026) with no five hour limit: how the weekly limit works and how to stretch it."
date: 2026-09-14
updated: 2026-12-29
category: guides
categoryLabel: Guides
type: Technical
pinned: true
pinOrder: 5
primaryKeyword: "codex max plan"
secondaryKeywords: ["how to make the most of codex", "codex max plan usage", "chatgpt pro codex usage limits", "does codex have weekly limits", "how to check codex limit usage", "how to reduce codex token usage"]
tags: ["Guides", "Codex", "Cost", "Model Routing"]
faq:
  - q: "Which ChatGPT Pro plans include Codex?"
    a: "On OpenAI's Codex pricing page on 28 Dec 2026, ChatGPT Pro comes in plans at $100, $200 or $500 a month, and all of them include Codex. OpenAI's Pro article, read 28 Dec 2026, lists Ultrafast mode on Pro $200 for GPT-6.2 Sol only and on Pro $500 for more models. The pricing page lists usage estimates for Plus and Standard Business only, and says Pro plans currently have no five hour limit."
  - q: "Is there a five hour limit on ChatGPT Pro for Codex?"
    a: "No. OpenAI's Codex pricing page on 28 Dec 2026 says Pro plans currently have no five hour limit, while its estimates for Plus are per five hour period. A weekly limit applies instead, so check the usage dashboard for your reset time."
  - q: "Does Codex code review count against my usage limit?"
    a: "It depends on where the review runs. OpenAI's pricing page says reviews Codex runs through GitHub, such as tagging @codex on a pull request, count as Code Review usage, while reviews run locally or outside GitHub count toward your general limits. For local reviews, set review_model in config.toml to a smaller model."
  - q: "What happens when I hit my Codex usage limit in the middle of a task?"
    a: "Codex can continue that turn, subject to fair use limits, but OpenAI doesn't guarantee that the task gets finished (help center, read 28 Dec 2026). After that, Codex on Plus and Pro can use credits you already have without asking. If you have none, use a saved reset if you have one, buy credits without upgrading, use an API key at API rates, or wait for the reset shown on the usage page."
  - q: "Does switching to a smaller model give me my Codex limit back?"
    a: "No. OpenAI's help article on managing usage with GPT-6 Astra says switching models does not restore allowance in a shared usage pool. A smaller model only makes what is left go further, so switch while you are approaching the limit, not after you hit it."
---

OpenAI has no plan called Codex Max. The plan people mean is ChatGPT Pro, which comes at $100, $200 or $500 a month (OpenAI pricing, checked 28 Dec 2026). To make the most of it, run the smallest model and effort that works, keep one chat per task, and check `/status` before big jobs.

Three things muddy the name: Anthropic's Claude Max plan, OpenAI's older GPT-5.1-Codex-Max model, and Codex's **Max** reasoning effort, one of the settings between Light and Ultra ([OpenAI, Models](https://learn.chatgpt.com/docs/models)). None is a Codex plan. Still choosing between tools? Our [Codex CLI vs Claude Code comparison](/blog/codex-cli-vs-claude-code/) covers that. The habits in [managing several Claude Code sessions](/blog/manage-multiple-claude-code-sessions/), like one scope per session, carry straight over to Codex.

You can apply every tip below by hand, or use [Munder Difflin](https://harnessmd.com/download), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Our [mixed engine office guide](/blog/run-a-mixed-engine-office/) shows a layout, and the [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## Is there a Codex max plan?

No, but ChatGPT Pro is the closest thing. OpenAI's [Codex pricing page](https://learn.chatgpt.com/docs/pricing), checked on 28 Dec 2026, lists Pro as "Plans at $100, $200, or $500 USD per month". OpenAI's [Pro article](https://help.openai.com/en/articles/9793128), read 28 Dec 2026, lists Ultrafast mode on Pro $200 for GPT-6.2 Sol only and on Pro $500 for more models.

| Plan (28 Dec 2026) | Price a month | Five hour limit | Notes |
| --- | --- | --- | --- |
| Plus | $20 | Yes | The page's usage estimates are for Plus |
| Pro $100 | $100 | No | Everything in Plus |
| Pro $200 | $200 | No | Everything in Plus; Ultrafast for GPT-6.2 Sol only (Pro article, 28 Dec 2026) |
| Pro $500 | $500 | No | Ultrafast on more models (28 Dec 2026) |

The page links to a comparison of Pro plans but gives no Pro message estimates, so your own usage dashboard is the best guide to your pace.

## Does Codex have weekly limits?

Yes; on Pro right now the weekly limit is the one that matters. OpenAI's [pricing page](https://learn.chatgpt.com/docs/pricing) says local messages and cloud chats share one allowance. The same pool covers the Codex CLI, the IDE extension, the ChatGPT desktop app and ChatGPT Work. OpenAI's [help article](https://help.openai.com/en/articles/20001625-understanding-chatgpt-and-codex-usage-limits), read 28 Dec 2026, says Plus, Pro and Business share one allowance across ChatGPT and Codex from December, each with a weekly limit. So voice, images and higher reasoning in ChatGPT use it up too; text chats on Instant don't. Pro has this already, Plus is [still getting it](https://help.openai.com/en/articles/20001354).

The pricing page says "Pro plans currently have no five-hour limit," while its estimates for Plus are per five hour period. On Pro, nothing refills after five hours, so a long unattended run keeps drawing down the whole week. Budget by the week, not by the sitting.

## Do cloud tasks use more than local ones?

They can. OpenAI's pricing page says "Cloud tasks may use more of your allowance than local messages." Local work in the CLI or IDE runs whichever model you pick, including the cheaper GPT-6 Luna. Code review follows the same split: reviews Codex runs through GitHub count as Code Review usage, while a local `/review` counts toward your general limits.

{% img "note-1" %}

So send work to the cloud because you want it off your laptop and running in parallel, not to save usage. On the web or in the desktop app, start a chat and choose [**Work in > Cloud**](https://learn.chatgpt.com/docs/cloud). The CLI no longer has the `codex cloud` commands: OpenAI [removed them](https://github.com/openai/codex/commit/21e643d32e5da0639724a24a0a8c9f5fedc67b7a) in December 2026, so change any script that calls `codex cloud exec`.

## How do I check my Codex usage?

Type `/status` in an active Codex CLI session, or open the usage dashboard at `chatgpt.com/codex/settings/usage`. OpenAI's pricing page points to both and suggests checking the dashboard every week or two to learn your pace. In the CLI, `/statusline` can pin rate limits to the footer so you see them without asking.

If you run out mid task, Codex [can continue that turn](https://help.openai.com/en/articles/11369540), but OpenAI doesn't guarantee that the task gets finished. After that, on Plus and Pro, Codex can use credits you already have without asking, or you can buy some rather than upgrade. Better still, switch to a smaller model while you are approaching the limit.

## Which model makes Codex usage last longest?

GPT-6 Luna, by a wide margin. OpenAI's estimates for Plus, checked 28 Dec 2026, are 18 to 150 local messages per five hours on GPT-6.3 Astra, 17 to 180 on GPT-6.2 Sol, 15 to 160 on GPT-6.1 Sol and 350 to 3,000 on GPT-6 Luna. OpenAI publishes no Pro estimates, but the ratio between models is the useful part: Luna goes roughly twenty times as far as Sol. The models page says to "Start with the default effort and increase it when the task needs deeper planning or analysis," and that Ultra, the top effort, uses subagents.

A workable split, close to OpenAI's advice on 28 Dec 2026: Luna for focused, repeatable edits, GPT-6.2 Sol for everyday coding, and GPT-6.3 Astra, if your picker shows it, for the bug that has beaten you twice. Switch with `/model` inside a chat, or pass `codex exec -m gpt-6-luna` for scripted runs. Fast mode is the quiet drain: on GPT-6.1 Sol it uses included usage at 2.5x the Standard rate, and Ultrafast at 8x. On GPT-6.2 Sol it is 2x and 6x (OpenAI pricing, 28 Dec 2026). If an old `config.toml` still pins `gpt-5.5`, change it to `gpt-6.2-sol`: GPT-5.5 left Codex for ChatGPT sign ins on 14 Oct 2026.

{% img "note-2" %}

## How do I reduce Codex token usage?

Cut what every turn has to carry. Your prompt, files, chat history and tool results all spend tokens, so these habits pay off on every message:

* **Keep `AGENTS.md` short.** Codex reads it before any work. Move folder specific rules into nested `AGENTS.md` files, as OpenAI's pricing page suggests.
* **Turn off MCP servers you are not using.** OpenAI says each one adds context to your messages.
* **Use one chat per task.** Start the next task with `/new` instead of stacking it onto a long chat, and use `/compact` when a single task runs long. OpenAI's best practices guide warns that one chat for a whole project bloats context.
* **Stop retry loops early.** If a run misses, interrupt it, fix the prompt or add the missing file, then rerun. OpenAI's Astra usage guide notes that raising effort cannot supply information or access the model never had.
* **Point reviews at a cheaper model.** Set `review_model` in `config.toml` so `/review` does not inherit an expensive session model.

## Can I run several Codex agents at once?

Yes, and that is where a Pro allowance goes fastest. Worktrees, cloud chats and subagents all run in parallel from the same pool, and OpenAI's docs say subagent runs use more tokens than a single agent. Go parallel only when tasks touch separate files and a cheaper model suffices. The [multi-agent cost playbook](/blog/the-multi-agent-cost-playbook/) covers model tiering across a fleet.
