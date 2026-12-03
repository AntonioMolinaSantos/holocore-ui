export type BrandName = "antonio-molina" | "jarvis";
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
}
export declare const TOKENS: Readonly<Record<BrandName, Brand>>;
export declare function brand(name: BrandName): Brand;
export declare function contrast(a: string, b: string): number;
