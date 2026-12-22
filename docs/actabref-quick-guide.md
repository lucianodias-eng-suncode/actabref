# Actabref (Web App / Cloudflare Pages)

## English

Practical, didactic summary with direct analogies and the essential commands to run it.

**Actabref (Web App / Cloudflare Pages)**

Web app to summarize minutes and briefings.

Quick analogy: Magic summary notebook.

Live site: https://actabref.pages.dev
Repository: https://github.com/lucianodias-eng-suncode/actabref

### What it does / Purpose

The name suggests "minutes and briefings" (Acta + Bref). It is a web app hosted on Cloudflare Pages that turns meeting notes into a summary, decisions, actions with owner, date and priority, risks and questions, quickly and without bureaucracy. It uses fixed rules on your own device (no AI service involved), lets you correct any item, exports Markdown or CSV, and nothing is uploaded. It is delivered at static-page speed from the cloud.

### Simple analogy

It is a magic summary notebook. Instead of reading 10 pages of a long conversation to remember what was agreed, it keeps everything tidy on a single sheet with the main points of what needs to be done.

### How to run / Where and commands

- **Where:** In the browser (already live at https://actabref.pages.dev) or locally on your computer. Static files only: Node.js is not needed.
- **Commands:**

```bash
git clone https://github.com/lucianodias-eng-suncode/actabref
cd actabref
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # run the tests
python3 tools/serve.py 8080                  # open the app locally (http://localhost:8080)
# Publishing is automatic on every push to main (Cloudflare Pages is connected to GitHub).
# Manual publish, only if you do not use the automatic Git deploy:
npx wrangler pages deploy public
```
