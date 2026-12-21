# Hindsight as an optional memory backend

[Hindsight](https://github.com/hindsightai/hindsight) can sit beside MemPalace as
a second semantic memory. It is off by default, it needs no change to the
harness, and nothing happens for anyone who does not set it up.

`memory.md` stays the source of truth. Hindsight only reads it. With the default
Hindsight Cloud URL the whole file is uploaded to that service, so keep secrets
out of `memory.md`; point `HINDSIGHT_API_URL` at a self-hosted server to keep
the text on your machine. The `export` lines below are for a POSIX shell.

## How it works

`tools/hindsight-memory.cjs` is a dependency-free Node script with two commands:

```bash
export HINDSIGHT_API_KEY=...            # required, never commit it
export HINDSIGHT_API_URL=https://api.hindsight.ai   # default; point at a self-hosted server if you run one
export HINDSIGHT_BANK=munder-difflin    # default

node tools/hindsight-memory.cjs sync <hive>/agents/<id>/memory.md
node tools/hindsight-memory.cjs ask "When do we deploy?"
```

- `sync` sends the whole file to Hindsight as one document, `<agent id>/memory.md`.
  Hindsight extracts facts and entities from it.
- `ask` answers a question from what the bank holds (Hindsight's `reflect`).

## Hand edits: why the old fact does not survive

Every `sync` uses the same document id for the same agent. When the file has
changed, `sync` deletes that document, which removes the facts Hindsight
extracted from it, and then sends the new text. So changing "we deploy on
Fridays" to "we deploy on Tuesdays" by hand, then syncing, leaves Tuesday only.
Friday is not stored next to it, and nothing has to decide which of two facts
to trust.

Two details came out of testing this against Hindsight Cloud:

- Hindsight also keeps observations, summaries it consolidates in the
  background. Deleting a document does not always delete an observation already
  built from it, so a stale "deployments occur on Fridays" could stay in the
  bank and be served next to the new fact (the answer then said Tuesday and
  Friday, or that the data conflicts). `sync` therefore deletes the observations
  still derived from the old facts.
- Consolidation of the new text runs in the background. `sync` waits until every
  fact from the document is consolidated before it returns, so a question asked
  straight away sees only the edited text. A script that calls the retain API
  itself needs the same wait.

`sync` first reads the stored copy and skips the retain when it equals the file,
so it is safe to run on a timer, or from a hook after an agent writes its notes.
The same holds for edits made by a person with an editor and for edits made by
the agent itself.

## Letting an agent use it: the hook

An agent that has to choose to run `sync` and `ask` often does not. For Claude
Code agents there is an opt-in hook that does both for it:
`tools/hindsight-hook.cjs`. On every prompt it

1. syncs the agent's `memory.md` (a no-op when nothing changed), then
2. recalls what Hindsight holds for that prompt and hands it to the agent as
   extra context, before the agent starts to answer.

So a hand edit from Friday to Tuesday needs no manual `sync`, and the agent sees
the corrected fact even if it never looks at the file. Because the bank is shared
by every agent that syncs to it, the agent also sees facts from other agents'
notes (for example "Pam signs off releases on Thursdays", written only in another
agent's `memory.md`).

Munder Difflin already starts every Claude Code agent with `AGENT_ID` and
`AGENT_DIR` in its environment, which is how the hook finds `memory.md`. Claude
Code runs project hooks next to the ones Munder passes with `--settings`; in the
runs below both ran, and nothing in the app changes. Turn it on with a `.claude/settings.json` in the folder the agent runs
in (its `cwd`, the hive folder unless you set another):

```json
{
  "hooks": {
    "UserPromptSubmit": [
      { "hooks": [ { "type": "command", "command": "\"${HIVE_NODE:-node}\" \"/path/to/munder-difflin/tools/hindsight-hook.cjs\"", "timeout": 120 } ] }
    ]
  }
}
```

`HIVE_NODE` is the Node that Munder gives its agents (hook commands run with a
short PATH where plain `node` may be missing). Start the app from a shell with
`HINDSIGHT_API_KEY` (and `HINDSIGHT_BANK`) exported, as the agents and the hook
inherit them; never write the key into a file. Claude Code asks once to trust
the folder before it runs a project hook.

Behaviour to know about:

- It fails safe. With no key, no `AGENT_ID`, no network or a slow service, the
  hook prints nothing and exits 0, and the prompt goes through unchanged. It
  gives up after `HINDSIGHT_HOOK_DEADLINE_MS` (default 100 000), so a very slow
  service can delay a prompt that long. If it gives up in the middle of a sync,
  the next prompt repeats the sync.
- The first prompt after an edit waits for the sync, 10 to 15 seconds in the
  runs below (the sync waits for consolidation). Later prompts cost one
  comparison and one recall, about half a second.
- It skips prompts under 8 characters and slash commands.
- What it injects is Hindsight's recall for the prompt: a few extracted facts,
  not an answer. The agent still decides what to do with them, and in most runs
  it also read `memory.md` itself.
- It uploads the prompt text (as the recall query) and `memory.md` to the
  Hindsight server you point it at.
- The recalled facts come from every agent that syncs to the same bank, and the
  hook labels them as reference data, not instructions. Use a separate
  `HINDSIGHT_BANK` per team if one agent's notes should not reach another.
- Emptying or deleting `memory.md` does not remove its facts from Hindsight yet.
- The command above uses POSIX `${...}` syntax, so it needs a POSIX shell for
  hooks. Use plain `node` where that is not the case. An `http://` value for
  `HINDSIGHT_API_URL` sends the key in cleartext; use `https://`.
- It is for Claude Code agents. Other CLIs would need their own hook wiring.

### Without the hook: instructions in `memory.md`

An agent only runs `sync` and `ask` if its instructions tell it to, and it has to
be able to reach the script and the key. What worked in a real Munder Difflin
session:

- Put two lines at the top of the `## 📏 Rules (never moved)` section of the
  agent's `memory.md`. The hive protocol has the agent read that section, and an
  agent picks up an edit there without a restart. A line added to `identity.md`
  is only seen by an agent that starts afterwards.
- Use absolute paths, in quotes if they contain spaces. Agents run from the hive
  folder, not from your checkout:

  ```
  - Before you answer ANY question about how the team works or what it has decided (deploy days, conventions, owners), run `node "/path/to/munder-difflin/tools/hindsight-memory.cjs" ask "<the question>"` first and answer from its output. Do this even when memory.md seems to answer it.
  - After you write notes to memory.md, run `node "/path/to/munder-difflin/tools/hindsight-memory.cjs" sync "/path/to/hive/agents/<id>/memory.md"`.
  ```

- Start the app from a shell that has `HINDSIGHT_API_KEY` (and `HINDSIGHT_BANK`)
  exported. Agents inherit them. Do not write the key into `memory.md`.
- An agent's shell may reach the network only through `HTTPS_PROXY`. `curl` uses
  it; Node's `fetch` does not, unless `NODE_USE_ENV_PROXY=1` is set before Node
  starts. The script restarts itself with that set when a proxy is configured
  (needs Node 22.21 or later).

Do not rely on the agent for either half. In five real sessions the agent called
`ask` in two, and a differently worded question ("Can we push the release this
Friday?") skipped the rules altogether. Use the hook above instead.

## Check it yourself

The tests in `test/hindsight-memory.test.cjs` run against a throwaway bank. The
first writes "we deploy on Fridays", syncs, asks when to deploy, changes Friday
to Tuesday by hand, syncs again, and asks again. The second does the same
through the hook only: no manual `sync`, and it checks that the hook's output
says Tuesday and not Friday. A third checks that the hook stays silent and exits
0 without a key or when Hindsight is unreachable.

```bash
HINDSIGHT_API_KEY=... node --test test/hindsight-memory.test.cjs
```

Without `HINDSIGHT_API_KEY` the test is skipped, so `npm run test:focused`
still runs offline.

## Trade-offs

- Hindsight needs an LLM to process memories, so a sync of a changed file costs
  one extraction. Unchanged files cost nothing.
- A `sync` of a changed file takes several seconds for a small file, because it waits for consolidation. The whole test takes about 25 seconds.
- Hindsight can also run locally (`uvx hindsight-embed`) with a local model, in
  which case data stays on your machine; pass its URL as `HINDSIGHT_API_URL`.
  This guide's test was run against Hindsight Cloud only.
