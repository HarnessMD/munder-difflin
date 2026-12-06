---
title: "Claude Managed Agents on Amazon Bedrock: What It Is and What It Costs"
seoTitle: "Claude Managed Agents on Bedrock: Regions and Cost"
description: "Claude Managed Agents is in preview on Amazon Bedrock since 1 Dec 2026, in 14 AWS Regions. AWS says there is no additional charge for the service itself."
date: 2026-12-03
category: concepts
categoryLabel: Concepts
type: Non-technical
primaryKeyword: "claude managed agents bedrock"
secondaryKeywords: ["claude managed agents", "claude managed agents aws", "claude managed agents pricing", "what is claude managed agents", "amazon bedrock claude agents"]
tags: ["Concepts", "AI Agents", "Cost"]
faq:
  - q: "What is Claude Managed Agents?"
    a: "Anthropic's hosted agent harness. Its overview, read 2 Dec 2026, calls it a \"Pre-built, configurable agent harness that runs in managed infrastructure\", best for long running tasks and asynchronous work. It is built around an agent, an environment, a session and events."
  - q: "Does Claude Managed Agents on Amazon Bedrock cost extra?"
    a: "Not for the service itself during the preview. AWS's announcement of 1 Dec 2026 says \"There's no additional charge for Claude Managed Agents: you pay only for the Claude models and AWS resources your agents use.\" AWS's docs add: \"Pricing is subject to change at general availability.\""
  - q: "Which AWS Regions have Claude Managed Agents?"
    a: "14 AWS Regions, per AWS's announcement of 1 Dec 2026. AWS's docs, read 2 Dec 2026, list US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), South America (São Paulo), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Stockholm), Asia Pacific (Mumbai), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney) and Asia Pacific (Tokyo)."
  - q: "How is the Bedrock version different from Anthropic's own?"
    a: "AWS operates and bills it, you sign requests with AWS credentials instead of an Anthropic API key, and the tools run in your own AWS account or on a machine you run. AWS's docs, read 2 Dec 2026, also list features of Anthropic's API that are not in this preview, among them session budgets, vaults, the Files API, web search and webhooks."
  - q: "Is Claude Managed Agents on Bedrock generally available?"
    a: "No. AWS lists it in preview and calls it a \"Beta Service\" as defined in the AWS Service Terms, and its docs say the API, IAM action names and endpoints can change before general availability. Anthropic's release notes for 1 Dec 2026 say it launched in beta on Amazon Bedrock."
---

Claude Managed Agents is Anthropic's hosted agent harness. Since 1 Dec 2026 it is also in preview on Amazon Bedrock, where AWS operates it in 14 AWS Regions. AWS says: "There's no additional charge for Claude Managed Agents: you pay only for the Claude models and AWS resources your agents use." Checked 2 Dec 2026.

For the product's newest feature, see [Claude Managed Agents dynamic workflows](/blog/claude-managed-agents-dynamic-workflows/). For the week's other AWS news, see our [AWS re:Invent 2026 guide](/blog/aws-reinvent-2026-agent-team/).

## What is Claude Managed Agents?

It is a ready agent loop with tools and a sandbox, so you send work instead of building the loop. Anthropic's [overview](https://platform.claude.com/docs/en/managed-agents/overview), read 2 Dec 2026, calls it a "Pre-built, configurable agent harness that runs in managed infrastructure", best for "Long-running tasks and asynchronous work". Instead of building your own loop, it says, "you get a fully managed environment where Claude can read files, run commands, browse the web, and run code securely."

The overview names four concepts: an agent, an environment ("an Anthropic-managed cloud sandbox, or a self-hosted sandbox on your own infrastructure"), a session, and events. It says the service is in beta, and every endpoint needs the `managed-agents-2026-04-01` beta header. On the native Claude Platform, Anthropic runs the infrastructure, its [article](https://claude.com/resources/articles/claude-managed-agents-for-amazon-bedrock) of 2 Dec 2026 says.

<figure class="mg" data-scene="conveyorbelt"><img src="/blog/assets/media/claude-managed-agents-amazon-bedrock/conveyorbelt.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a blue conveyor belt carries sky cards reading agent, session and events into a mint box marked Managed, and a yellow lamp on the box blinks as each card drops in while a soft white light glows inside. Tap the belt to send the cards through again."><figcaption>Anthropic's overview, read 2 Dec 2026: an agent, an environment, a session and events.</figcaption></figure>

## What does the Bedrock version change?

AWS operates it, and you call it with AWS credentials instead of an Anthropic API key. AWS's [announcement](https://aws.amazon.com/about-aws/whats-new/2026/12/claude-managed-agents-amazon-bedrock-preview/), posted 1 Dec 2026, says: "Claude Managed Agents for Amazon Bedrock is a fully managed service that AWS operates, so you run Claude agents inside the AWS environment you already trust." It adds: "Anthropic built Claude Managed Agents and tunes it for Claude, so tool calls, context handling, and retries match how the model behaves." And: "your agents' tools and code run in your own AWS account."

AWS's [docs](https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock.html), read 2 Dec 2026, give the practical changes:

* "The API matches Anthropic's Managed Agents API, with every path under `/anthropic/v1/`." You sign requests with AWS Signature Version 4: "You don't need an Anthropic API key."
* Tools run in "an AgentCore Runtime-managed sandbox in your account, with one container per session, or a self-hosted sandbox on a machine you run." There is no environments API.
* "Only IAM role credentials can call the API." IAM user or root user credentials get HTTP 403.

The [limitations page](https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock-limitations.html) lists features of Anthropic's API that "are not in this preview", among them session budgets, vaults, the Files API, web search, scheduled deployments, webhooks and "Anthropic's newer multi-agent types".

Anthropic's [release notes](https://platform.claude.com/docs/en/release-notes/overview) for 1 Dec 2026 agree: "We've launched Claude Managed Agents in beta on Amazon Bedrock. AWS operates it and bills your usage, and AWS IAM controls access." Anthropic's article calls the Bedrock version "the right fit for enterprises that need AWS as their data processor or want inference kept in a supported geography."

## Where does it run and what does it cost?

It runs in 14 AWS Regions, and AWS adds no charge for the service during the preview. The announcement says it is "available in 14 AWS Regions across North America, South America, Europe, and Asia Pacific." The docs' Regions table names US East (N. Virginia), US East (Ohio), US West (Oregon), Canada (Central), South America (São Paulo), Europe (Frankfurt), Europe (Ireland), Europe (London), Europe (Stockholm), Asia Pacific (Mumbai), Asia Pacific (Seoul), Asia Pacific (Singapore), Asia Pacific (Sydney) and Asia Pacific (Tokyo). Anthropic's [Claude in Amazon Bedrock page](https://platform.claude.com/docs/en/build-with-claude/claude-in-amazon-bedrock) lists the same 14 region codes.

<figure class="mg" data-scene="controltower"><img src="/blog/assets/media/claude-managed-agents-amazon-bedrock/controltower.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a blue control tower has 14 small lilac windows that light up yellow one by one from the bottom, and when the last one lights a sky banner unrolls below it reading 14 AWS Regions. Tap the tower to switch the windows off and light them again."><figcaption>AWS's announcement, 1 Dec 2026: available in 14 AWS Regions.</figcaption></figure>

On cost, the announcement says: "There's no additional charge for Claude Managed Agents: you pay only for the Claude models and AWS resources your agents use." The docs' Charges section ties that to the preview: "During preview, there's no additional charge for Claude Managed Agents for Amazon Bedrock." It names two costs to watch: tool calls under the `auto` permission policy "also use Claude model tokens to check each call", and storage for the tool runner image in Amazon ECR and its logs in CloudWatch Logs is "charged even when no session is running".

<figure class="mg" data-scene="hotelbell"><img src="/blog/assets/media/claude-managed-agents-amazon-bedrock/hotelbell.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation. On a white background a yellow hotel bell sits on a blue counter; when the bell rings, a lilac slot in the counter prints a soft white receipt reading no additional charge, and a mint tick appears beside it. Tap the bell to ring it and print the receipt again."><figcaption>AWS's announcement, 1 Dec 2026: no additional charge for Claude Managed Agents; you pay only for the Claude models and AWS resources your agents use.</figcaption></figure>

| What | AWS says | Anthropic says | Source |
| --- | --- | --- | --- |
| Status | "now available in preview" (1 Dec) | "in beta on Amazon Bedrock" (1 Dec); "public preview" (2 Dec) | Announcement; release notes; article |
| Who runs it | "AWS operates" | "AWS operates it and bills your usage" | Announcement; release notes |
| Regions | 14 AWS Regions | The same 14 region codes | Announcement and AWS docs; Anthropic's Claude in Amazon Bedrock page |
| Service charge | "no additional charge" | "There's no additional charge for Claude Managed Agents." | Announcement; article |
| Anthropic's own service | Not covered | Anthropic's own price, read 2 Dec 2026: tokens plus "$0.08 USD per session-hour"; on Bedrock "the rates in this section don't apply" | [Anthropic pricing](https://platform.claude.com/docs/en/about-claude/pricing) |
| After preview | "Pricing is subject to change at general availability." | Not stated | AWS docs |

All pages read 2 Dec 2026.

## How do you start?

AWS's announcement names two ways in: the Amazon Bedrock console or the Anthropic SDK. The docs' next steps begin:

1. Set up permissions and prerequisites.
2. "To try an agent without writing code, create one in the Amazon Bedrock console." The [console page](https://docs.aws.amazon.com/bedrock/latest/userguide/claude-managed-agents-bedrock-console.html) puts it under Agent solutions.
3. Run your first agent on AgentCore Runtime, or run the tool runner on your own machine.

For code, Anthropic's [Bedrock page](https://platform.claude.com/docs/en/managed-agents/amazon-bedrock) says to install the latest SDK, set `AWS_REGION` to a supported region, unset `AWS_BEARER_TOKEN_BEDROCK`, and create the client:

```python
from anthropic import AnthropicBedrock

client = AnthropicBedrock()
```

## What does preview mean for you?

It means the API can still change, some of Anthropic's features are missing, and audit rights wait for general availability. AWS's docs call it a "Beta Service" as defined in the AWS Service Terms, and say: "Its API, IAM action names, and endpoints can change before general availability." The limitations page adds:

* Audit rights: "None during the preview."
* "A field the API accepts is not a promise that its feature works in the preview."
* No session budgets: it suggests totalling token usage from events, and AWS Budgets for account alerts.

Our view: check that page against your plan before you build on a feature from Anthropic's own docs.

## Is there another way to run a team of agents?

Yes: managed agents run in a cloud you rent, and a team of agents can also run on your own computer. [Munder Difflin](https://harnessmd.com/download) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [README](https://github.com/HarnessMD/munder-difflin), read 2 Dec 2026, lists engines such as Claude Code and Codex, and says "Each agent picks its own, so one office can mix them." Our [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

<link rel="stylesheet" href="/blog/assets/media/claude-managed-agents-amazon-bedrock/motion.css"><script defer src="/blog/assets/media/claude-managed-agents-amazon-bedrock/motion.js"></script>
