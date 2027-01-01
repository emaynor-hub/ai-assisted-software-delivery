// Standalone portfolio exercise. No application code, contacts or database access.
const test = require('node:test');
const assert = require('node:assert/strict');

function start(leaders) {
  const available = new Set(Array.from({length: 16}, (_, i) => i + 1));
  const teams = leaders.map(team => [...team]);
  for (const id of teams.flat()) {
    if (!available.delete(id)) throw Error('Duplicate or unknown leader');
  }
  let turn = 0;
  function clock() {
    if (!available.size) return null;
    const next = [0, 1, 1, 0][turn % 4];
    return teams[next].length === 8 ? 1 - next : next;
  }
  function pick(id) {
    if (!available.has(id)) throw Error('Unavailable');
    const team = clock();
    available.delete(id);
    teams[team].push(id);
    turn++;
  }
  return {teams, available, clock, pick};
}

for (const [leaders, count] of [
  [[[1, 2], [3, 4]], 12],
  [[[1], [3]], 14],
  [[[1, 2], [3]], 13]
]) {
  test(count + ' picks finish with two complete teams', () => {
    const draft = start(leaders);
    assert.equal(draft.available.size, count);
    for (const id of leaders.flat()) assert.throws(() => draft.pick(id), /Unavailable/);
    const order = [];
    for (const id of [...draft.available]) {
      order.push(draft.clock());
      draft.pick(id);
      assert.throws(() => draft.pick(id), /Unavailable/);
    }
    assert.deepEqual(order.slice(0, 4), [0, 1, 1, 0]);
    assert.deepEqual(draft.teams.map(t => t.length), [8, 8]);
    assert.equal(new Set(draft.teams.flat()).size, 16);
    assert.equal(draft.clock(), null);
  });
}

function deferred() {
  let finish;
  const wait = new Promise(resolve => { finish = resolve; });
  return {wait, finish};
}

test('a second refresh cannot spoil a pending reveal', async () => {
  const photo = deferred(), reveal = deferred();
  const events = [];
  let busy = false;
  async function refresh() {
    if (busy) return;
    busy = true;
    try {
      await photo.wait;
      events.push('reveal');
      await reveal.wait;
      events.push('update roster, count and clock');
    } finally {
      busy = false;
    }
  }
  const pending = refresh();
  await refresh();
  assert.deepEqual(events, []);
  photo.finish();
  await refresh();
  assert.deepEqual(events, ['reveal']);
  reveal.finish();
  await pending;
  assert.deepEqual(events, ['reveal', 'update roster, count and clock']);
});
