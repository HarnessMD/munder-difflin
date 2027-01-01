---
title: "Agency Agents: what it is and which 6 roles to pick when you work alone"
seoTitle: "Agency Agents: 6 Roles for a One Person Business"
description: "Agency Agents is a free GitHub repo of 284 AI role files. The six a one person business should pick, and how to check each file before you use it."
date: 2026-12-24
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "agency agents"
secondaryKeywords: ["agency agents github", "agency agents claude code", "ai agent roles", "claude code subagents"]
tags: ["Guides", "AI Agents", "solopreneurs"]
faq:
  - q: "Is Agency Agents free?"
    a: "Yes. The repo is MIT licensed, read 24 Dec 2026, so you can use and change the files in a business. You still need an AI tool to run them, such as Claude Code."
  - q: "How many agents are in Agency Agents?"
    a: "We counted 284 role files on 24 Dec 2026, the same number the README gives. The repo changes often, so count again if the number matters to you."
  - q: "Does Agency Agents work only with Claude Code?"
    a: "No. The README, read 24 Dec 2026, says Claude Code needs no conversion and lists scripts for other tools, including Codex, Gemini CLI, GitHub Copilot and Cursor."
  - q: "Should I install all the agents?"
    a: "No. Pick the few that match your week. The README also warns that OpenCode registers only about 119 agents and silently drops the rest."
  - q: "Does the Agency Agents app run the agents?"
    a: "No. Its own page, read 24 Dec 2026, says it is not an agent runtime. It installs the role files into other tools, which do the work."
---

Agency Agents is a free GitHub collection of 284 role files that tell an AI tool such as Claude Code how to act as one specialist. If you run a business alone, pick six at most: content, outreach, proposals, pricing, support and books. Read each file first, and limit its tools. Checked 24 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=agency-agents&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

## What is Agency Agents?

It is a folder of plain text job descriptions for AI agents. Most of the ones we read give a role a name, rules, a way of working, templates and targets. [GitHub](https://github.com/msitarzewski/agency-agents), read 24 Dec 2026, shows about 177,800 stars, an update that day and an MIT licence. The README says credit isn't required, but the licence requires its notice in copies, so keep it.

**How we counted.** We took the file list at commit `20fd2f1` on 24 Dec 2026 and counted the `.md` files in the 18 folders the repo calls divisions, checking that each opens with a name. That gives 284 roles, the same as the README. We left out playbooks, examples and scripts. The biggest folders are engineering 67, specialized 59 and marketing 37, so most of the wall is not for you. Pick 6.

<figure class="mg" data-scene="shelf"><img src="/blog/assets/media/agency-agents/shelf.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A wall of 284 small filing drawers fills in, and a sign reads 284 roles. Three large blocks are labelled engineering 67, specialized 59 and marketing 37. Then the wall dims to grey, six drawers stay lit in green and slide open, and a label reads pick 6. Tapping the scene plays it again."><figcaption>284 roles in the repo, and six for a business of one. Our count of the file list, 24 Dec 2026.</figcaption></figure>

## Which agents should you pick?

Pick the six that match work you already do every week, and start with one. We read each file in full on 24 Dec 2026:

| Role | What its file tells it to do | Watch for |
| --- | --- | --- |
| [Content Creator](https://github.com/msitarzewski/agency-agents/blob/main/marketing/marketing-content-creator.md) | Plan a calendar, write posts and scripts, reuse one piece across channels | Its targets, such as 25% engagement, have no source |
| [Outbound Strategist](https://github.com/msitarzewski/agency-agents/blob/main/sales/sales-outbound-strategist.md) | Define who you sell to, write only when there is a current reason, respect opt outs at once | It plans 8 to 12 touches over 3 to 4 weeks |
| [Proposal Strategist](https://github.com/msitarzewski/agency-agents/blob/main/sales/sales-proposal-strategist.md) | Find 3 to 5 themes tied to the buyer's need, back every claim, put price after value | Written for formal bids; ask for two pages |
| [Pricing Analyst](https://github.com/msitarzewski/agency-agents/blob/main/specialized/specialized-pricing-analyst.md) | Work from costs, market and customer value, then show the effect of prices 20% either side | It needs your real costs |
| [Support Responder](https://github.com/msitarzewski/agency-agents/blob/main/support/support-support-responder.md) | Sort the request, solve it, follow up, turn repeat questions into help articles | Assumes chat staffed 24/7; never mentions refunds |
| [Bookkeeper & Controller](https://github.com/msitarzewski/agency-agents/blob/main/finance/finance-bookkeeper-controller.md) | Run a monthly close checklist, reconcile every account, document each manual entry | US accounting rules (GAAP), and a second person to approve |

That last rule can't work when you are [the only person in the company](/blog/one-person-company/). Let the bookkeeper prepare, and have your accountant approve. Our [AI bookkeeper guide](/blog/ai-bookkeeper/) covers that job. Before the Outbound Strategist writes to anybody, work out your [ideal customer profile](/blog/ideal-customer-profile-with-ai/) from your own records.

<figure class="mg" data-scene="six"><img src="/blog/assets/media/agency-agents/six.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A business owner stands at a board with six empty hooks. Name cards fly in one by one and hang up: Content Creator, Outbound Strategist, Proposal Strategist, Pricing Analyst, Support Responder, and Bookkeeper and Controller, each with a small prop. The owner then takes one card to the desk under the label start with one. Tapping the scene plays it again."><figcaption>Six role files for six weekly jobs. Start with one. Names from the Agency Agents repo, read 24 Dec 2026.</figcaption></figure>

## How do you check an agent file before you use it?

Open the agent file on GitHub and read it for four things. These six run from about 390 to 2,490 words, so it is a short job:

* **Tools.** Look for a `tools:` line near the top. By our count, only 17 of the 284 files have one, and four of these six don't. Anthropic's [subagent docs](https://code.claude.com/docs/en/sub-agents), read 24 Dec 2026, say an agent without that line inherits every tool available to subagents. For a role that only drafts, add a tools line:

```yaml
tools: Read, Write, Edit
```

* **Commands.** Look for code blocks marked `bash` or `sh`. We found them in 39 of the 284 files. Support Responder has one, and it holds only comments.
* **Links.** Search for `http`. We found web addresses in 42 files, and in none of these six. Open any link before an agent does.
* **Claims.** Cross out numbers with no source. Outbound Strategist says outreach based on buying signals converts 4 to 8 times as well as cold outreach, and names no study. Don't let that reach a customer.

Then add what no public file knows: your prices, your refund rule, your tone, and what needs your yes before it goes out. Our [skill safety checklist](/blog/check-agent-skill-before-install/) goes deeper.

<figure class="mg" data-scene="inspect"><img src="/blog/assets/media/agency-agents/inspect.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent file rides a small belt under four lamps labelled tools, commands, links and claims. At tools it stops, and a yellow note reading add a tools line lands on it. It moves on, the other lamps turn green, and the file drops into a tray on the owner's desk with a tick. Tapping the scene plays it again."><figcaption>Four checks for every agent file. In Claude Code, no tools line means every tool available to subagents (Anthropic's docs, read 24 Dec 2026).</figcaption></figure>

## When should you skip Agency Agents?

Skip it when one clear prompt does the job, or when a wrong answer costs money and nobody will check it. A role file adds instructions. It doesn't know your customers, your records or your local law. Tax, contracts and refunds stay with you or a professional.

## How do you run the agents?

There are four ways:

1. **Claude Code.** Copy the file into `~/.claude/agents/`. The README says no conversion is needed. New to this? See [what Claude Code agents are](/blog/what-are-claude-code-agents/).
2. **[Munder Difflin](https://harnessmd.com/download?src=agency-agents&cta=end).** It runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. Use the files as reading when you write your own roles.
3. **The Agency Agents app.** [Its page](https://agencyagents.app/), read 24 Dec 2026, says it is free of accounts and telemetry, works on macOS 13 or newer, Windows and Linux, and lets you read a role before installing it into any of eight tools. It doesn't run the agents.
4. **Any chat.** The README offers the files as reference too, so paste in the parts you want.

More pages like this are in our [guides](/blog/topics/guides/).

## Sources

* GitHub, [msitarzewski/agency-agents](https://github.com/msitarzewski/agency-agents), README, licence, file list and the six role files, read 24 Dec 2026
* Agency Agents, [app page](https://agencyagents.app/), read 24 Dec 2026
* Anthropic, [Create custom subagents](https://code.claude.com/docs/en/sub-agents), read 24 Dec 2026

<link rel="stylesheet" href="/blog/assets/media/agency-agents/motion.css"><script defer src="/blog/assets/media/agency-agents/motion.js"></script>
