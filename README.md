# Actabref

**Documents, English · Português · Français (manual also in Lëtzebuergesch):** [Project brief](actabref-dec-2026.pdf) · [User manual](docs/actabref-manual-dec-2026.pdf) · [Quick guide](docs/actabref-quick-guide-dec-2026.pdf)

**Turns meeting notes into decisions, actions, risks and questions with deterministic rules, on your own device. Static PWA, 7 languages, no AI service involved.**

[![CI](https://github.com/lucianodias-eng-suncode/actabref/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/lucianodias-eng-suncode/actabref/actions/workflows/ci.yml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) ![PWA](https://img.shields.io/badge/PWA-installable%2C%20offline-5a0fc8) ![languages](https://img.shields.io/badge/languages-7-informational) ![Node.js](https://img.shields.io/badge/Node.js-not%20used-lightgrey)

**Live:** https://actabref.pages.dev/ · **Zip:** https://github.com/lucianodias-eng-suncode/actabref/releases/latest/download/actabref.zip

Verify the zip was built by this repository's CI: `gh attestation verify actabref.zip -R lucianodias-eng-suncode/actabref`

> Quick guide: [Markdown](docs/actabref-quick-guide.md)

**User guide:** [English](docs/USER-GUIDE.md)

## Overview

Notes get lost and owners and dates are forgotten; many teams cannot paste internal text into an online AI service.

Paste the text, get an extractive summary, decisions, actions with owner, date and priority, risks and questions; correct the type or owner of any item, then export Markdown or CSV. Long input is cut at 100,000 characters and the app says so. Nothing is uploaded.

## Architecture and stack

```mermaid
flowchart LR
  U["Browser"] --> UI["public/index.html + app.js"]
  UI --> E["public/engine.js (pure rules)"]
  U --> SW["sw.js offline cache"]
```

Static files only: HTML, Alpine.js (CSP build, self-hosted), Tailwind CSS built by the standalone binary. No Node.js, no server code, no analytics.

## Run and verify locally

```bash
git clone https://github.com/lucianodias-eng-suncode/actabref && cd actabref
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .
```

On Linux also run `python3 -m playwright install-deps chromium`. On Windows use `py` instead of `python3`. No account or API key is needed. Python 3.11 or newer.

| Claim | Evidence |
|---|---|
| Negated statements are not risks or decisions | [`tests/test_actabref.py`](tests/test_actabref.py): `test_negated_statements_are_not_risks_or_decisions` |
| E-mail, IBAN and international phones are masked | [`tests/test_actabref.py`](tests/test_actabref.py): `test_redaction_covers_accented_mail_iban_and_phone_formats` |
| Tax numbers, individuals and companies ([registry](docs/tax-ids.md)) | [`tests/test_actabref.py`](tests/test_actabref.py): `test_tax_numbers_are_masked_in_any_label_length_or_grouping` |
| Brazilian CPF and CNPJ (numeric and alphanumeric) are masked | [`tests/test_actabref.py`](tests/test_actabref.py): `test_brazilian_identifiers_are_masked` |
| Local phone numbers are masked, dates and amounts are not | [`tests/test_actabref.py`](tests/test_actabref.py): `test_local_phone_formats_are_masked_and_dates_are_not` |
| Indirect owners in Portuguese and French are found | [`tests/test_actabref.py`](tests/test_actabref.py): `test_indirect_owners_in_portuguese_and_french` |
| Items can be reclassified before export | [`tests/test_actabref.py`](tests/test_actabref.py): `test_items_can_be_reclassified_before_export` |
| Hostile and huge input stays inert and fast | [`tests/test_actabref.py`](tests/test_actabref.py): `test_hostile_and_huge_input_stays_inert_and_fast` |
| No third-party requests, clean console | `tests/common_browser.py`: `test_loads_without_errors_or_third_party_requests` |
| Strict CSP, no inline code | `tests/test_static.py`: `test_csp_is_strict`, `test_no_inline_script_or_style` |

## Security and privacy

- Strict Content Security Policy with Trusted Types, HSTS, no third-party requests, no cookies, no server-side code, no analytics (headers in `public/_headers`, checked by `tests/test_static.py`).
- Nothing is uploaded: text is analysed locally, and e-mail addresses, IBANs, tax numbers and phone numbers are masked.
- Vulnerability reports: see [SECURITY.md](SECURITY.md) and `public/.well-known/security.txt`.
- The release zip is attested by CI; see the verification command above.

## Quality

**Re-run the test yourself** (Google PageSpeed Insights, live site, current result): [mobile](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Factabref.pages.dev%2F&form_factor=mobile) · [desktop](https://pagespeed.web.dev/analysis?url=https%3A%2F%2Factabref.pages.dev%2F&form_factor=desktop)

**Live site result** (Google PageSpeed Insights, mobile, 18 December 2026, 16:52 Brasília time): Performance 100 · Accessibility 100 · Best practices 100 · SEO 100. Desktop (same report, 18 December 2026, 17:05 Brasília time): Performance 100 · Accessibility 100 · Best practices 100 · SEO 100.

Local lab run (Lighthouse 12.8.2) on 18 December 2026 against a local copy of `public/` served with gzip and long cache lifetimes (no CDN; Lighthouse default throttling):

| Preset | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS | Full report |
|---|---|---|---|---|---|---|---|---|
| Mobile | 99 | 100 | 100 | 100 | 1.5 s | 120 ms | 0 | [HTML](docs/quality/lighthouse-mobile-dec-2026.html) · [JSON](docs/quality/lighthouse-mobile-dec-2026.json) |
| Desktop | 100 | 100 | 100 | 100 | 0.4 s | 0 ms | 0 | [HTML](docs/quality/lighthouse-desktop-dec-2026.html) · [JSON](docs/quality/lighthouse-desktop-dec-2026.json) |

Scores vary between runs and differ from the live site, so the reports are dated evidence, not a guarantee; the re-test links above give a current figure. Method and commands: [docs/quality/README.md](docs/quality/README.md). The reports live in `docs/`, outside `public/`, so they are not published with the site.

## Supported platforms

CI: Linux, macOS and Windows with Chromium and WebKit, plus phone emulation (Pixel on Chromium, iPhone on WebKit). Emulation is not a real device: physical iPhone, iPad and Android devices have not been tested. Firefox is not tested. Offline behaviour is tested on Chromium.

## Limits

Rule-based analysis can miss or misclassify items. Masking covers e-mail addresses, IBANs, tax numbers listed in [docs/tax-ids.md](docs/tax-ids.md) (including Portuguese NIF and Brazilian CPF and CNPJ; no list is complete), international phone numbers and common national forms (Portugal, Brazil, Luxembourg mobile, France, Germany, Italy, Spain), plus long numbers on request. Other formats, names and addresses are not masked: review text before sharing. Luxembourgish and other translations have not been reviewed by native speakers.

## Publish on Cloudflare Pages

Connect this repository, leave the build command empty and set the output directory to `public`. Security headers come from `public/_headers`. Any static host works if it sends the same headers over HTTPS.

## Next steps

- Test on physical iPhone, iPad and Android devices (only emulation is covered today).
- Have native speakers review the Luxembourgish and other translations.
- Extend the masking rules to more tax-number formats ([registry](docs/tax-ids.md)); no list is complete.

## Project documentation

- [Architecture decisions](docs/adr/0001-key-architecture-decisions.md)
- [Contributing](CONTRIBUTING.md) and [Code of Conduct](CODE_OF_CONDUCT.md)
- [Quality reports (Lighthouse)](docs/quality/README.md)
- [Security policy](SECURITY.md)

## Purpose, privacy and contact

A free technology and educational project for the public benefit, open to dialogue and amicable resolution. See [LEGAL.md](LEGAL.md) and [SECURITY.md](SECURITY.md). Contact: contact@digitalprojects.dev

MIT License, (c) 2026 L.G.D. / SUN CODE .dev Solutions.
