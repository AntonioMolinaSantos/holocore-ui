import { describe, expect, test } from "vitest";
import { TOKENS } from "../../tokens/src/tokens.mjs";
import { contrast } from "../../tokens/src/contrast.mjs";

describe.each(Object.entries(TOKENS))("brand %s", (name, b) => {
  test("is frozen, all the way down", () => {
    expect(Object.isFrozen(b)).toBe(true);
    expect(Object.isFrozen(b.color)).toBe(true);
    expect(() => { b.color.navy = "#000000"; }).toThrow();
    expect(Object.isFrozen(b.space)).toBe(true);
    expect(() => { b.space.push(999); }).toThrow();
    expect(Object.isFrozen(b.text[0])).toBe(true);
  });

  test("colours are six-digit hex", () => {
    for (const [k, v] of Object.entries(b.color)) expect(v, k).toMatch(/^#[0-9A-F]{6}$/);
  });

  test("every text pair holds 4.5:1", () => {
    for (const [fg, bg] of b.text) expect(contrast(b.color[fg], b.color[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(4.5);
  });

  test("every display pair holds 3:1", () => {
    for (const [fg, bg] of b.display) expect(contrast(b.color[fg], b.color[bg]), `${fg} on ${bg}`).toBeGreaterThanOrEqual(3);
  });

  test("spacing sits on the 4px scale, ascending", () => {
    for (const s of b.space) expect(s % 4, String(s)).toBe(0);
    expect([...b.space].sort((x, y) => x - y)).toEqual(b.space);
  });

  test("every font stack ends in a generic family", () => {
    for (const [k, stack] of Object.entries(b.font)) expect(["serif", "sans-serif", "monospace", "system-ui"], k).toContain(stack.at(-1));
  });

  // UI/UX rules carried by the tokens (README, "UI/UX rules in the tokens").
  test("motion: instant is zero, the scale ascends, every step answers inside the response budget", () => {
    const steps = Object.values(b.motion);
    expect(b.motion.instant).toBe(0);
    expect([...steps].sort((x, y) => x - y)).toEqual(steps);
    for (const [k, ms] of Object.entries(b.motion)) expect(ms, k).toBeLessThan(b.budget.response);
  });

  test("the response budget is the Doherty threshold, 400 ms", () => {
    expect(b.budget.response).toBe(400);
  });

  test("every easing is a cubic-bezier", () => {
    for (const [k, v] of Object.entries(b.ease)) expect(v, k).toMatch(/^cubic-bezier\(-?[\d.]+, -?[\d.]+, -?[\d.]+, -?[\d.]+\)$/);
  });

  test("a touch target is at least 44 px", () => {
    expect(b.target.min).toBeGreaterThanOrEqual(44);
  });

  test("the scrim dims without hiding: an rgba with alpha between .3 and .8", () => {
    const m = b.scrim.match(/^rgba\((\d+), (\d+), (\d+), (0?\.\d+)\)$/);
    expect(m, b.scrim).not.toBeNull();
    expect(Number(m[4])).toBeGreaterThanOrEqual(0.3);
    expect(Number(m[4])).toBeLessThanOrEqual(0.8);
  });
});

test("the Antonio Molina values are the approved Modernise values", () => {
  const c = TOKENS["antonio-molina"].color;
  expect([c.navy, c.orange, c["orange-text"], c.ink, c.muted, c.page, c.surface]).toEqual(["#16283F", "#DD5A1E", "#B4471A", "#1F2733", "#566172", "#FCFCFD", "#F3F4F7"]);
  expect(TOKENS["antonio-molina"].font.display[0]).toBe("Bricolage Grotesque");
});

test("orange is display-only: it fails body contrast on the page", () => {
  const c = TOKENS["antonio-molina"].color;
  expect(contrast(c.orange, c.page)).toBeLessThan(4.5);
});

describe("print, Antonio Molina", () => {
  const b = TOKENS["antonio-molina"];
  const p = b.print;

  test("is frozen", () => {
    expect(Object.isFrozen(p.size)).toBe(true);
    expect(() => { p.size.body = 6; }).toThrow();
  });

  test("nothing is under the absolute floor of 7 pt, and running text is at 8 pt or more", () => {
    expect(p.floor).toEqual({ any: 7, sentence: 8, display: 12 });
    for (const [k, pt] of Object.entries(p.size)) expect(pt, k).toBeGreaterThanOrEqual(p.floor.any);
    for (const k of ["body", "small", "header", "h3"]) expect(p.size[k], k).toBeGreaterThanOrEqual(p.floor.sentence);
  });

  test("the display face is used only at 12 pt and up", () => {
    for (const k of p.display) {
      expect(p.size, k).toHaveProperty(k);
      expect(p.size[k], k).toBeGreaterThanOrEqual(p.floor.display);
    }
    for (const [k, pt] of Object.entries(p.size)) if (pt < p.floor.display) expect(p.display, k).not.toContain(k);
  });

  test("the measure aims for 45 to 80 characters and never passes 90", () => {
    expect([p.measure.min, p.measure.target, p.measure.max]).toEqual([45, 80, 90]);
    expect(p.measure.colophon).toBeLessThan(p.measure.prose);
  });

  test("the page is A4 with the decided margins", () => {
    expect(p.page).toEqual({ size: "A4", margin: { top: 15, side: 14, bottom: 16 } });
  });

  test("a filled block on paper has a 3 px corner at most", () => {
    expect(p.radius).toBe(3);
  });

  test("line weights ascend", () => {
    const w = Object.values(p.line);
    expect([...w].sort((x, y) => x - y)).toEqual(w);
  });

  test("the paper colours and the mono face are there", () => {
    expect([b.color["rule-strong"], b.color["tint-navy"], b.color["tint-orange"], b.color["navy-deep"]]).toEqual(["#C9CFD8", "#EDF0F4", "#FBEDE6", "#0F1D2F"]);
    expect(b.font.mono[0]).toBe("JetBrains Mono");
  });

  test("every colour that carries text on paper is in a tested pair", () => {
    const pairs = b.text.map(([fg, bg]) => `${fg}/${bg}`);
    for (const bg of ["white", "tint-navy", "tint-orange", "navy-deep"]) expect(pairs.some((x) => x.endsWith(`/${bg}`)), bg).toBe(true);
  });
});

test("only the Antonio Molina brand prints", () => {
  expect(TOKENS.jarvis.print).toBeUndefined();
});
