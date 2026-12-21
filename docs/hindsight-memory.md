# Hindsight as an optional memory backend

[Hindsight](https://github.com/hindsightai/hindsight) can sit beside MemPalace as
a second semantic memory. It is off by default, it needs no change to the
harness, and nothing happens for anyone who does not set it up.

`memory.md` stays the source of truth. Hindsight only reads it.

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

Every `sync` uses the same document id for the same agent. Hindsight treats a
retain with an existing document id as an upsert: it deletes the old document
and every memory extracted from it, then processes the new text. So changing
"we deploy on Fridays" to "we deploy on Tuesdays" by hand, then syncing, leaves
Tuesday only. Friday is not stored next to it, and nothing has to decide which
of two facts to trust.

Hindsight also keeps consolidated observations, summaries it rewrites in the
background after each retain. For a few seconds after an edit, an observation
built from the old text can still be served, so a question asked straight away
can mention Friday. `sync` therefore waits until Hindsight reports no pending
operations before it returns. A script that calls the retain API itself needs
the same wait.

`sync` first reads the stored copy and skips the retain when it equals the file,
so it is safe to run on a timer, or from a hook after an agent writes its notes.
The same holds for edits made by a person with an editor and for edits made by
the agent itself.

## Letting an agent use it

Give the agent two lines in its instructions: run `sync` on its own `memory.md`
after it writes notes, and run `ask` before answering a question about team
facts. The agent never has to know where the data lives.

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
- A `sync` of a changed file takes roughly 10 to 15 seconds for a small file, because it waits for consolidation.
- Hindsight can also run locally (`uvx hindsight-embed`) with a local model, in
  which case data stays on your machine; pass its URL as `HINDSIGHT_API_URL`.
  This guide's test was run against Hindsight Cloud only.
