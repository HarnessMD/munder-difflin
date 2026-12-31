---
title: "How to Connect OpenClaw (Clawdbot) to Codex"
description: "Connect OpenClaw to a Codex agent on your computer. Set both approvals, check the MCP server and ask for a failing test you can reproduce locally."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "openclaw codex"
secondaryKeywords: ["connect openclaw to codex", "clawdbot codex", "openclaw mcp", "codex mcp"]
tags: ["Guides", "MCP", "Integrations", "Codex"]
faq:
  - q: "Does /codex bind select my office agent?"
    a: "It binds a native Codex thread in OpenClaw. Address the office agent by name in a hand off instead."
  - q: "Can I check the saved server without interrupting the Gateway?"
    a: "Run openclaw mcp doctor office without the probe flag. It checks local settings and leaves the live service alone."
  - q: "Why can Codex read a test but fail to run it?"
    a: "The local permission profile can restrict commands. Check the reported error and whether the project dependencies are installed before changing permissions."
---

Connect OpenClaw to Codex through your office when you want a named agent on your computer to run a test and report back in chat. For a Codex thread inside OpenClaw itself, use its native Codex plugin. The office route leaves any Codex session you already have open alone.

[Munder Difflin](https://harnessmd.com/download?src=connect-openclaw-to-codex&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. You need a trial or paid Pro licence for this connection. The free monthly allowance covers other work.

## How do I add the office to OpenClaw?

Save the server on the machine that runs your OpenClaw Gateway. These commands use Streamable HTTP and OAuth for the [Model Context Protocol (MCP)](/blog/what-is-an-mcp-server/). Pick a different name throughout if you already have a server called `office`.

```sh
openclaw mcp add office --url https://mcp.harnessmd.com/mcp --transport streamable-http --auth oauth --no-probe
openclaw mcp login office
```

Sign in with the account you use for [your office](/blog/your-first-hour-with-munder-difflin/). The address belongs to the service. Your login determines whose office answers. On 19 Dec 2026 the server’s [public metadata](https://mcp.harnessmd.com/.well-known/oauth-protected-resource) identified the resource as `https://mcp.harnessmd.com/mcp` and the sign in service as `https://clerk.harnessmd.com`.

Run `openclaw mcp doctor office` to check the saved configuration. The [OpenClaw registry](https://docs.openclaw.ai/cli/mcp/registry) requires `--no-probe` on add when the Gateway is running. To check that the server actually lists tools, stop the Gateway between jobs, run `openclaw mcp doctor office --probe` and restart the Gateway. Skip that interruption if you only need to check the spelling of the address.

<figure class="mg" data-scene="setup"><img src="/blog/assets/media/connect-openclaw-to-codex/setup.png" width="1600" height="1200" loading="lazy" decoding="async" alt="OpenClaw saves the address, signs in and checks the office server."><figcaption>Save the definition while the Gateway runs. Schedule a live probe for an idle moment.</figcaption></figure>

## Which Codex account runs the test?

The agent uses the Codex sign in on your office computer. Install the [Codex command line interface](/blog/how-to-install-codex-cli/) there and choose **Sign in with ChatGPT** with your own eligible account. In a managed workspace, [OpenAI applies your workspace permissions](https://developers.openai.com/codex/auth/) and the local permission profile can limit what runs on disk.

In **Agents**, choose **Add an agent**. Name them **Kit**, set the role to test engineer and the goal to reproducing bugs. Choose a disposable copy of the project under **Folder**, select **Codex** as **Provider**, pick a model and press **Add agent**. Install the dependencies in that copy. Kit needs the same revision as the one that failed.

Under **Integrations**, open **AI tools** and find **What AI tools may do**. New offices start on **Search and read**. Pick **Read and hand off work** so Kit can receive a task.

## What should I send to reproduce a date bug?

Send the smallest example that would settle the question. Suppose your project has a function called `nextDay` and a test suite for dates. Paste this into OpenClaw.

> Give Kit in my Munder Difflin office this job. Add one test that passes 2028-02-29 to nextDay and expects 2028-03-01. Run just that test. Return the command, actual output and test diff. Leave production code alone. Do not commit or push.

<figure class="mg" data-scene="job"><img src="/blog/assets/media/connect-openclaw-to-codex/job.png" width="1600" height="1200" loading="lazy" decoding="async" alt="A leap day test expects the first day of March after February 29."><figcaption>The test needs both the input and the expected date.</figcaption></figure>

If it passes, keep the result. Ask what time zone the original failure used before requesting a fix. February has already done enough.

If the test fails, copy the reported command into the same project revision and check that it fails for the same reason. A missing package can turn the whole suite red before the date function runs. Ask Kit for the first assertion failure and compare the two dates before changing the calendar logic.

## Why am I asked twice for approval?

The two prompts can guard different actions. If OpenClaw itself runs Codex, use this setting to ask before each tool call to this server.

```sh
openclaw mcp configure office --approval prompt
```

That setting belongs to OpenClaw’s Codex runtime. It does nothing to Kit’s local shell permissions. Separately, **Ask me before each hand off** starts off in the office. Turn it on to review incoming tasks in your Inbox. Check the board for an existing task before repeating a request.

<figure class="mg" data-scene="check"><img src="/blog/assets/media/connect-openclaw-to-codex/check.png" width="1600" height="1200" loading="lazy" decoding="async" alt="OpenClaw prompts for a tool call before the office checks its Inbox approval."><figcaption>An OpenClaw tool prompt and an office hand off can each need a decision.</figcaption></figure>

Keep the computer on to run the suite. Local jobs wait up to seven days while it is off, then expire. Max also lets you send work to a Cloud Office. Check that the project exists there first. The [office relay](/blog/connect-munder-difflin-to-ai-with-mcp/) can read searches and their results in passing. Keep credentials out of failure reports.

## When is native Codex enough?

Choose [OpenClaw’s native route](https://docs.openclaw.ai/tools/acp-agents) when you want to steer one thread yourself. With the Codex plugin enabled, use `/codex threads` to inspect threads and `/codex bind` to attach one to the conversation. Use Kit for a separate task you want on the office board.

Older guides may call OpenClaw [Clawdbot](https://docs.openclaw.ai/lore). For other clients that use this same server, see [MCP connectors](../mcp-connectors/). Munder Difflin has no affiliation with OpenClaw or OpenAI.

<link rel="stylesheet" href="/blog/assets/media/connect-openclaw-to-codex/motion.css"><script defer src="/blog/assets/media/connect-openclaw-to-codex/motion.js"></script>
