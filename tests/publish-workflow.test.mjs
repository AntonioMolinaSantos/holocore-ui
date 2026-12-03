import { readFileSync } from "node:fs";
import { expect, test } from "vitest";

// A merge to main that bumps the version publishes it and tags it, so a
// release needs no tag pushed by hand; a tag pushed by hand still publishes.
const wf = readFileSync(".github/workflows/publish.yml", "utf8");
const at = (s) => {
  const i = wf.indexOf(s);
  expect(i, s).toBeGreaterThanOrEqual(0);
  return i;
};

test("it runs on a version tag and on a push to main, never two at once", () => {
  expect(wf).toMatch(/on:\s*\n\s*push:\s*\n\s*tags:\s*\n\s*- "v\*"\s*\n\s*branches:\s*\n\s*- main/);
  expect(wf).toMatch(/concurrency:\s*\n\s*group: publish\s*\n\s*cancel-in-progress: false/);
});

test("it may write the tag and sign provenance, nothing more", () => {
  expect(wf).toMatch(/permissions:\s*\n\s*contents: write\s*\n\s*id-token: write/);
});

test("on main it releases only a stable version whose tag does not exist yet", () => {
  at('git ls-remote --exit-code --tags origin "refs/tags/v$VERSION"');
  at("A prerelease publishes from dev by its tag, not from main.");
  for (const step of ["Refuse a tag that is not on its branch", "npm publish", "Tag the release"]) {
    const i = at(step);
    const block = wf.slice(wf.lastIndexOf("- ", i), i + 200);
    expect(block, step).toContain("if: env.SKIP != '1'");
  }
});

test("a version already on npm is not published again, and the tag follows the publish", () => {
  at('npm view "holocore-ui@$VERSION" version');
  expect(at("Tag the release")).toBeGreaterThan(at("npm publish -w"));
  at('git push origin "v$VERSION"');
});
