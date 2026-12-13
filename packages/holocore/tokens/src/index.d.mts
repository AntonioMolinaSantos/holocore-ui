export type BrandName = "antonio-molina" | "jarvis";
/** Documents on paper. Sizes in pt, measure widths and page margins in mm, lines in px. */
export interface Print {
  readonly size: Readonly<Record<string, number>>;
  /** Keys of size set in the display face; each at floor.display or more. */
  readonly display: readonly string[];
  /** any: nothing smaller; sentence: no sentence smaller; display: the display face never smaller. */
  readonly floor: Readonly<{ any: number; sentence: number; display: number }>;
  readonly leading: Readonly<Record<string, number>>;
  /** min, target, max in characters per line; prose and colophon widths in mm. */
  readonly measure: Readonly<{ min: number; target: number; max: number; prose: number; colophon: number }>;
  readonly line: Readonly<Record<string, number>>;
  /** Corner of a filled block on paper, in px. */
  readonly radius: number;
  readonly page: Readonly<{ size: "A4"; margin: Readonly<{ top: number; side: number; bottom: number }> }>;
}
export interface Brand {
  readonly color: Readonly<Record<string, string>>;
  readonly font: Readonly<Record<string, readonly string[]>>;
  readonly weight: Readonly<Record<string, readonly number[]>>;
  readonly size: Readonly<Record<string, number>>;
  readonly space: readonly number[];
  readonly radius: Readonly<Record<string, number>>;
  readonly shadow: Readonly<Record<string, string>>;
  readonly text: readonly (readonly [string, string])[];
  readonly display: readonly (readonly [string, string])[];
  /** Durations in ms, ascending from instant (0); all 0ms in CSS under reduced motion. */
  readonly motion: Readonly<{ instant: number; fast: number; base: number; slow: number }>;
  readonly ease: Readonly<{ standard: string; emphasis: string }>;
  /** Minimum touch target in px. */
  readonly target: Readonly<{ min: number }>;
  /** Overlay behind a dialog or sheet, so the focus is staged. */
  readonly scrim: string;
  /** Response budget in ms: past it, show a loading state or update optimistically. */
  readonly budget: Readonly<{ response: number }>;
  /** Print values, for brands that print (antonio-molina). */
  readonly print?: Print;
}
export declare const TOKENS: Readonly<Record<BrandName, Brand>>;
export declare function brand(name: BrandName): Brand;
export declare function contrast(a: string, b: string): number;
