# Workflow Comparison: Vague vs. Precise Prompting

## Setup
Both rounds built a user profile settings form in the same React project using react-hook-form and zod, each on its own branch from a clean `master`.

## Round 1: Vague Prompt
Prompt: "Build a user profile settings form." One sentence, no constraints.

The AI invented significant scope beyond what was asked: localStorage persistence, an avatar/profile preview panel, and extra fields (username, location, website, timezone, language, notification toggles) that were never requested. The code quality was actually decent — it used react-hook-form correctly, added aria-invalid on inputs, and wrapped errors in role="alert". But it shipped a real bug: the submit button renders `SavingΓÇª` instead of "Saving…" — a mangled ellipsis character that would go straight to production unnoticed. There were no tests, so nothing caught it.

## Round 2: Precise Prompt
Prompt specified exact fields, validation rules, accessibility requirements (aria-describedby linking each input to its error by id), controlled inputs via react-hook-form's Controller, and a verification step requiring written and passing tests.

The AI built a smaller, more focused component (176 lines vs. 242) with exactly the four requested fields. It correctly wired `aria-describedby` to each error message's id — Round 1 never did this despite having aria-invalid, meaning a screen reader user would know a field was invalid but never why. Round 2 also hit a real error during development (`export 'z' was not found in 'zod'`, an incorrect import), but because it was told to run tests and fix failures before finishing, it caught and fixed this itself. Round 1 had no equivalent safety net.

## Correctness
Round 2 matched the spec exactly; Round 1 over-built and under-specified accessibility wiring. Round 2's test suite (4 tests: invalid email, short name, weak password, valid submit) all passed after the AI's self-fix.

## Accessibility
Round 1: aria-invalid present, but no aria-describedby — error messages exist visually but aren't announced to screen readers as the reason for invalidity.
Round 2: every error has a stable id, referenced via aria-describedby on its input, exactly as specified.

## Edge Cases
Both handled empty-field and format validation. Round 2's password rule (optional field, but min 8 chars + a number if filled) was explicitly specified and tested; Round 1 didn't have a password field at all since it wasn't part of the vague prompt's implied scope.

## Review Effort
Round 1 looked more "finished" at a glance (styled preview card, more polish) but needed a closer read to catch the encoding bug and missing aria-describedby — the kind of thing that's easy to miss without tests. Round 2 required more upfront prompt-writing effort, but the review itself was faster and higher-confidence because the tests did a first pass of verification before I even looked at the code.

## Takeaway
The lesson isn't "vague prompts produce bad code" — Round 1's code was reasonably clean. It's that without constraints and a verification step, mistakes and scope creep pass through unnoticed. Round 2 took more time to prompt but less time to trust.