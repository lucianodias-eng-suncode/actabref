# ADR 0001: Key architecture decisions

- Status: Accepted
- Date: 18 December 2026
- Scope: records decisions that are already present in the code, the tests and the CI of this repository on this date. It does not propose anything new.

## Context

Meeting notes often contain personal and financial identifiers. Turning them into decisions, actions, risks and questions should not require sending them to a service.

## Decisions

1. **Static files only, no server and no Node.js.** `public/` is served as is (Cloudflare Pages). `tools/build.py` and `tools/serve.py` are Python. No analytics, no cookies, no third-party requests (`test_loads_without_errors_or_third_party_requests`).
2. **Deterministic rules, no AI service.** The analysis runs in `public/engine.js` in the browser. Negated statements are not treated as risks or decisions, and indirect owners are recognised in French (English and French are the only supported languages) (tests in `tests/test_actabref.py`).
3. **Mask identifiers before showing or exporting.** E-mail addresses, IBANs, international and local phone numbers, tax numbers (registry in `docs/tax-ids.md`) and Brazilian CPF and CNPJ, numeric and alphanumeric, are replaced by placeholders such as `[email]` or `[CPF]`. Dates and amounts are not masked. No registry is complete.
4. **The user can reclassify items before export** (`test_items_can_be_reclassified_before_export`).
5. **Hostile or huge input must stay inert and fast** (`test_hostile_and_huge_input_stays_inert_and_fast`).
6. **Standalone Tailwind CLI with a verified binary.** `tools/build.py` downloads Tailwind 3.4.17 for the current platform and checks its SHA-256 against a table in the script before running it.
7. **Self-hosted Alpine.js, CSP build, with a strict policy.** `public/_headers` sets a Content Security Policy with `default-src 'none'`, Trusted Types (`require-trusted-types-for 'script'`), no `unsafe-inline` and no `unsafe-eval`. `tests/test_static.py` enforces it.
8. **Offline-first with a content-hashed cache.** `sw.js` precaches the shell, and `tools/build.py` stamps the cache name with a hash of `public/`. CI fails if the committed build does not match the sources.
9. **Test matrix.** Linux, macOS and Windows with Chromium and WebKit. Firefox and physical devices are not tested.
10. **Release by CI.** After green CI on a push, the `download` job archives `HEAD` as `actabref.zip` and attests its build provenance.

## Consequences

- Text stays on the device; masking rules are rule-based, so unlisted formats may not be masked.
- It does not replace a reviewer.
