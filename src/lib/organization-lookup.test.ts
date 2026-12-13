import { describe, test } from "node:test";
import { strict as assert } from "node:assert";
import { lookupOrganizations } from "./organization-lookup";

const rows = [
  { name: "Telesom", website: "telesom.com", trust_score: 91 },
  { name: "Salaam Bank", website: "https://www.salaambank.com", trust_score: 77 },
];

describe("stored organization lookup", () => {
  test("name lookup preserves the actual stored score", () => {
    assert.deepEqual(lookupOrganizations(rows, " TELESOM "), [rows[0]]);
    assert.equal(lookupOrganizations(rows, "telesom")[0]?.trust_score, 91);
  });
  test("website lookup matches normalized exact hosts", () => {
    assert.deepEqual(lookupOrganizations(rows, "https://www.telesom.com/about"), [rows[0]]);
    assert.deepEqual(lookupOrganizations(rows, "salaambank.com"), [rows[1]]);
    assert.deepEqual(lookupOrganizations(rows, "telesom.com.other.test"), []);
  });
  test("unknown or empty input never creates a synthetic result", () => {
    assert.deepEqual(lookupOrganizations(rows, "unknown business"), []);
    assert.deepEqual(lookupOrganizations(rows, "  "), []);
  });
});