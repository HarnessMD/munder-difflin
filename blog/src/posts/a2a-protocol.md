---
title: "A2A Protocol: Draft and Check an Agent Card With Two AI Agents"
description: "What the A2A protocol is in its 1.0 spec, how it relates to MCP, and how two AI agents draft and check an Agent Card for an agent you already run."
date: 2026-12-11
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "a2a protocol"
secondaryKeywords: ["agent2agent protocol", "a2a vs mcp", "a2a agent card", "google a2a protocol"]
tags: ["Guides", "tech"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is the A2A protocol?"
    a: "Agent2Agent (A2A) is an open protocol for AI agents to talk to each other. Its spec calls it \"an open standard designed to facilitate communication and interoperability between independent, potentially opaque AI agent systems\"."
  - q: "Is A2A a Google protocol?"
    a: "Google created it. The Linux Foundation announced the A2A project on 23 June 2025, and the repo README says it is \"an open source project under the Linux Foundation, contributed by Google\"."
  - q: "What is the latest A2A version?"
    a: "The spec site reads \"Latest Released Version 1.0.0\". The GitHub repo's latest release is v1.0.1, published 28 May 2026, a release of spec fixes."
  - q: "What is an A2A Agent Card?"
    a: "The spec defines it as \"A JSON metadata document published by an A2A Server, describing its identity, capabilities, skills, service endpoint, and authentication requirements.\" Clients can find it at /.well-known/agent-card.json on the agent's domain."
  - q: "What is the difference between A2A and MCP?"
    a: "The spec calls them complementary. MCP connects an agent to tools, APIs and data. A2A is about \"how agents partner or delegate work\". An A2A server agent may use MCP to do the task it was given."
---

The A2A protocol (Agent2Agent) is an open standard that lets AI agents built by different teams find each other and work together. This page shows a short description of an agent you run (input), two agents set up in Munder Difflin (setup), and a finished Agent Card with its review (output). Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=a2a-protocol&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to the app? Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What is the A2A protocol?

It is a shared language for agents that do not share code or a vendor. The [spec](https://a2a-protocol.org/latest/specification/) calls it "an open standard designed to facilitate communication and interoperability between independent, potentially opaque AI agent systems". The [repo README](https://github.com/a2aproject/A2A) lists "JSON-RPC 2.0 over HTTP(S)".

Our view: agents in one office on one computer rarely need it. [When Do AI Agents Actually Need an Agent Protocol?](/blog/when-do-agents-need-an-agent-protocol/) puts the line at a boundary: another team, vendor or network.

## Who governs A2A, and which version is current?

The Linux Foundation hosts it. The README says it is "an open source project under the Linux Foundation, contributed by Google", which the Foundation [announced](https://www.linuxfoundation.org/press/linux-foundation-launches-the-agent2agent-protocol-project-to-enable-secure-intelligent-communication-between-ai-agents) on 23 June 2025.

The spec site reads "Latest Released Version 1.0.0"; the repo's [latest release](https://github.com/a2aproject/A2A/releases/tag/v1.0.1) is v1.0.1, a fix release from 28 May 2026. [What's New in v1.0](https://a2a-protocol.org/latest/whats-new-v1/) says `protocolVersion` "moved from AgentCard to individual AgentInterface objects", and the top level `url` and `preferredTransport` now live in `supportedInterfaces`.

## What is an Agent Card?

It is the public JSON file that tells other agents how to call yours. The spec defines it as "A JSON metadata document published by an A2A Server, describing its identity, capabilities, skills, service endpoint, and authentication requirements." Clients find it at `https://{server_domain}/.well-known/agent-card.json`.

Section 4.4.1 marks eight fields required: `name`, `description`, `supportedInterfaces`, `version`, `capabilities`, `defaultInputModes`, `defaultOutputModes` and `skills`. Each skill needs `id`, `name`, `description` and `tags`.

## How does A2A relate to MCP?

They do different jobs. The spec's Appendix B says MCP is how agents "connect to and interact with tools, APIs, data sources, and other external resources", while A2A is "about how agents partner or delegate work". [Bringing Your MCP Servers and Skills Into a Hive of Agents](/blog/mcp-and-skills-in-a-hive/) covers the MCP side.

## How do two agents draft and check an Agent Card?

One agent drafts `agent-card.json` from a brief, and a second checks it against the spec.

**Sample input**, saved as `agent-brief.md` (Puddleby Supply Co. is fictional):

```text
Agent: Puddleby Invoice Desk, version 0.4.0
Does: answers questions about Puddleby Supply Co. invoices.
Endpoint: https://agents.puddleby.example/a2a/v1 (JSON-RPC). Placeholder.
Skills:
1. Invoice status: invoice number in; status, amount and due date out.
2. Overdue summary: customer account in; invoices over 30 days overdue, as JSON.
Auth: Bearer token (JWT). Streaming: no. Push notifications: no.
Input: plain text. Output: plain text, or JSON for the overdue summary.
```

The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `a2a-card`, and save the sample input in it as `agent-brief.md`.
2. Open **Agents** and press **Add an agent**. **Name**: Card Drafter. **Role: what this agent owns**: Drafting A2A Agent Cards. **Goal: what done looks like, in one line**: an `agent-card.json` that matches the brief and the 1.0 field names. **Folder**: `a2a-card`. Pick a **Provider** and **Model**, and press **Add agent**.
3. Add a second agent the same way. **Name**: Card Checker. **Role**: Checking Agent Cards against the spec. **Goal**: a `review.md` with a result for every field. **Folder**: the same `a2a-card`.
4. On **Home**, set **To** to Card Drafter and send the first brief. When it reports done, set **To** to Card Checker and send the second.

```text
To Card Drafter:
Read agent-brief.md. Using section 4.4 of
https://a2a-protocol.org/latest/specification/, write agent-card.json.
Use only facts in the brief and field names exactly as the spec spells them.
Write anything you had to guess to open-questions.md.

To Card Checker:
Read agent-brief.md and agent-card.json. Check every field against section
4.4 of the same spec and the brief. Flag 0.3 names (url, protocolVersion,
preferredTransport at the top level). Write review.md with Pass, Fix or
Suggest per field. Do not edit agent-card.json.
```

If your engine cannot open web pages, save section 4.4 into the folder.

**Sample output**: three files. Your own will differ. First, `agent-card.json`:

```json
{
  "name": "Puddleby Invoice Desk",
  "description": "Answers questions about Puddleby Supply Co. invoices.",
  "supportedInterfaces": [{"url": "https://agents.puddleby.example/a2a/v1",
    "protocolBinding": "JSONRPC", "protocolVersion": "1.0"}],
  "version": "0.4.0",
  "capabilities": {"streaming": false, "pushNotifications": false},
  "securitySchemes": {"bearer": {"httpAuthSecurityScheme":
    {"scheme": "Bearer", "bearerFormat": "JWT"}}},
  "securityRequirements": [{"schemes": {"bearer": {"list": []}}}],
  "defaultInputModes": ["text/plain"],
  "defaultOutputModes": ["text/plain", "application/json"],
  "skills": [
    {"id": "invoice-status", "name": "Invoice status",
     "description": "Returns one invoice's status, amount and due date.",
     "tags": ["invoices"], "examples": ["Status of invoice PS-10442?"]},
    {"id": "overdue-summary", "name": "Overdue summary",
     "description": "Lists an account's invoices over 30 days overdue.",
     "tags": ["invoices", "overdue"], "outputModes": ["application/json"]}
  ]
}
```

Then `review.md`:

```text
| Field                 | Result  | Note                                  |
|-----------------------|---------|---------------------------------------|
| required top fields   | Pass    | All eight present; match the brief.   |
| supportedInterfaces   | Pass    | JSONRPC, protocolVersion "1.0".       |
| securitySchemes       | Pass    | httpAuthSecurityScheme, Bearer, JWT.  |
| securityRequirements  | Pass    | Names "bearer"; no scopes in brief.   |
| skills                | Pass    | Each has id, name, description, tags. |
| skills[1].examples    | Suggest | Optional; add one sample question.    |
| 0.3 field names       | Pass    | None at the top level.                |
For a person: the endpoint is a placeholder. Confirm the server checks the JWT.
```

And `open-questions.md`:

```text
1. Is the endpoint final? The brief marks it a placeholder.
2. Who issues the JWT, and does it carry scopes?
3. Should partners see both skills, or only Invoice status?
```

Open the files with **IDE** on each agent's screen.

## What must a person check?

A person reads the public card before it goes live. Look for a real HTTPS URL, auth the server enforces, no skill that overpromises, and no internal host name or token. For question 3, the spec offers a more detailed card to authenticated clients when `capabilities.extendedAgentCard` is true.

## How do you run the check again?

With a weekly schedule, so the card keeps up with your agent. Open **Automations**, press **New automation**, then **Schedule**. **Label**: A2A card check. **When**: **Weekly**; pick the days and the time. **Sends to**: Card Checker. **Message**: the Card Checker brief above. Turn the switch on and press **Save**. [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) covers the rest.

## Where next?

For open weights models, read [Run Munder Difflin on Open Source Models: Fully Local or Through a Provider](/blog/run-munder-difflin-on-open-models/). For a ready kit, see [Local LLM: Run a Two Agent Research Team on Your Own Computer](/blog/local-llm-agent-team/).

## Get the app

Two agents, one folder, one checked card. [Download Munder Difflin](https://harnessmd.com/download?src=a2a-protocol&cta=end).

## Sources

- [A2A Protocol Specification](https://a2a-protocol.org/latest/specification/), read 11 Dec 2026
- [What's New in v1.0](https://a2a-protocol.org/latest/whats-new-v1/), read 11 Dec 2026
- [A2A README](https://github.com/a2aproject/A2A) and [v1.0.1](https://github.com/a2aproject/A2A/releases/tag/v1.0.1), read 11 Dec 2026
- [Linux Foundation announcement](https://www.linuxfoundation.org/press/linux-foundation-launches-the-agent2agent-protocol-project-to-enable-secure-intelligent-communication-between-ai-agents), read 11 Dec 2026
- [harnessmd.com](https://harnessmd.com/) and the [Munder Difflin README](https://github.com/HarnessMD/munder-difflin), read 11 Dec 2026
