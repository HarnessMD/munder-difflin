'use strict';

// Who an ASK ME answer or decline is delivered to. A card without a `from`
// falls back to its assignee; when that is a temp, the temp may be on another
// part of the card, and the answer was lost when it was archived (#919). The
// temp still gets it, and the orchestrator gets a copy that says who has it.

const test = require('node:test');
const assert = require('node:assert/strict');
const Module = require('node:module');
const loadTs = require('./load-ts.cjs');

const { answerRecipient } = loadTs('src/shared/askMeBadge.ts');

// askMeActions takes one function from TasksKanban.tsx, which is React; it is
// the shared openQuestion, so the shared one stands in for it.
const load = Module._load;
Module._load = function (request, ...rest) {
  return request === './TasksKanban' ? loadTs('src/shared/humanAsk.ts') : load.call(this, request, ...rest);
};
const { answerOpenQuestion, declineOpenQuestion } = loadTs('src/renderer/src/components/askMeActions.ts');
Module._load = load;

const roster = {
  godId: 'god',
  agents: {
    god: { name: 'Michael' },
    'worker-ab12': { name: 'Oscar' },
    'oscar-9z': { name: 'Oscar' },
    'worker-cd34': { name: 'Kevin' },
    'pam-1f3c': { name: 'Pam' }
  }
};

const card = (assignee, from) => ({ id: 'V53-1', title: 'Login', assignee, humanQA: [{ q: 'Which one?', ...(from ? { from } : {}) }] });

/** Run `act` on a floor that records what is sent; `refuse` is a recipient whose
 *  notice fails: the send throws or, with `says`, returns that it was not sent. */
async function sent(act, refuse, says) {
  const out = [];
  const before = globalThis.window;
  const error = console.error;
  console.error = () => {};
  globalThis.window = {
    cth: {
      hiveRegistry: async () => roster,
      hiveAnswerQuestion: async () => ({ ok: true }),
      hiveSend: async (msg) => {
        if (msg.to === refuse) {
          if (says) return { ok: false, error: 'refused' };
          throw new Error('refused');
        }
        out.push(msg);
        return { ok: true };
      }
    }
  };
  try { assert.equal(await act(), 'sent'); }
  finally { globalThis.window = before; console.error = error; }
  return out;
}

const ways = {
  answer: (task) => answerOpenQuestion(task, 'the first'),
  decline: (task) => declineOpenQuestion(task, 'not needed')
};

for (const [way, act] of Object.entries(ways)) {
  test(`${way}: no \`from\` and a temp as assignee goes to the temp, with a copy to god`, async () => {
    const [own, copy, ...more] = await sent(() => act(card('worker-ab12')));
    assert.equal(own.to, 'worker-ab12');
    assert.equal(copy?.to, 'god');
    assert.equal(copy.subject, own.subject);
    assert.match(copy.body, /Also sent to worker-ab12, the temp on this card; act on it only if that temp ends without doing so\.$/);
    assert.doesNotMatch(own.body, /Also sent to/);
    assert.deepEqual(more, []);
  });

  test(`${way}: a \`from\` that names a live temp goes to that temp alone`, async () => {
    const msgs = await sent(() => act(card('worker-ab12', 'worker-ab12')));
    assert.deepEqual(msgs.map((m) => m.to), ['worker-ab12']);
  });

  test(`${way}: a lasting agent, god or an agent that is gone gets no second notice`, async () => {
    for (const [task, to] of [[card('pam-1f3c'), 'pam-1f3c'], [card('worker-ab12', 'god'), 'god'], [card(''), 'god'], [card('worker-gone'), 'god']]) {
      const msgs = await sent(() => act(task));
      assert.deepEqual(msgs.map((m) => m.to), [to]);
    }
  });

  test(`${way}: when the notice to the temp fails, god gets the plain notice, to act on`, async () => {
    const [plain] = await sent(() => act(card('')));
    for (const says of [false, true]) {
      const msgs = await sent(() => act(card('worker-ab12')), 'worker-ab12', says);
      assert.deepEqual(msgs, [plain]);
    }
  });

  test(`${way}: a copy to god that fails does not change what the temp gets`, async () => {
    const msgs = await sent(() => act(card('worker-ab12')), 'god');
    assert.deepEqual(msgs.map((m) => m.to), ['worker-ab12']);
    assert.doesNotMatch(msgs[0].body, /Also sent to/);
  });
}

test('an earlier, answered entry\'s `from` does not count as the open one\'s', async () => {
  const task = { ...card('worker-ab12'), humanQA: [{ q: 'Before?', a: 'yes', from: 'worker-ab12' }, { q: 'Now?' }] };
  const msgs = await sent(() => ways.answer(task));
  assert.deepEqual(msgs.map((m) => m.to), ['worker-ab12', 'god']);
});

test('no `from` and a name a temp and a lasting agent share: the lasting agent, without a copy', async () => {
  assert.equal(answerRecipient(card('Oscar'), roster), 'oscar-9z');
  const msgs = await sent(() => ways.answer(card('Oscar')));
  assert.deepEqual(msgs.map((m) => m.to), ['oscar-9z']);
});

test('no `from` and a name only a temp has: that temp', () => {
  assert.equal(answerRecipient(card('Kevin'), roster), 'worker-cd34');
});

test('an id is exact, whoever shares the name', () => {
  assert.equal(answerRecipient(card('worker-ab12'), roster), 'worker-ab12');
  assert.equal(answerRecipient(card('oscar-9z'), roster), 'oscar-9z');
});

test('a `from` that names an agent by name is matched as before', () => {
  assert.equal(answerRecipient(card('pam-1f3c', 'Kevin'), roster), 'worker-cd34');
  assert.equal(answerRecipient(card('pam-1f3c', 'Oscar'), roster), 'worker-ab12');
});

test('a roster that could not be read sends the answer to god', () => {
  assert.equal(answerRecipient(card('pam-1f3c'), null), 'god');
  assert.equal(answerRecipient(card('pam-1f3c', 'worker-ab12'), null), 'god');
});
