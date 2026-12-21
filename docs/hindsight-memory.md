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

## Letting an agent use it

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

Do not rely on the agent for the `sync` half. In five real sessions the agent
called `ask` in two, and a differently worded question ("Can we push the release
this Friday?") skipped the rules altogether. Run `sync` yourself, from a timer or
a hook, and treat `ask` from the agent as a convenience.

## Check it yourself

The test in `test/hindsight-memory.test.cjs` runs exactly this scenario against
a throwaway bank: it writes "we deploy on Fridays", syncs, asks when to deploy,
changes Friday to Tuesday by hand, syncs again, and asks again.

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
