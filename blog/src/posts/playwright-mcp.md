---
title: "Playwright MCP: Have an AI Agent Test Your Sign Up Form"
description: "Playwright MCP gives an AI agent a real browser. Add it to Claude Code, let an agent walk a sign up form, and get a bug report and a Playwright test."
date: 2026-12-11
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "playwright mcp"
secondaryKeywords: ["playwright mcp server", "microsoft playwright mcp", "playwright mcp claude code", "browser testing with ai agents"]
tags: ["Guides", "tech"]
author:
  name: Chaitanya Giri
  initials: CG
faq:
  - q: "What is Playwright MCP?"
    a: "A browser automation MCP server from Microsoft. Its README says it \"enables LLMs to interact with web pages through structured accessibility snapshots, bypassing the need for screenshots or visually-tuned models.\""
  - q: "How do I add Playwright MCP to Claude Code?"
    a: "Run claude mcp add playwright npx @playwright/mcp@latest, the line in the README. The README lists \"Node.js 20 or newer\" as a requirement."
  - q: "Does Playwright MCP need a vision model?"
    a: "No. The README says it uses \"Playwright's accessibility tree, not pixel-based input\" and \"No vision models needed\"."
  - q: "Should a coding agent use Playwright MCP or the Playwright CLI?"
    a: "The README says a coding agent \"might benefit from using the CLI+SKILLS instead\", and that MCP suits work such as \"exploratory automation, self-healing tests\"."
  - q: "Is Playwright MCP safe to point at any site?"
    a: "Treat it with care. The README says \"Playwright MCP is not a security boundary\". Point it at local test pages and test accounts."
---

[Playwright MCP](https://github.com/microsoft/playwright-mcp) is Microsoft's MCP server that lets an AI agent drive a real browser through accessibility snapshots instead of screenshots. This page gives one agent that server, hands it a five step test plan for a local sign up page, and gets back a bug report and a Playwright test file for review. Checked 11 Dec 2026.

This guide is on the blog of [Munder Difflin](https://harnessmd.com/download?src=playwright-mcp&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. Its [install guide](/blog/how-to-install-and-use-munder-difflin/) covers setup.

## What is Playwright MCP?

It is a browser automation server that any MCP client can call. The [README](https://github.com/microsoft/playwright-mcp) says it "enables LLMs to interact with web pages through structured accessibility snapshots" and lists `Node.js` 20 or newer as a requirement. The tools this task uses are `browser_navigate`, `browser_snapshot`, `browser_click`, `browser_type` and `browser_fill_form`.

The README says a coding agent "might benefit from using the CLI+SKILLS instead", and that MCP suits "exploratory automation". Our view: walking a form and noting what you saw is that kind of job.

## How do you add Playwright MCP to Claude Code?

You run one line from the README in a terminal opened in the agent's folder.

```bash
claude mcp add playwright npx @playwright/mcp@latest
```

Other clients take the README's standard config:

```json
{ "mcpServers": { "playwright": { "command": "npx", "args": ["@playwright/mcp@latest"] } } }
```

A Munder Difflin agent on Claude Code runs the real `claude` CLI in its folder, so, as [Bringing Your MCP Servers and Skills Into a Hive of Agents](/blog/mcp-and-skills-in-a-hive/) explains, "project-scoped tools follow the project each agent works in". **Capabilities** shows "what your agents can reach" ([Your First Hour With Munder Difflin](/blog/your-first-hour-with-munder-difflin/)).

## What goes in the test plan?

Five steps, each with the result you expect, saved as `test-plan.md`.

Sample input:

```markdown
# Sign up test plan: Bramblewood Books (fictional)
Page: http://localhost:3000/signup

1. Open the page. Expect: heading "Create your account", fields
   Email, Password, Confirm password, button "Sign up".
2. Press Sign up with every field empty. Expect: "Email is required".
3. Email ana@example.test, both passwords "short".
   Expect: "Password must be at least 8 characters".
4. Email ben@example.test, Password "riverstone42", Confirm "riverstone41".
   Expect: "Passwords do not match".
5. Email cal@example.test, both passwords "riverstone42".
   Expect: /welcome with heading "Welcome, cal@example.test".
```

## How do you set up the agents in Munder Difflin?

A doer and a checker share one folder. The free plan lets you use Pro features up to a monthly allowance of work tokens.

1. Make a new empty folder, `signup-qa`, as the install guide advises, put `test-plan.md` in it and run the `claude mcp add` line there.
2. Open **Agents**, press **Add an agent**. **Name**: Rosa. **Role: what this agent owns**: "Walks web pages with Playwright MCP and writes test reports and Playwright tests." **Goal: what done looks like, in one line**: "`report.md` and `signup.spec.ts` cover every step of `test-plan.md`." **Folder**: `signup-qa`. **Provider**: Claude Code. **Model**: your pick. Press **Add agent**.
3. Press **Add an agent** again. **Name**: Theo. **Role: what this agent owns**: "Reviews Rosa's files against the test plan and never edits them." **Goal: what done looks like, in one line**: "`review.md` lists every gap between the plan and Rosa's files." **Folder**: `signup-qa`. **Provider**: Codex. Press **Add agent**.
4. Start your sign up page on `localhost:3000`, then on **Home**, set **To** to Rosa and send the brief below. If Claude Code asks first, a **Permission** badge appears in the message box: answer and press **Submit**.
5. When Rosa is done, set **To** to Theo and ask for `review.md`.

```text
Read test-plan.md. First confirm you have the Playwright MCP tools
browser_navigate and browser_snapshot; if not, stop and tell me.
Reload http://localhost:3000/signup before each step and do the steps
in order. Read the page with browser_snapshot, not screenshots.
Write report.md: each step, PASS or FAIL, and what the page showed,
quoted. Then write signup.spec.ts with @playwright/test, checking every
expected result in the plan, including any that failed.
Do not edit test-plan.md.
```

## What does the agent hand back?

Two files in `signup-qa`. Yours will differ, and a person reviews them before anything reaches customers.

Sample output, `report.md`:

```markdown
# Sign up walk, 11 Dec 2026: http://localhost:3000/signup

| Step | Result | What the page showed |
|---|---|---|
| 1 | PASS | "Create your account"; Email, Password, Confirm password; "Sign up" |
| 2 | PASS | "Email is required" under Email |
| 3 | FAIL | No error. Went to /welcome, "Welcome, ana@example.test" |
| 4 | PASS | "Passwords do not match" |
| 5 | PASS | /welcome, heading "Welcome, cal@example.test" |

## Bug 1: a 5 character password is accepted
Expected: "Password must be at least 8 characters".
Actual: account created for ana@example.test.
```

Sample output, `signup.spec.ts`:

```ts
import { test, expect, type Page } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('http://localhost:3000/signup');
});

async function submit(page: Page, email: string, pass: string, confirm: string) {
  await page.getByLabel('Email').fill(email);
  await page.getByLabel('Password', { exact: true }).fill(pass);
  await page.getByLabel('Confirm password').fill(confirm);
  await page.getByRole('button', { name: 'Sign up' }).click();
}

test('1 shows the form', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Create your account' })).toBeVisible();
  await expect(page.getByLabel('Email')).toBeVisible();
  await expect(page.getByLabel('Password', { exact: true })).toBeVisible();
  await expect(page.getByLabel('Confirm password')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Sign up' })).toBeVisible();
});

test('2 empty form needs an email', async ({ page }) => {
  await page.getByRole('button', { name: 'Sign up' }).click();
  await expect(page.getByText('Email is required')).toBeVisible();
});

test('3 short password is refused', async ({ page }) => {
  await submit(page, 'ana@example.test', 'short', 'short');
  await expect(page.getByText('Password must be at least 8 characters')).toBeVisible();
});

test('4 passwords must match', async ({ page }) => {
  await submit(page, 'ben@example.test', 'riverstone42', 'riverstone41');
  await expect(page.getByText('Passwords do not match')).toBeVisible();
});

test('5 valid sign up lands on welcome', async ({ page }) => {
  await submit(page, 'cal@example.test', 'riverstone42', 'riverstone42');
  await expect(page).toHaveURL(/\/welcome/);
  await expect(page.getByRole('heading', { name: 'Welcome, cal@example.test' })).toBeVisible();
});
```

## What must a person check?

Every FAIL, by hand, and the test file against the real page.

* Repeat step 3 yourself before you file the bug.
* Read Theo's `review.md` for misquoted messages or skipped steps.
* Run `npx playwright test`, the command on [playwright.dev](https://playwright.dev/docs/running-tests). Test 3 should fail until the bug is fixed; that is the point.
* Check the labels and button names match your page; the [locators guide](https://playwright.dev/docs/locators) recommends user facing locators like these.
* Steps 3 and 5 create accounts, so reset your test data before a rerun.
* The README says "Playwright MCP is not a security boundary". Use test pages and test accounts only.

## How do you run it again?

With a schedule in **Automations**. Press **New automation**, then **Schedule**. **Label**: signup walk. **When**: **Weekly**, then pick the days and the time. **Sends to**: Rosa. **Message**: "Walk `test-plan.md` again and rewrite `report.md`. Say what changed since the last report." Turn the switch on and press **Save**. Runs land in **Inbox**; [Munder Difflin Automations: Run Your Agents on a Schedule](/blog/munder-difflin-automations/) has the rest. Keep Munder Difflin and the sign up page running at that hour.

For a team that runs on local models, see [Local LLM: Run a Two Agent Research Team on Your Own Computer](/blog/local-llm-agent-team/).

## Get Munder Difflin

One doer, one checker and a test plan make a repeatable check. [Download Munder Difflin](https://harnessmd.com/download?src=playwright-mcp&cta=end) and start with an empty folder.

## Sources

* [microsoft/playwright-mcp README](https://github.com/microsoft/playwright-mcp), read 11 Dec 2026
* [Playwright: Writing tests](https://playwright.dev/docs/writing-tests), read 11 Dec 2026
* [Playwright: Locators](https://playwright.dev/docs/locators), read 11 Dec 2026
* [Playwright: Running and debugging tests](https://playwright.dev/docs/running-tests), read 11 Dec 2026
* [harnessmd.com](https://harnessmd.com/), read 11 Dec 2026
