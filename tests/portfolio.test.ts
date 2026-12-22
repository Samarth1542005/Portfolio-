import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { projects, skills } from "../data/projects";
import {
  profile,
  socials,
  internship,
  services,
  enquiry,
} from "../data/profile";
test("case studies have unique paths, local previews and evidence for listed technologies", () => {
  assert.equal(new Set(projects.map((p) => p.slug)).size, projects.length);
  const tools = skills.flatMap((s) => s.items);
  for (const project of projects) {
    assert.match(project.slug, /^[a-z0-9-]+$/);
    assert.ok(existsSync("public" + project.image));
    assert.ok(project.imageAlt);
    for (const photo of project.photos) {
      assert.ok(existsSync("public" + photo.src));
      assert.ok(photo.alt && photo.label);
    }
    for (const tool of project.stack) assert.ok(tools.includes(tool), tool);
    assert.ok(project.architecture.length > 1);
  }
});
test("profile and project links use secure origins", () => {
  const links = [
    ...socials.map((s) => s.url),
    ...projects.flatMap((p) => [p.repo, p.demo]),
    ...internship.teams.map((t) => t.url),
  ];
  for (const url of links)
    if (url) assert.equal(new URL(url).protocol, "https:");
  for (const p of projects)
    assert.ok(p.repo.startsWith("https://github.com/" + profile.github + "/"));
});
test("public resume is packaged as a PDF", () => {
  const pdf = readFileSync("public" + profile.resume);
  assert.equal(pdf.subarray(0, 5).toString(), "%PDF-");
});

test("service selections lead to working examples and distinct project drafts", () => {
  const targets = new Set([
    ...projects.map((p) => "/projects/" + p.slug),
    "/#experience",
  ]);
  const drafts = services.map((service, index) => {
    assert.ok(targets.has(service.href));
    const email = new URL(enquiry(index));
    assert.equal(email.protocol, "mailto:");
    assert.equal(email.pathname, profile.email);
    assert.ok(email.searchParams.get("body")?.includes(service.question));
    return email.searchParams.get("subject");
  });
  assert.equal(new Set(drafts).size, services.length);
  assert.equal(new URL(enquiry(-1)).pathname, profile.email);
});
