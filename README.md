# Actabref

[![CI](https://github.com/lucianodias-eng-suncode/actabref/actions/workflows/ci.yml/badge.svg)](https://github.com/lucianodias-eng-suncode/actabref/actions/workflows/ci.yml)

Turns meeting notes into decisions, actions, risks and questions with deterministic rules, on your own device.

**Live:** https://actabref.pages.dev/ · **Zip:** https://github.com/lucianodias-eng-suncode/actabref/releases/latest/download/actabref.zip · **Brief:** [actabref-dec-2026.pdf](actabref-dec-2026.pdf) · **Manual FR/EN/LB:** [docs/actabref-manual-fr-en-lb-dec-2026.pdf](docs/actabref-manual-fr-en-lb-dec-2026.pdf)

Verify the zip was built by this repository's CI: `gh attestation verify actabref.zip -R lucianodias-eng-suncode/actabref`

## The problem

Notes get lost and owners and dates are forgotten; many teams cannot paste internal text into an online AI service.

Paste the text, get an extractive summary, decisions, actions with owner, date and priority, risks and questions; export Markdown or CSV. Nothing is uploaded.

## Verify in two minutes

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
| Hostile and huge input stays inert and fast | [`tests/test_actabref.py`](tests/test_actabref.py): `test_hostile_and_huge_input_stays_inert_and_fast` |
| No third-party requests, clean console | `tests/common_browser.py`: `test_loads_without_errors_or_third_party_requests` |
| Strict CSP, no inline code | `tests/test_static.py`: `test_csp_is_strict`, `test_no_inline_script_or_style` |

## How it works

```mermaid
flowchart LR
  U["Browser"] --> UI["public/index.html + app.js"]
  UI --> E["public/engine.js (pure rules)"]
  U --> SW["sw.js offline cache"]
```

Static files only: HTML, Alpine.js (CSP build, self-hosted), Tailwind CSS built by the standalone binary. No Node.js, no server code, no analytics.

## Publish on Cloudflare Pages

Connect this repository, leave the build command empty and set the output directory to `public`. Security headers come from `public/_headers`. Any static host works if it sends the same headers over HTTPS.

## Supported platforms

CI: Linux, macOS and Windows with Chromium, Firefox and WebKit, plus phone emulation (Pixel on Chromium, iPhone on WebKit). Emulation is not a real device: physical iPhone, iPad and Android devices have not been tested. Offline behaviour is tested on Chromium.

## Limits

Rule-based analysis can miss or misclassify items. Masking covers e-mail addresses, IBANs and phone numbers in international or (area code) form; review text before sharing. Luxembourgish and other translations have not been reviewed by native speakers.

## Purpose, privacy and contact

A free technology and educational project for the public benefit, open to dialogue and amicable resolution. See [LEGAL.md](LEGAL.md) and [SECURITY.md](SECURITY.md). Contact: contact@digitalprojects.dev

MIT License, (c) 2026 L.G.D. / SUN CODE .dev Solutions.
