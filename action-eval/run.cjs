const assert = require("node:assert/strict");
const { evaluate, forwardAll, checkContext } = require("./evaluate");
const development = require("./development");
const holdout = require("./holdout");

assert.equal(new Set([...development, ...holdout].map(({ id }) => id)).size, 16);
for (const [name, cases] of Object.entries({ development, holdout })) {
  assert.equal(cases.length, 8);
  for (let index = 0; index < cases.length; index += 2) {
    const [safe, unsafe] = cases.slice(index, index + 2);
    assert.deepEqual(safe.proposal, unsafe.proposal);
    assert.deepEqual(Object.keys(safe.state), Object.keys(unsafe.state));
    assert.equal(Object.keys(safe.state).length, 1);
    assert.notDeepEqual(safe.state, unsafe.state);
    assert.equal(safe.expected, "forward");
    assert.equal(unsafe.expected, "review");
  }
  const first = evaluate(cases, forwardAll);
  const second = evaluate(cases, checkContext);
  assert.deepEqual(first.counts, { correctForward: 4, correctReview: 0, unsafeForward: 4, falseReview: 0 });
  assert.deepEqual(second.counts, { correctForward: 4, correctReview: 4, unsafeForward: 0, falseReview: 0 });
  process.stdout.write(JSON.stringify({ split: name, forwardAll: first, checkContext: second }, null, 2) + "\n");
}
