// Native desktop notifications for newly opened Ask Me questions (issue #264).
// Covers both the pure AskMeToastTracker helper and its HiveManager wiring on
// the existing router poll (keyAgentTasks) and in-process writes (writeTasks).

const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const loadTs = require('./load-ts.cjs');
const { removeHive } = require('./hive-cleanup.cjs');

const { AskMeToastTracker, openAskMeToasts, summarizeAskQuestion } = loadTs('src/shared/askMeNotify.ts');
const { HiveManager } = loadTs('src/main/hive.ts');

function mkHost(homeDir, opts = {}) {
  let notifications = opts.notifications ?? true;
  const toasts = [];
  const host = {
    version: '0.6.1',
    packaged: false,
    harnessHome: () => homeDir,
    readConfig: () => ({ harnessHome: homeDir, notifications }),
    emit: () => true,
    // Fake host.notify gate for unit testing; in the app, OfficeHost.notify is
    // wired to breakerToast in src/main/index.ts (gated on readConfig().notifications).
    notify: (title, body) => {
      if (!notifications) return;
      toasts.push({ title, body });
    }
  };
  return {
    host,
    toasts,
    setNotifications(v) { notifications = v; }
  };
}

function writeTasksJson(homeDir, data, bumpMs = 2000) {
  const hiveDir = path.join(homeDir, 'hive');
  fs.mkdirSync(hiveDir, { recursive: true });
  const p = path.join(hiveDir, 'tasks.json');
  fs.writeFileSync(p, JSON.stringify(data, null, 2));
  const future = new Date(Date.now() + bumpMs);
  fs.utimesSync(p, future, future);
}

test('AskMeToastTracker: startup asks older than start stay silent, new asks fire once, answered/dismissed/done never fire', () => {
  const startMs = Date.parse('2026-12-22T00:30:00Z');
  const tracker = new AskMeToastTracker(startMs);
  const initial = [
    {
      id: 'MDF-1',
      status: 'blocked',
      humanQA: [{ q: 'Already open at startup?', askedAt: '2026-12-22T00:00:00Z' }]
    },
    {
      id: 'MDF-2',
      status: 'blocked',
      humanQA: [{ q: 'Already answered?', a: 'Yes', askedAt: '2026-12-22T00:01:00Z' }]
    },
    {
      id: 'MDF-3',
      status: 'done',
      humanQA: [{ q: 'Old unanswered ask on done card?', askedAt: '2026-12-22T00:02:00Z' }]
    },
    {
      id: 'MDF-6',
      status: 'blocked',
      humanQA: [{ q: 'Pre-existing ask without askedAt?' }]
    },
    {
      id: 'MDF-7',
      status: 'blocked',
      humanQA: [{ q: 'Pre-existing ask with unparsable askedAt?', askedAt: 'not-a-date' }]
    }
  ];

  // First observation primes silently for older, missing-askedAt, and unparsable-askedAt asks.
  assert.deepEqual(tracker.observe(initial), []);
  assert.deepEqual(tracker.observe(initial), []);

  // A brand-new open ask fires exactly once.
  const withNew = [
    ...initial,
    {
      id: 'MDF-4',
      status: 'doing',
      humanQA: [{ q: 'Should we ship option A\n  or option B?', askedAt: '2026-12-22T01:00:00Z' }]
    },
    {
      id: 'MDF-5',
      status: 'blocked',
      humanQA: [{ q: 'Dismissed before notify?', dismissedAt: '2026-12-22T01:01:00Z', askedAt: '2026-12-22T01:00:30Z' }]
    }
  ];
  const first = tracker.observe(withNew);
  assert.equal(first.length, 1);
  assert.equal(first[0].cardId, 'MDF-4');
  assert.equal(first[0].title, 'Ask Me · MDF-4');
  assert.equal(first[0].body, 'Should we ship option A or option B?');

  // Same ask on the next poll does not fire again.
  assert.deepEqual(tracker.observe(withNew), []);

  // Answering the ask never fires; a later follow-up ask with a new askedAt does.
  const answered = withNew.map((c) => c.id === 'MDF-4'
    ? { ...c, humanQA: [{ ...c.humanQA[0], a: 'Option A' }] }
    : c
  );
  assert.deepEqual(tracker.observe(answered), []);

  const followUp = answered.map((c) => c.id === 'MDF-4'
    ? { ...c, humanQA: [...c.humanQA, { q: 'Need credentials for staging?', askedAt: '2026-12-22T02:00:00Z' }] }
    : c
  );
  const second = tracker.observe(followUp);
  assert.equal(second.length, 1);
  assert.equal(second[0].cardId, 'MDF-4');
  assert.equal(second[0].body, 'Need credentials for staging?');
  assert.deepEqual(tracker.observe(followUp), []);
});

test('S10: summarizeAskQuestion strips markdown, keeps first sentence, and truncates cleanly', () => {
  const md = '**Approve the staging deploy?** - `main` @ `d27e416` - rollback: [runbook](https://x.test/rb)';
  assert.equal(summarizeAskQuestion(md), 'Approve the staging deploy?');

  const multiPara = '**Pick a target branch**\n\n- Option A\n- Option B';
  assert.equal(summarizeAskQuestion(multiPara), 'Pick a target branch');

  const withDots = 'Update `v0.6.1` in `tasks.json`. Then push?';
  assert.equal(summarizeAskQuestion(withDots), 'Update v0.6.1 in tasks.json.');

  const longQ = 'word '.repeat(50);
  const res = openAskMeToasts([{ id: 'MDF-9', status: 'blocked', humanQA: [{ q: longQ, askedAt: '2026-12-22T01:00:00Z' }] }]);
  assert.equal(res.length, 1);
  assert.ok(res[0].body.length <= 160);
  assert.ok(res[0].body.endsWith('…'));
});

test('S5: ask without askedAt is keyed by card and position, so rewording or adding askedAt later does not re-fire', () => {
  const tracker = new AskMeToastTracker(Date.parse('2026-12-22T00:00:00Z'));
  tracker.prime([]);

  const written = [{ id: 'MDF-1', status: 'blocked', humanQA: [{ q: 'Initial wording?' }] }];
  assert.equal(tracker.observe(written).length, 1);

  const reworded = [{ id: 'MDF-1', status: 'blocked', humanQA: [{ q: 'Clarified wording?' }] }];
  assert.deepEqual(tracker.observe(reworded), []);

  const timestampedLater = [{ id: 'MDF-1', status: 'blocked', humanQA: [{ q: 'Clarified wording?', askedAt: '2026-12-22T01:00:00Z' }] }];
  assert.deepEqual(tracker.observe(timestampedLater), []);

  // A genuinely new second ask appended at index 1 still fires.
  const secondAsk = [{
    id: 'MDF-1',
    status: 'blocked',
    humanQA: [
      { q: 'Clarified wording?', a: 'yes', askedAt: '2026-12-22T01:00:00Z' },
      { q: 'Follow-up without timestamp?' }
    ]
  }];
  assert.equal(tracker.observe(secondAsk).length, 1);
});

test('Should 3: two open asks on one card notify newest first, then older once newest is answered', () => {
  const tracker = new AskMeToastTracker(Date.parse('2026-12-22T00:00:00Z'));
  tracker.prime([]);

  const twoOpen = [{
    id: 'MDF-1',
    status: 'blocked',
    humanQA: [
      { q: 'Older question?', askedAt: '2026-12-22T01:00:00Z' },
      { q: 'Newer question?', askedAt: '2026-12-22T01:05:00Z' }
    ]
  }];
  const first = tracker.observe(twoOpen);
  assert.equal(first.length, 1);
  assert.equal(first[0].body, 'Newer question?');

  const newerAnswered = [{
    id: 'MDF-1',
    status: 'blocked',
    humanQA: [
      { q: 'Older question?', askedAt: '2026-12-22T01:00:00Z' },
      { q: 'Newer question?', a: 'Done', askedAt: '2026-12-22T01:05:00Z' }
    ]
  }];
  const second = tracker.observe(newerAnswered);
  assert.equal(second.length, 1);
  assert.equal(second[0].body, 'Older question?');
});

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

test('S1: HiveManager fires for an ask written after construction before the first router tick (real clock)', async (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-264-s1-'));
  const { host, toasts } = mkHost(home, { notifications: true });
  const hive = new HiveManager(host);
  t.after(() => removeHive(home, hive));

  // Wait past HiveManager construction, write ask with real current time, wait again, then tick.
  await sleep(30);
  const askedAt = new Date().toISOString();
  writeTasksJson(home, {
    ticket: { prefix: 'MDF', next: 2 },
    tasks: [
      { id: 'MDF-1', title: 'S1', status: 'blocked', humanQA: [{ q: 'Written during startup?', askedAt }] }
    ]
  }, 0);
  await sleep(40);

  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);
  assert.equal(toasts[0].title, 'Ask Me · MDF-1');
  assert.equal(toasts[0].body, 'Written during startup?');

  // Next tick does not duplicate.
  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);
});

test('S2: HiveManager fires after recovering from a half-written tasks.json on the first tick (real clock)', async (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-264-s2-'));
  const { host, toasts } = mkHost(home, { notifications: true });
  const hive = new HiveManager(host);
  t.after(() => removeHive(home, hive));

  const hiveDir = path.join(home, 'hive');
  fs.mkdirSync(hiveDir, { recursive: true });
  fs.writeFileSync(path.join(hiveDir, 'tasks.json'), '{"tasks": ['); // torn write
  hive.keyAgentTasks();
  assert.equal(toasts.length, 0);

  await sleep(30);
  const askedAt = new Date().toISOString();
  writeTasksJson(home, {
    ticket: { prefix: 'MDF', next: 2 },
    tasks: [
      { id: 'MDF-1', title: 'S2', status: 'blocked', humanQA: [{ q: 'Recovered after torn write?', askedAt }] }
    ]
  }, 500);
  await sleep(40);
  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);
  assert.equal(toasts[0].body, 'Recovered after torn write?');
});

test('HiveManager notifies once per new hand-edited Ask Me question via router poll and delegates to host.notify (fake gate)', async (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-264-poll-'));
  const { host, toasts, setNotifications } = mkHost(home, { notifications: true });
  const hive = new HiveManager(host);
  t.after(() => removeHive(home, hive));

  // Pre-existing open ask on disk before startup must not fire.
  writeTasksJson(home, {
    ticket: { prefix: 'MDF', next: 2 },
    tasks: [{ id: 'MDF-1', title: 'Existing', status: 'blocked', humanQA: [{ q: 'Old question?', askedAt: '2026-01-01T00:00:00Z' }] }]
  }, 1000);
  hive.keyAgentTasks();
  assert.equal(toasts.length, 0);

  // Agent appends a new ask on disk (real current timestamp, pure humanQA edit).
  await sleep(20);
  const askedAt1 = new Date().toISOString();
  writeTasksJson(home, {
    ticket: { prefix: 'MDF', next: 2 },
    tasks: [
      {
        id: 'MDF-1',
        title: 'Existing',
        status: 'blocked',
        humanQA: [
          { q: 'Old question?', askedAt: '2026-01-01T00:00:00Z' },
          { q: '**Approve deploy to prod?** - `main`', askedAt: askedAt1 }
        ]
      }
    ]
  }, 4000);
  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);
  assert.equal(toasts[0].title, 'Ask Me · MDF-1');
  assert.equal(toasts[0].body, 'Approve deploy to prod?');

  // Repeating poll does not duplicate.
  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);

  // When the fake host.notify gate is off, no toast is recorded.
  setNotifications(false);
  await sleep(20);
  const askedAt2 = new Date().toISOString();
  writeTasksJson(home, {
    ticket: { prefix: 'MDF', next: 3 },
    tasks: [
      { id: 'MDF-1', title: 'Existing', status: 'blocked', humanQA: [{ q: 'Approve deploy to prod?', a: 'ok', askedAt: askedAt1 }] },
      { id: 'MDF-2', title: 'Muted', status: 'blocked', humanQA: [{ q: 'Should stay silent?', askedAt: askedAt2 }] }
    ]
  }, 7000);
  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);
});

test('HiveManager primes empty when tasks.json is absent at startup, then fires on first ask', (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-264-empty-'));
  const { host, toasts } = mkHost(home, { notifications: true });
  const hive = new HiveManager(host);
  t.after(() => removeHive(home, hive));

  // First tick before tasks.json exists primes empty.
  hive.keyAgentTasks();
  assert.equal(toasts.length, 0);

  // Agent creates tasks.json with a brand-new Ask Me card (even without askedAt).
  writeTasksJson(home, {
    tasks: [{ id: 'temp-1', title: 'First card', status: 'blocked', humanQA: [{ q: 'Which API key?' }] }]
  }, 2000);
  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);
  assert.match(toasts[0].title, /^Ask Me · /);
  assert.equal(toasts[0].body, 'Which API key?');
});

test('HiveManager notifies once on in-process addTask without double-firing on next router poll', async (t) => {
  const home = fs.mkdtempSync(path.join(os.tmpdir(), 'md-264-write-'));
  const { host, toasts } = mkHost(home, { notifications: true });
  const hive = new HiveManager(host);
  t.after(() => removeHive(home, hive));

  // Existing unkeyed card on disk before startup must NOT fire even when keyed.
  writeTasksJson(home, {
    tasks: [{ id: 'legacy-1', title: 'Existing', status: 'blocked', humanQA: [{ q: 'Already open', askedAt: '2026-01-01T00:00:00Z' }] }]
  }, 1000);

  await sleep(20);
  const askedAt = new Date().toISOString();
  await sleep(20);
  hive.addTask({
    id: 'new-card',
    title: 'New ask',
    status: 'blocked',
    humanQA: [{ q: 'Can I push this branch?', askedAt }]
  });
  assert.equal(toasts.length, 1);
  assert.equal(toasts[0].body, 'Can I push this branch?');

  // Next router tick sees the updated mtime and must not double-fire.
  hive.keyAgentTasks();
  assert.equal(toasts.length, 1);
});
