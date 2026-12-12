import { inject } from "@vercel/analytics";

type Env = { PROD: boolean; MODE: string };
type Inject = (props: { mode: "production"; framework: string }) => void;

// Vercel Web Analytics counts visits to the deployed lab: cookieless, from
// the same origin (/_vercel/insights), so the lab's CSP needs no change.
// The dev server and the e2e build never load it.
export function tracks(env: Env): boolean {
  return env.PROD && env.MODE === "production";
}

export function startAnalytics(env: Env, start: Inject = inject): boolean {
  if (!tracks(env)) return false;
  start({ mode: "production", framework: "vite" });
  return true;
}
