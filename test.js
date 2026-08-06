const test = require("node:test");
const assert = require("node:assert/strict");
const { shouldRevalidate } = require("./index.js");

test("static route uses cache", () => {
  assert.equal(shouldRevalidate("/about"), false);
});
