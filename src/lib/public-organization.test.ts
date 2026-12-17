import assert from "node:assert/strict";
import test from "node:test";
import { parsePublicOrganizations } from "./public-organization";
import { profileEvidence } from "./score-evidence";

const storedRecord = {
  id: "44722dd6-45e9-4c1e-9eb8-0fa746cece02",
  slug: "telesom",
  name: "Telesom",
  category: "Telecom",
  city: "Hargeisa",
  country: "Somaliland",
  bio_so: "Sharaxaad",
  bio_en: "Description",
  logo_url: "https://example.com/logo.png",
  brand_color: "#d4a849",
  website: "telesom.com",
  verification_status: "verified",
  trust_score: 90,
  completeness: 100,
  featured: true,
  created_at: "2026-05-20T20:17:39.048157+00:00",
  updated_at: "2026-05-20T20:17:39.048157+00:00",
  has_phone: true,
  has_whatsapp: true,
  has_email: true,
  has_address: true,
};

test("public organizations omit private values but retain presence-only evidence", () => {
  const [organization] = parsePublicOrganizations([{
    ...storedRecord,
    phone: "+252634000002",
    whatsapp: "252634000002",
    email: "private@example.com",
    address: "Private street",
    socials: { facebook: "https://example.com/private" },
    owner_client_id: "private-browser-id",
  }]);

  assert.ok(organization);
  assert.equal(organization.phone, null);
  assert.equal(organization.whatsapp, null);
  assert.equal(organization.email, null);
  assert.equal(organization.address, null);
  assert.deepEqual(organization.socials, {});
  assert.equal(organization.owner_client_id, null);
  assert.deepEqual(organization.private_fields, {
    phone: true,
    whatsapp: true,
    email: true,
    address: true,
  });
  assert.equal(profileEvidence(organization).filled, 11);
  assert.equal(profileEvidence(organization).calculatedScore, 90);
  assert.doesNotMatch(
    JSON.stringify(organization),
    /252634000002|private@example\.com|Private street|private-browser-id/,
  );
});
