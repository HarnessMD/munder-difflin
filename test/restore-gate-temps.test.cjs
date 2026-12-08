'use strict';

// A temp is never restored at launch (owner, 8 Dec 2026: about twenty figures
// standing in the middle aisle of the floor with six agents live). Main forgets
// every temp when the app quits, so a temp started again is a card nothing will
// ever release; the restore gate retires it to the archived list instead.

const test = require('node:test');
const assert = require('node:assert/strict');
const loadTs = require('./load-ts.cjs');

const { splitRestorable, retireRestorableLists } = loadTs('src/renderer/src/hooks/restoreGate.ts');

const ids = (list) => list.map((a) => a.id);
const agent = (id) => ({ id, name: id });

test('a temp retires even when main names no ended agents', () => {
  const { restore, retire } = splitRestorable([agent('creed-mw2hgeoe'), agent('worker-r473'), agent('pam-mxbqq2ie')], []);
  assert.deepEqual(ids(restore), ['creed-mw2hgeoe', 'pam-mxbqq2ie']);
  assert.deepEqual(ids(retire), ['worker-r473']);
});

test('many temps from earlier launches all retire, the team keeps its order', () => {
  const temps = Array.from({ length: 18 }, (_, i) => agent(`worker-job-${i}`));
  const team = [agent('kelly-mwujusqg'), ...temps.slice(0, 9), agent('darryl-mxbqjxns'), ...temps.slice(9)];
  const { restore, retire } = splitRestorable(team, []);
  assert.deepEqual(ids(restore), ['kelly-mwujusqg', 'darryl-mxbqjxns']);
  assert.deepEqual(ids(retire), ids(temps));
});

test('an ended agent and a temp retire together, in roster order', () => {
  const { restore, retire } = splitRestorable(
    [agent('worker-a'), agent('grok-mu1dnzz3'), agent('kelly-mwujusqg')],
    ['grok-mu1dnzz3']
  );
  assert.deepEqual(ids(restore), ['kelly-mwujusqg']);
  assert.deepEqual(ids(retire), ['worker-a', 'grok-mu1dnzz3']);
});

test('a person\'s agent whose name starts like a temp\'s is not one', () => {
  // namedAgentId puts agent- in front of such a name, so the prefix stays a temp's alone.
  const { restore, retire } = splitRestorable([agent('agent-worker-bee-mx1')], []);
  assert.deepEqual(ids(restore), ['agent-worker-bee-mx1']);
  assert.deepEqual(retire, []);
});

test('no restorable agents: nothing to split', () => {
  assert.deepEqual(splitRestorable([], []), { restore: [], retire: [] });
});

test('a retired temp moves onto the archived list, not off the roster', () => {
  const restorable = [agent('kelly-mwujusqg'), agent('worker-r473')];
  const { retire } = splitRestorable(restorable, []);
  const lists = retireRestorableLists(restorable, [], ids(retire), (a) => ({ ...a, archived: true }));
  assert.deepEqual(ids(lists.restorable), ['kelly-mwujusqg']);
  assert.deepEqual(lists.archived, [{ id: 'worker-r473', name: 'worker-r473', archived: true }]);
});
