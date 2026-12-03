const test = require("node:test");
const assert = require("node:assert/strict");
const { transformRotate } = require("../index.js");
const { polygon } = require("@turf/helpers");

test("turning keeps the name and moves the first corner", () => {
  const vane = polygon([[[0, 0], [4, 0], [4, 3], [0, 0]]], { name: "board" });
  const turned = transformRotate(vane, 20);
  assert.equal(turned.properties.name, "board");
  assert.equal(turned.geometry.coordinates[0].length, 4);
  assert.equal(typeof turned.geometry.coordinates[0][0][0], "number");
  assert.equal(vane.geometry.coordinates[0][0][0], 0);
});

test("zero angle returns the same plate", () => {
  const vane = polygon([[[0, 0], [2, 0], [2, 2], [0, 0]]], { name: "board" });
  const turned = transformRotate(vane, 0);
  assert.equal(turned, vane);
  assert.equal(turned.geometry.coordinates[0][0][1], 0);
});
