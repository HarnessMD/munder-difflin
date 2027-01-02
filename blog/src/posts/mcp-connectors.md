---
title: "MCP Connectors: Where You Can Use MCP, What For, and How to Connect"
description: "Compare MCP connectors in 12 apps. Find the server settings, check plan limits and copy commands for Claude Code, Codex and Antigravity."
date: 2026-12-19
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "mcp connectors"
secondaryKeywords: ["mcp clients", "mcp integration", "mcp use cases", "how to connect an mcp server"]
tags: ["Guides", "MCP", "Integrations", "Getting Started"]
faq:
  - q: "Can I paste a local command into a server URL field?"
    a: "No. That field expects a network address. Look for a local command option or use the service’s hosted server."
  - q: "Why can my assistant find a page but not edit it?"
    a: "Search and editing can require different permissions. Check the tools the server offers, the access you approved and whether your account can edit that page."
  - q: "Do I have to connect the same server in every app?"
    a: "Check the server list in each app first. Some clients share settings, including the Codex command line and editor extension. A separate app may need its own sign in."
---

MCP connectors let an AI app use tools and data from another service through the Model Context Protocol (MCP). Your app opens a client connection to an [MCP server](/blog/what-is-an-mcp-server/), which offers tools such as searching your notes or filing an issue.

## How do I connect an MCP server?

Start with the setup instructions from the service you want to reach. Look for one of two things.

1. **A remote address.** In your app’s connector settings, add a server, paste the full address, then sign in if prompted. For [Notion](https://developers.notion.com/guides/mcp/get-started-with-mcp), paste `https://mcp.notion.com/mcp` and choose the workspace with your notes.
2. **A local command.** Choose the option called **stdio** (standard input and output). Your app starts the program. For [Playwright](https://github.com/microsoft/playwright-mcp), the command is `npx` and its argument is `@playwright/mcp@latest`. Install `Node.js` with npm first.

[Munder Difflin](https://harnessmd.com/download?src=mcp-connectors&cta=intro) is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. [Set up your office](/blog/how-to-install-and-use-munder-difflin/) first. Connecting an outside AI app requires Pro, on trial or paid. The free monthly allowance excludes this connection.

<figure class="mg" data-scene="routes"><img src="/blog/assets/media/mcp-connectors/routes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Two cables lead from your app to a cloud and a laptop. A remote server takes a URL. A local server starts with a command."><figcaption>Choose a connection to see what your app needs.</figcaption></figure>

## Where can I use MCP connectors?

These 12 apps include MCP clients. We checked their setup guides on 19 Dec 2026. Both means the app accepts a remote address or a local command. The plan column covers access to the app. Your workspace admin can still restrict connectors.

| App and guide | Where to add it | Local or remote | Plan |
| --- | --- | --- | --- |
| [Claude web](https://support.claude.com/en/articles/11175166-get-started-with-custom-connectors-using-remote-mcp) | Connectors → Add custom connector | Remote | Free includes one |
| [ChatGPT web](https://help.openai.com/en/articles/12584461) | Plugins → + → Add custom MCP server | Remote | Business, Enterprise or Edu for full access |
| [LM Studio](https://lmstudio.ai/docs/app/mcp) | Program → Install → Edit `mcp.json` | Both | Unspecified |
| [Grok Bot](https://docs.x.ai/grok-bot/computer-and-apps) | Connect apps → Add a custom connector | Remote or command on Bot’s cloud computer | Unspecified |
| [OpenClaw](https://docs.openclaw.ai/cli/mcp/registry) | `openclaw mcp add` | Both | Unspecified |
| [Claude Code](https://code.claude.com/docs/en/mcp) | `claude mcp add` | Both | [Pro or higher, Console or cloud provider](https://code.claude.com/docs/en/quickstart) |
| [Codex CLI](https://developers.openai.com/codex/mcp/) | `~/.codex/config.toml` | Both | [Includes Free](https://help.openai.com/en/articles/11369540) |
| [Antigravity CLI](https://antigravity.google/docs/mcp/) | `agy mcp add` | Both | [Free quota](https://antigravity.google/docs/plans/) |
| [Gemini CLI](https://geminicli.com/docs/tools/mcp-server/) | `settings.json` → `mcpServers` | Both | Unspecified |
| [VS Code](https://code.visualstudio.com/docs/agent-customization/mcp-servers) | `MCP: Add Server` | Both | [Copilot Free or paid](https://code.visualstudio.com/docs/copilot/setup) |
| [Zed](https://zed.dev/docs/ai/mcp) | Settings → AI → MCP Servers | Both | [Model access required](https://zed.dev/docs/ai/overview) |
| [OpenCode](https://opencode.ai/docs/mcp-servers/) | `opencode mcp add` | Both | [Connect a model provider](https://opencode.ai/docs/) |

“Unspecified” means the linked guide lists no plan requirement.

With WebMCP, a proposed web standard, a web page can offer tools to an agent in the browser, without a separate MCP server: see [what WebMCP is](/blog/what-is-webmcp/).

For pictures and short clips, see what [Higgsfield MCP](/blog/higgsfield-mcp/) costs per clip and how to connect it.

## What commands do I copy for Claude Code, Codex or Antigravity?

Pick your app and run just the line you need in your terminal. The first adds Notion. The second adds Playwright and can download code on first use. Check the package before you approve it.

After adding Notion, open `/mcp` in [Claude Code](/blog/how-to-add-an-mcp-server-to-claude-code/) and follow the sign in prompt.

```sh
claude mcp add --transport http notion https://mcp.notion.com/mcp
claude mcp add --transport stdio playwright -- npx @playwright/mcp@latest
```

In **Codex**, if you still need to sign in, run `codex mcp login notion`. Check the list with `codex mcp list`.

```sh
codex mcp add notion --url https://mcp.notion.com/mcp
codex mcp add playwright -- npx @playwright/mcp@latest
```

In **Antigravity**, open `/mcp` in the command line app, select Notion and choose **Authenticate**.

```sh
agy mcp add --type http notion https://mcp.notion.com/mcp
agy mcp add playwright -- npx @playwright/mcp@latest
```

## What can I do with an MCP connector?

Start with one question whose answer you can check. Say the launch date moved twice. Ask for the decision and its source before you ask anyone to update the calendar.

| Job | Server | Try asking |
| --- | --- | --- |
| Search your notes | [Notion](https://www.notion.com/help/notion-mcp) | Find the last approved launch date. Link to the decision and quote the line. |
| Act in an app | [Linear](https://linear.app/docs/mcp) | Create one issue in Marketing to update the launch email. Include the decision link. |
| Check a web page | [Playwright](/blog/playwright-mcp/) | Open the preview and read the date beside the signup button. Leave the form alone. |
| Read a database | [Supabase](https://supabase.com/docs/guides/getting-started/mcp) | Count signups by day in the test project. Return counts only. |
| Run work on your computer | [Munder Difflin](/blog/connect-munder-difflin-to-ai-with-mcp/) | Ask my writer to draft a correction from the approved date. Return the draft here. |

Working in 3D? [Claude for Blender](/blog/claude-for-blender/) shows how to link Claude to an open scene and what to check before it runs code.

<figure class="mg" data-scene="notes"><img src="/blog/assets/media/mcp-connectors/notes.png" width="1600" height="1200" loading="lazy" decoding="async" alt="A magnifying glass scans a notebook for the launch date. The answer gives 12 May and points to the launch plan on page 4."><figcaption>Check the date against the linked paragraph. A file called Final Final is a poor witness.</figcaption></figure>

## How does Munder Difflin work on both sides of MCP?

Your office can use another server or act as a server itself. Here’s how to pick the right setting in version 0.6.4.

**An agent needs a tool.** Open [Capabilities](/blog/munder-difflin-integrations/). MCP servers added there reach agents running on Claude Code only.

**Your chat needs the office.** Add `https://mcp.harnessmd.com/mcp` to [Claude](/blog/connect-munder-difflin-to-claude/), [ChatGPT](/blog/connect-munder-difflin-to-chatgpt/), [Grok](/blog/connect-munder-difflin-to-grok/) or [Gemini](/blog/connect-munder-difflin-to-gemini/). Sign in with your office account. On 19 Dec 2026 we checked the [public server record](https://mcp.harnessmd.com/.well-known/oauth-protected-resource/mcp). It names `clerk.harnessmd.com` as the sign in server.

A new office starts on **Search and read**. The relay can read a search and its results in passing. To send work, open **Integrations → AI tools → What AI tools may do**. Choose **Read and hand off work**. Turn on **Ask me before each hand off** for Inbox approval. It starts off.

The task goes to the agent you name. It won’t join a session you already have open. Keep your computer on for hand offs. If it’s off, they wait up to seven days. If you use Cloud Office, your agents can work while your computer is off.

<figure class="mg" data-scene="office"><img src="/blog/assets/media/mcp-connectors/office.png" width="1600" height="1200" loading="lazy" decoding="async" alt="A request to draft an email travels from chat to the Munder Difflin office. The draft comes back to chat."><figcaption>The agent drafts the email. You can read it in the same chat.</figcaption></figure>

Pick the assistant you use, then the engine your office agent runs on.

| Assistant | Claude Code | Codex | Antigravity |
| --- | --- | --- | --- |
| Meta Muse | [Claude Code](../connect-meta-muse-to-claude-code/) | [Codex](../connect-meta-muse-to-codex/) | [Antigravity](../connect-meta-muse-to-antigravity/) |
| Grok Bot | [Claude Code](../connect-grok-bot-to-claude-code/) | [Codex](../connect-grok-bot-to-codex/) | [Antigravity](../connect-grok-bot-to-antigravity/) |
| OpenClaw | [Claude Code](../connect-openclaw-to-claude-code/) | [Codex](../connect-openclaw-to-codex/) | [Antigravity](../connect-openclaw-to-antigravity/) |

## How do I limit what a connector can do?

Grant the narrowest access available. For Supabase, set `read_only=true` and restrict the connection to one test project.

Treat instructions in search results and [tool descriptions](/blog/mcp-security-tool-poisoning/) as untrusted.

Check the destination and exact text before approving a write.

<link rel="stylesheet" href="/blog/assets/media/mcp-connectors/motion.css"><script defer src="/blog/assets/media/mcp-connectors/motion.js"></script>
