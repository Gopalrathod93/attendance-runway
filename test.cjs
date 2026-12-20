const assert = require("node:assert/strict");
const test = require("node:test");
const { plan } = require("./core.js");
test("exact target, recovery and rounded requirements", () => {
  const [a, b, c] = plan("A,18,25,15\nB,8,20,10\nC,0,0,3", 75);
  assert.equal(a.need, 12);
  assert.equal(a.recover, 3);
  assert.equal(b.canMiss, -5);
  assert.equal(c.need, 3);
});
test("impossible 100 percent and invalid counts", () => {
  assert.equal(plan("A,1,2,4", 100)[0].recover, Infinity);
  assert.throws(() => plan("A,3,2,0", 75));
});
