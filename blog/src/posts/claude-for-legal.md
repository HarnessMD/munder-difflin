---
title: "Claude for Legal: How to Set It Up, What to Ask and What a Lawyer Must Check"
seoTitle: "Claude for Legal: Setup, Plans, Prompts and Checks"
description: "Claude for Legal, for small firms and in house teams: which plugin to add, which plan suits client files, three requests to copy, and what a lawyer must check."
date: 2026-12-28
category: guides
categoryLabel: Guides
type: Non-technical
primaryKeyword: "claude for legal"
secondaryKeywords: ["claude legal plugin", "claude for lawyers", "claude ai for legal documents", "claude cowork legal plugin"]
tags: ["Guides", "Claude", "Skills"]
faq:
  - q: "Is Claude for Legal free?"
    a: "The practice area plugins are open source, and Anthropic's help page, read 27 Dec 2026, says plugins are available on all plans. Cowork needs a paid Claude plan, and many connectors need your own account with that vendor."
  - q: "Does the Claude legal plugin work in Microsoft Word?"
    a: "Yes. Anthropic's repository, read 27 Dec 2026, says its contract skills are written to work in the Claude for Word side panel, with tracked changes you accept or reject. The add in needs a paid Claude plan."
  - q: "Can lawyers outside the US use it?"
    a: "Yes, with changes. The setup interview asks for your jurisdiction, but parts follow US law, such as the leave tracker's FMLA deadlines, and CourtListener covers US courts. Anthropic's earlier Legal plugin says you must adapt its US playbook to your jurisdiction before relying on it."
  - q: "Does putting a document into Claude waive privilege?"
    a: "It is unsettled. Anthropic's guide, on the law as of June 2026, describes one US ruling against a defendant who used a consumer AI account without their lawyers, and later US rulings that protected AI assisted litigation work. It says none are appellate decisions, and tells you to ask your own counsel."
  - q: "Can Claude check the citations in a brief?"
    a: "It can help. Anthropic's Cite check artifact compares a document with its sources and flags quotes that don't match, wrong page numbers and sources that don't support the claim. You still open each authority yourself."
---

For lawyers and legal operations people at small firms and in house teams: Claude for Legal is Anthropic's set of plugins, connectors and ready made tools for legal work. Add one plugin, let it interview you, then ask for a first draft. Keep client files on a business plan, and open every citation yourself. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=claude-for-legal&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

This is general information, not legal advice.

## What is Claude for Legal?

It is a set of add ons for the Claude app. From Anthropic's pages, read 27 Dec 2026:

| Piece | What it does | Good to know |
| --- | --- | --- |
| [Plugins](https://github.com/anthropics/claude-for-legal) | 12 packs, such as Commercial Legal for contracts and Litigation Legal for disputes | Each starts with an interview about how you work |
| Connectors | Let Claude read systems such as iManage, Ironclad or CourtListener; some can write too | Many need your own account there |
| [Artifacts](https://claude.com/resources/articles/introducing-artifacts-for-legal-work) | Ready made tools, such as Cite check and Tabular review | Each opens with an example |
| Word add in | Redlines as tracked changes | See [Claude for Excel, Word and PowerPoint](/blog/claude-for-excel/) |

An [earlier plugin](https://github.com/anthropics/knowledge-work-plugins/tree/main/legal), simply called Legal, is listed too. Its default playbook examples reflect US positions, so adapt them elsewhere.

## Which plan should you use for client files?

A business one: Team or Enterprise. Anthropic's [guide on privilege and confidentiality](https://support.claude.com/en/articles/15707726-using-claude-for-legal-work-privilege-confidentiality-and-how-to-think-about-configuration), on the law as of June 2026, calls commercial terms "the baseline expectation for legal technology". On both plans it doesn't train on your content by default. That doesn't settle privilege or confidentiality: the guide leaves that to your own counsel.

* **Team** is for 2 to 150 people. A standard seat is $25 a month, or $20 a month billed annually, before tax, on the [pricing page](https://claude.com/pricing) read 27 Dec 2026. If you practise alone, ask Anthropic which business plan fits.
* **Personal plans** (Free, Pro, Max, Ultra) can add plugins too, but Cowork needs a paid plan. Anthropic [may train on your chats](https://www.anthropic.com/legal/consumer-terms) on these plans unless you opt out; feedback and chats flagged for safety review can be used even then. In the [UK](https://www.anthropic.com/legal/archive/b89e4193-277c-439a-9b0f-a19bdba17459), the [EEA and Switzerland](https://www.anthropic.com/legal/archive/0f45e110-a632-4f9f-aaff-e140065a80d7), the consumer terms rule out "any commercial or business purposes".
* **Cowork**, the part of Claude that works across many files, [can run on Anthropic's servers](https://support.claude.com/en/articles/13455879). On Team that is on by default, and an owner can turn it off. On Enterprise it is off by default.

For what is kept, and for how long, see [does Claude train on your data](/blog/does-claude-train-on-your-data/).

## How do you set up Claude for legal work?

Add one plugin, connect one source, then sit through the interview. From Anthropic's [plugin help page](https://support.claude.com/en/articles/13837440-use-plugins-in-claude) and repository, read 27 Dec 2026:

1. **Open Cowork.** In Claude, choose the Cowork tab if you see one. Then open **Customize**, **Plugins**, **Discover**.
2. **Add one plugin.** If it isn't listed, choose **Add**, **Add marketplace**, **Browse Anthropic sources**, then add the Legal marketplace. Contracts: Commercial Legal. Disputes: Litigation Legal. Staff matters: Employment Legal. Data protection: Privacy Legal. On Enterprise, an admin may limit the list.
3. **Connect a source.** [Installing doesn't sign you in](https://claude.com/docs/cowork/guide/plugins) to any connector. For US case law, add CourtListener. With no research connector, citations are flagged `[verify]`, says the repository.
4. **Set approvals to Manual,** in the message box. Claude then asks before it acts, except with connector tools you set to "Always allow".
5. **Run the interview.** For Commercial Legal, type `/commercial-legal:cold-start-interview`. Allow 10 to 20 minutes, and have 5 to 10 recent signed agreements ready that you may share. If you act for several clients, choose a firm setting, not in house, so each matter can have its own workspace.

The answers become your playbook, saved in a profile that the plugin's other skills read. The repository calls skipping it the most common reason for generic output.

<figure class="mg" data-scene="interview"><img src="/blog/assets/media/claude-for-legal/interview.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a bright meeting room a small agent interviews a lawyer across a table, under the label 10 to 20 minutes. Each answer turns into a page and slots into a large mint binder. The lawyer slides over a stack labelled signed agreements, and the binder grows thick and snaps shut. Its spine reads your playbook. A new contract walks up and the agent opens the binder beside it. Tapping the scene plays it again."><figcaption>The interview writes your playbook.</figcaption></figure>

## What can you ask it to do?

Ask for a first pass that points back to the page. We wrote these three.

**1. Review a contract.**

```text
/commercial-legal:review
We are the [customer]. Review the attached agreement against our playbook.
For each clause that differs, give the clause number, the exact words, our position, how serious it is, and wording we could propose.
List anything you could not find. Do not send anything.
```

**Your check:** read each quoted clause in the original. State your side, because Commercial Legal assumes you are the customer in most reviews.

**2. Build a chronology.**

```text
Build a chronology from the attached files. One row per event: date, what happened, who was involved, document and page.
Mark each date you inferred. List gaps and contradictions.
```

**Your check:** open the page behind each date you rely on.

**3. List the citations in a draft.**

```text
List every case, statute and quotation in the attached draft. For each, give the point we cite it for, the exact quote and where I can open the original.
Write "not opened" beside anything you did not open in a connected source. Do not add new authorities.
```

**Your check:** open each one. If the draft cites four, look up four. A neat reference can still lead to no such case.

<figure class="mg" data-scene="shelf"><img src="/blog/assets/media/claude-for-legal/shelf.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. In a bright law library an agent places four books on a shelf, under the label the draft cites four. A lawyer pulls out each book, with the label open each one. Three are full of text and get a mint tick. The fourth is an empty cover with a moth in it, and the label reads no such case. The lawyer hands it back and three books stay. Tapping the scene plays it again."><figcaption>You find the empty one by opening it.</figcaption></figure>

## What must a lawyer still check?

All of it. Anthropic's repository says every output is a draft for attorney review. Your own regulator's rules come first. Two examples, one court ruling and one piece of guidance, read 27 Dec 2026:

* **Citations, England and Wales.** On 6 June 2025 the [High Court](https://caselaw.nationalarchives.gov.uk/ewhc/admin/2025/1383) said those who use AI for legal research have a professional duty to check it against authoritative sources before using it in their work.
* **Client confidences and filing, California.** The [State Bar's guidance](https://www.calbar.ca.gov/sites/default/files/portals/0/documents/ethics/Generative-AI-Practical-Guidance.pdf), approved 14 May 2026, says that, as a general matter, a lawyer must not put confidential client information into an AI tool that may present material risks to confidentiality or security without informed client consent. It adds that lawyers must not let AI file documents or communicate with the court on its own.

So keep the last step human: Claude leaves a draft, a lawyer reads it, then you file or send.

<figure class="mg" data-scene="key"><img src="/blog/assets/media/claude-for-legal/key.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A tall mint letterbox labelled file or send is closed with a padlock. An agent tries the flap, then leaves its page on a tray labelled draft. A lawyer picks it up, with the label a lawyer reads it, crosses out a line and writes a new one, then unlocks the flap with a key and drops the page in. The padlock closes again. Tapping the scene plays it again."><figcaption>Claude drafts. The lawyer holds the key.</figcaption></figure>

## When should you not use it?

When no lawyer will read the result, or your client has said no to AI.

## For work beyond one matter

[Munder Difflin](https://harnessmd.com/download?src=claude-for-legal&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. See also [what Claude Cowork is](/blog/what-is-claude-cowork/) and our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Anthropic: [Claude for Legal repository](https://github.com/anthropics/claude-for-legal), [launch post](https://claude.com/resources/articles/claude-for-the-legal-industry), [Use plugins in Claude](https://support.claude.com/en/articles/13837440-use-plugins-in-claude)
* State Bar of California: [Practical Guidance on generative AI](https://www.calbar.ca.gov/sites/default/files/portals/0/documents/ethics/Generative-AI-Practical-Guidance.pdf)
* High Court, England and Wales: [judgment of 6 June 2025](https://caselaw.nationalarchives.gov.uk/ewhc/admin/2025/1383), \[2025\] EWHC 1383 (Admin)

<link rel="stylesheet" href="/blog/assets/media/claude-for-legal/motion.css"><script defer src="/blog/assets/media/claude-for-legal/motion.js"></script>
