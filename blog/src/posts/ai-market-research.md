---
title: "AI Market Research: A Sourced Competitor Brief, Checked by Agents"
seoTitle: "AI Market Research: A Sourced Competitor Brief"
description: "AI market research for founders: one agent writes a competitor brief with a link for every claim, and a second agent checks each link before you use it."
date: 2026-12-11
category: use-cases
categoryLabel: Use Cases
type: Non-technical
primaryKeyword: "ai market research"
secondaryKeywords: ["ai for market research", "ai competitor analysis", "ai market research tools", "market research with ai agents"]
tags: ["Use Cases", "founders"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "Can AI do market research?"
    a: "It can do desk research: read public pages such as pricing pages and reviews, and write a brief with a link for every claim. It cannot interview your customers. A second agent checks every link, and a person reviews the brief before it is used."
  - q: "How do you stop AI from making up sources?"
    a: "Ask for a link behind every claim, then have a second agent open each link and mark what it does not back. Anthropic's docs suggest having the model cite sources for each claim and retract any claim it cannot back with a quote."
  - q: "Can AI do competitor analysis?"
    a: "Yes, for public facts: who each competitor sells to, what they charge and what reviewers complain about. In this guide the output is a table with a source column, plus a list of open questions the agent could not answer."
  - q: "How often should I rerun AI market research?"
    a: "When prices or competitors are likely to change. A Weekly schedule in Automations can ask the researcher to recheck the table, and each run lands in Inbox."
  - q: "Is AI market research accurate enough for investors?"
    a: "Not on its own. Treat the brief as a first draft: check each link, confirm the numbers yourself and mark what is still open before it goes to an investor."
---

AI market research is asking an agent one market question and getting back a short written brief in which every claim links to the page that backs it. This page shows a founder's sample brief, the setup for a researcher and a reviewer agent, and the finished files. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ai-market-research&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup on Mac, Windows and Linux.

## What can AI market research do for a founder?

It can do the desk research: read competitors' pricing pages and public reviews, then write it up with a source for every line. A screenshot in the [Munder Difflin README](https://github.com/HarnessMD/munder-difflin) shows the same kind of job; its caption reads: "Here the Researcher checks a vendor's pricing page." (read 11 Dec 2026).

It cannot talk to your customers, and it can be wrong: Anthropic's own docs say "Even the most advanced language models, such as Claude, can sometimes generate text that is factually incorrect or inconsistent with the given context." ([Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), read 11 Dec 2026). So a second agent checks every link. Our view: use AI competitor analysis for the first draft and keep the judgment yourself.

## What do you need?

You need Munder Difflin with one AI engine signed in, a new empty folder called `market-research` for both agents (the install guide's advice for a first job), and a one paragraph brief. The sample is for Fetchbook, an invented booking app for mobile dog groomers. Every company, price and link in this page's samples is made up; the links use `.example` addresses that do not exist.

**Sample input: `brief.md`**

```
I'm Robin, founder of Fetchbook, a booking app for mobile dog groomers
in the US. Before we set prices I need to know: who else sells
scheduling to groomers, what they charge per month, who buys each one,
and what groomers complain about in public reviews. Link every claim.
List what you could not find.
```

## How do you set up the agents?

You add a researcher and a reviewer, then send one brief from Home. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Save `brief.md` in the `market-research` folder.
2. Open **Agents**, press **Add an agent** and fill in: **Name** `Researcher`; **Role: what this agent owns** `Market research with a source for every claim`; **Goal: what done looks like, in one line** `research-brief.md and sources.md answer brief.md`; **Folder** `market-research`. Pick a **Provider** and **Model**, then press **Add agent**.
3. Press **Add an agent** again: **Name** `Reviewer`; **Role: what this agent owns** `Checks every link in the Researcher's files`; **Goal: what done looks like, in one line** `check-notes.md marks every source backed or not`; **Folder** `market-research`. A second engine is a good pick here, then press **Add agent**.
4. On **Home**, leave **To** on your orchestrator and send this brief.

```
Researcher: answer brief.md in market-research. Write
research-brief.md: the answer in three lines, a competitor table
(tool, who buys, price, top complaint, source), open questions.
Write sources.md: every link and the claim it backs. Use only pages
you opened; no link, no claim.
Reviewer: when the Researcher is done, open every link in sources.md
and write check-notes.md: backed, not backed or broken, with the
words on the page. Change nothing else.
```

The site puts it this way: "Describe the job in plain words. Your orchestrator plans it and hands each step to the right agent." ([harnessmd.com](https://harnessmd.com/), read 11 Dec 2026). [Munder Difflin Orchestrator: Route Work to the Right Agent](/blog/munder-difflin-orchestrator/) explains the hand off, and [How to Brief Your Orchestrator (So the Floor Actually Ships)](/blog/how-to-talk-to-your-orchestrator/) shows how to write briefs like this one. If an agent has a question, it waits in **Inbox** under **Ask me**.

## What does the finished output look like?

Three Markdown files in `market-research`, written to match the input above. Your own output will differ, and a person reviews it before it reaches an investor or your team.

**Sample output: `research-brief.md`**

```
# Scheduling apps for dog groomers (US)
Answer: three tools sell scheduling to groomers, at $29 to $79 a
month. Solo mobile groomers buy the cheapest. Reviews complain most
about late reminder texts and no route planning for vans.

| Tool      | Who buys             | Price        | Top complaint     | Source |
|-----------|----------------------|--------------|-------------------|--------|
| GroomGrid | salons, 2 to 10 staff| $49/month    | late reminder SMS | 1, 4   |
| TailTime  | solo mobile groomers | $29/month    | no van routing    | 2, 5   |
| SudsDesk  | salon chains         | $79/site/mo  | slow setup        | 3, 6   |

Open questions
- SudsDesk shows no price above five sites. Ask their sales team.
- Few reviews per tool (under 40). Too few to rank complaints.
```

**Sample output: `sources.md`**

```
1 groomgrid.example/pricing    GroomGrid price, who it is for
2 tailtime.example/plans       TailTime price, who it is for
3 sudsdesk.example/pricing     SudsDesk price, who it is for
4 reviews.example/groomgrid    GroomGrid complaint
5 reviews.example/tailtime     TailTime complaint
6 reviews.example/sudsdesk     SudsDesk complaint
```

**Sample output: `check-notes.md`**

```
1 backed: "$49 per month, for salons with 2 to 10 groomers"
2 backed: "$29 a month, built for solo mobile groomers"
3 backed for 1 to 5 sites; matches the open question
4 backed: three reviews mention reminders "arriving late"
5 NOT BACKED: reviews are about invoices, not routing
6 backed: two reviews say setup "took weeks"
Fix before use: TailTime complaint (source 5).
```

## What must a person check before it goes out?

Read `check-notes.md` first and fix every line marked NOT BACKED. Then go down this list.

* Open each source yourself for any price you will repeat to an investor.
* Check the date on each pricing page; prices change.
* Make sure "who buys" comes from each competitor's own page.
* Keep the open questions in the brief, so nobody reads a gap as a fact.

Anthropic's guide gives the same advice for models in general: "Make Claude’s response auditable by having it cite quotes and sources for each of its claims." It adds: "If it can’t find a quote, it must retract the claim." ([Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), read 11 Dec 2026).

## How do you run it again?

Let a schedule ask the Researcher to recheck the table. Open **Automations**, press **New automation**, then **Schedule**. Set **Label** `Competitor recheck`, **When** **Weekly** (pick the days and the time), **Sends to** `Researcher`, and **Message** `Recheck every price and complaint in research-brief.md against its source. Write changes to changes.md with links.` Turn the switch on and press **Save**. Each run lands in **Inbox**. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers the options.

The founders kit, [AI for Startups: Turn Your Deal Sheet Into a Monday Memo](/blog/ai-for-startups/), has more tasks like this one.

## Where do you start?

Install the app, add the Researcher and the Reviewer, and try it first on a market you already know, so you can spot a wrong claim fast. [Download Munder Difflin](https://harnessmd.com/download?src=ai-market-research&cta=end).

## Sources

* [harnessmd.com](https://harnessmd.com/), Munder Difflin home page, read 11 Dec 2026.
* [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), GitHub, read 11 Dec 2026.
* [Reduce hallucinations](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/reduce-hallucinations), Claude Platform Docs, read 11 Dec 2026.
