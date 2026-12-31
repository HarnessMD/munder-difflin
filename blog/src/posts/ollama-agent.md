---
title: "Ollama Agent: Ask, Auto or Full, and What Each Mode Runs Without You"
seoTitle: "Ollama Agent: Ask, Auto or Full Mode Explained"
description: "The Ollama agent behind ollama run -x is experimental and starts in Auto mode. What Ask, Auto and Full run without you, and what goes to the cloud."
date: 2026-12-31
category: guides
categoryLabel: Guides
type: Technical
primaryKeyword: "ollama agent"
secondaryKeywords: ["ollama coding agent", "ollama run agent", "ollama run -x", "ollama agent mode"]
tags: ["Guides", "Ollama", "Local-First", "Security"]
faq:
  - q: "Does Ollama have its own agent?"
    a: "Yes, an experimental one. In version 0.40.26, the newest on 27 Dec 2026, ollama run -x opens a chat that can read and change files and run commands in the folder you start it in."
  - q: "What is the default approval mode of the Ollama agent?"
    a: "Auto, in an interactive chat. With a local model running at less than 128K tokens of context, Auto has no reviewer by default and asks you, as in Ask mode. Read in Ollama's code at version 0.40.26."
  - q: "Which models work with the Ollama agent?"
    a: "A chat model that can call tools. If you set an approval mode for a model that can't, Ollama stops with an error. Ollama's docs, read 27 Dec 2026, say to give agents a context of at least 64,000 tokens."
  - q: "Can I use the Ollama agent without the cloud?"
    a: "Yes, with a local model. To turn off Ollama's cloud models and web search, switch off Cloud in the settings of its Mac or Windows app. If Ollama runs as a Linux service, set OLLAMA_NO_CLOUD=1 for that service, as Ollama's FAQ shows, and restart it. A shell command that the agent runs can still use the internet."
  - q: "Is ollama launch the same as the Ollama agent?"
    a: "No. ollama launch sets up another maker's tool, such as Claude Code or Codex, to use Ollama models. ollama run -x starts Ollama's own experimental agent."
---

The Ollama agent is real, but still marked experimental: `ollama run -x` opens a chat that can read files, edit them and run commands in your folder. It starts in Auto mode. Our pick is Ask, and never Full on a computer with things you care about. For people who already run Ollama. Checked 27 Dec 2026.

This page is on the blog of [Munder Difflin](https://harnessmd.com/download?src=ollama-agent&cta=intro), which is free and open source: a desktop app that runs a team of AI agents for all kinds of knowledge work, coding included, on your own computer. New to it? Start with the [install guide](/blog/how-to-install-and-use-munder-difflin/).

The facts come from Ollama's source code at [version 0.40.26](https://github.com/ollama/ollama/releases/tag/v0.40.26), the newest release on 27 Dec 2026. Experiments change: run `ollama run -x --help` after an update.

## Does Ollama have an agent?

Yes, behind the `-x` flag. Without it, `ollama run` is the ordinary chat. Don't mix it up with:

* **`ollama launch`**, which sets up another maker's coding agent, such as Claude Code or Codex, on Ollama's models.
* **Projects on GitHub** with similar names, by other people.

## How do you start the Ollama agent safely?

Work in a copy, and set the mode yourself. `MODEL` is a model you have pulled that can call tools:

```bash
cp -R my-app my-app-copy
cd my-app-copy
ollama run -x MODEL --permission-mode ask
```

A first job that asks for a plan, not for changes:

```text
Read the files in this folder and tell me what this project does.
Then list up to three small fixes. For each one, name the file,
the change, and the command that would check it.
Do not change, create, move or delete anything. Do not use the web.
Stop after the list and wait for my answer.
```

The copy protects your project, not your computer. The edit tools stay inside the folder, but a shell command [runs as you](https://github.com/ollama/ollama/blob/v0.40.26/agent/tools/bash_unix.go) and can reach what your account can. A virtual machine gives more distance.

## Which approval mode should you pick?

Ask, for anything you would miss. The three modes, from the [approval code](https://github.com/ollama/ollama/blob/v0.40.26/agent/approval.go):

| Mode | Runs without asking you | Asks you about | Our advice |
| --- | --- | --- | --- |
| Ask | Reading most files in the folder | Commands, edits, new files, web tools, skills, files that look like secrets | Most work |
| Auto, the default | The same, plus what a reviewer model allows | What the reviewer denies, or when the review fails | Small jobs you can undo, in a copy |
| Full | Everything except a few refused commands | Nothing | Only a throwaway machine |

<figure class="mg" data-scene="jar"><img src="/blog/assets/media/ollama-agent/jar.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. Three glass cookie jars stand on a sunny counter, labelled Ask, Auto and Full. At the first, an agent shows a person each cookie and waits for a nod. At the second, another agent with glasses nods at two cookies and shakes its head at the third, which goes to the person. At the third, nobody is there and the agent dives in head first. Tapping the scene plays it again."><figcaption>Ask: you decide. Auto: a reviewer decides first. Full: nobody does.</figcaption></figure>

Good to know:

* **Critical means no.** In Auto, an action the reviewer rates critical is refused without a question, and the turn ends.
* **"Always allow this command"** covers that exact command in that folder, until you quit, clear the chat or switch models.
* **Some commands are refused in every mode,** such as `rm -rf` on your home folder. The list is short, so don't lean on it.

**Mind Shift+Tab.** It steps from Ask to Auto to Full, so from Auto, the default, one press means Full. When there is no reviewer, one press goes from Ask to Full too. If an approval question is open, switching to Full this way also approves that action. `/reviewer ask` takes you back.

## Who checks the agent in Auto mode?

A reviewer model reads your latest request and the planned action, then allows or denies it. Which model [depends on yours](https://github.com/ollama/ollama/blob/v0.40.26/agent/model.go):

* **Local model:** the same model reviews itself, if it runs with a context of 128K tokens or more. Below that, Auto asks you.
* **Cloud model:** `deepseek-v4.1-flash:cloud`, by default.
* **Your own choice:** `/reviewer model NAME`. This also switches the chat to Auto, even if you started in Ask. A local model you pick here is used at any context size.

So at Ollama's [default context](https://docs.ollama.com/context-length), a local model on less than 48 GiB of graphics memory gets no reviewer unless you pick one: 4K tokens under 24 GiB, 32K up to 48. Ollama says to give agents at least 64,000 tokens, which takes more memory: use the slider in the app, or `OLLAMA_CONTEXT_LENGTH=64000 ollama serve`. At 64,000, Auto still asks you. Which model fits is in our [local models guide](/blog/best-local-llm-by-memory/).

## Is Auto mode safe?

Not on its own: it is a model's opinion, not a wall. The [reviewer's instructions](https://github.com/ollama/ollama/blob/v0.40.26/agent/auto_review.go) say to deny secrets leaving your computer, deletes you can't undo, `sudo` and access outside the folder, and to deny when in doubt. They also say to allow what you explicitly asked for. So "clean up this folder" may allow a lot: ask for one exact thing.

With a local model at 128K or more, the one that wrote the command also grades it, unless you pick another. Our view: a small model that gets a command wrong can get its risk wrong too.

<figure class="mg" data-scene="leash"><img src="/blog/assets/media/ollama-agent/leash.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. A person walks a big dog on a blue lead in a bright park. The dog pulls towards a squirrel and the person holds it back, labelled you check. Then the person sits down and the dog proudly carries its own lead in its mouth, labelled the same model checks. The squirrel comes back, the dog nods to itself and runs off. Tapping the scene plays it again."><figcaption>Ask: you check. Auto with a local model at 128K or more: by default, the same model checks.</figcaption></figure>

## What goes to the cloud?

That depends on three switches. Type `/show privacy` to see yours:

| If this is on | This goes to Ollama Cloud |
| --- | --- |
| A cloud model | The conversation, attachments and tool results, so also files it reads. Project instructions can go too |
| A cloud reviewer | Your request and the planned action, including the text of a file it wants to write |
| Web tools, on by default once you sign in to Ollama | Search queries and web addresses |

<figure class="mg" data-scene="basket"><img src="/blog/assets/media/ollama-agent/basket.png" width="1600" height="1200" loading="lazy" decoding="async" alt="Animation in pixel art. An agent at a desk lays two slips of paper in a basket on a rope, labelled your request and the planned action. The basket goes up through a roof window to a small cloud, labelled Ollama Cloud, where a reviewer with glasses reads both. A thumbs up comes back down and the agent goes to work. Tapping the scene plays it again."><figcaption>With a cloud reviewer, your request and the planned action go up to Ollama Cloud.</figcaption></figure>

Cloud models cost money from the first request, a cloud reviewer included: [Ollama bills them per token](https://ollama.com/pricing), from your plan's credits or ones you buy. Its [cloud FAQ](https://docs.ollama.com/cloud/faq) says it doesn't store or log prompts and responses, and never trains on them. To keep the cloud out, use a local model and switch off **Cloud** in the settings of Ollama's Mac or Windows app. The switch writes `"disable_ollama_cloud": true` to `~/.ollama/server.json`. If Ollama runs as a Linux service, set `OLLAMA_NO_CLOUD=1` for that service, as [its FAQ](https://docs.ollama.com/faq) shows, and restart it. That doesn't stop a shell command from using the internet.

## When should you use Claude Code or Codex instead?

For long jobs, big projects and work you need to rely on, in our view: this agent is an experiment. `ollama launch claude` runs Claude Code on an Ollama model, with Claude Code's own permission settings: see [how to connect them](/blog/how-to-connect-ollama-to-claude-code/). On local models, see [is Ollama good for coding](/blog/is-ollama-good-for-coding/).

## If you want more than one agent

[Munder Difflin](https://harnessmd.com/download?src=ollama-agent&cta=end) runs engines such as Claude Code and Codex as a team of agents on your own computer, on subscriptions you already pay for. More in our [Guides hub](/blog/topics/guides/).

## Sources

Read 27 Dec 2026:

* Ollama's code at 0.40.26: [flags and privacy notes](https://github.com/ollama/ollama/blob/v0.40.26/cmd/task_session.go), [shell checks](https://github.com/ollama/ollama/blob/v0.40.26/agent/tools/bash.go), [file tools](https://github.com/ollama/ollama/blob/v0.40.26/agent/tools/file.go)
* Ollama docs: [integrations](https://docs.ollama.com/integrations), [local FAQ](https://docs.ollama.com/faq)

<link rel="stylesheet" href="/blog/assets/media/ollama-agent/motion.css"><script defer src="/blog/assets/media/ollama-agent/motion.js"></script>
