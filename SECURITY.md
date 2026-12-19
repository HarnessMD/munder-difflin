# Security Policy

## Scope

Munder Difflin is a **local-first desktop app**. It spawns local processes in PTYs and
reads/writes files under directories you register. The renderer reaches the main
process only through Electron IPC.

Nothing listens until you turn a feature on. The in-app hook server, once a hive is
configured, opens a local Unix domain socket (a named pipe on Windows) for provider
hooks; its HTTP variant binds loopback. Two opt-in features go further, and both are
off by default:

- **Inbound webhooks and Slack's HTTP mode** start a local HTTP listener and publish
  it through a public tunnel (tunnelmole), so an external service can reach the app.
  What each one checks:
  - *Webhooks.* Each endpoint has its own secret. A request that creates work must
    carry it, or a signature made with it (always a signature for GitHub and Linear).
    A request that reads a task's status carries that task's own token instead.
    Requests are limited to 120 a minute in all and 60 a minute for each endpoint. A
    repeated request is refused, for up to a day, only when it carries a valid delivery
    id (GitHub's and Linear's delivery header, Telegram's `update_id`, or
    `x-md-delivery` from your own caller). The app remembers the newest 10,000 ids
    across all endpoints and forgets them when it restarts, so a request without an id,
    or one whose id is forgotten, can create the same work twice. An unknown endpoint
    gets the same answer as a wrong secret, until the limit that unknown endpoints
    share is reached.
  - *Slack's HTTP mode.* Every request must carry Slack's signature over the raw body,
    with a timestamp no more than five minutes off. Slack's retry of a message is
    recognised and dropped. There is no rate limit on this listener.
  - Both cap the size of a request body.
- **Slack in polling or Socket Mode** makes outbound connections only.

The reply server and the integration broker bind `127.0.0.1`, never the public
interface.

## Supported versions

This is an early prototype. Security fixes target the `main` branch only.

| Version | Supported |
|---|---|
| `main` | ✅ |
| older tags | ❌ |

## Reporting a vulnerability

Please **do not** open a public issue for security problems.

- Use GitHub's **private vulnerability reporting**: the *Security → Report a
  vulnerability* tab on https://github.com/chaitanyagiri/munder-difflin, **or**
- Email **girichaitanya11@gmail.com** with a description, reproduction steps, and
  impact.

You can expect an acknowledgement within a few days. Once a fix is available we'll
credit you (unless you prefer to stay anonymous).

## Notes for reviewers

- Renderer ↔ main IPC goes through a typed `contextBridge` (`window.cth`); the renderer
  has no direct Node access (`nodeIntegration: false`, `contextIsolation: true`).
- All `fs:*` / `git:*` IPC calls are sandboxed and path-validated in the main process,
  rooted at an agent's working directory.
- The hive commits to a local git repo from a **single committer** (the main process);
  agents only write plain files.
