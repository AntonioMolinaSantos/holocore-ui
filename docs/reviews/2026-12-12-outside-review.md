# Outside review request, 12 December 2026

Astra (Codex) is asked for a whole-repository review of `holocore-ui`, not only this diff.
This file exists only so the request has a pull request to live on; the pull
request closes unmerged once the findings are filed.

Look at the whole repository and report, prioritised P1, P2, P3, each with
file and line:

1. Correctness defects, including untested ones.
2. Security exposures.
3. Documentation that contradicts the code, or claims the code does not back.
4. Missing or weak tests on behaviour that matters.
5. Performance and bundle size: does the 4.5 kB zero-dependency 2D claim hold?
6. Package hygiene: exports, types, the React wrapper, what npm actually ships.
7. Accessibility and reduced motion.
8. The README and the lab: links, examples and API that a new user would copy.

Reply in one pull request comment. Do not push code. No em dashes.
