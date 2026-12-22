# actabref: User guide

## Who it is for

Anyone who wants decisions and actions out of meeting notes without sending them anywhere.

## Get it

Download [actabref.zip](https://github.com/lucianodias-eng-suncode/actabref/releases/latest/download/actabref.zip) and unzip it.

## 1. Use it online

Open https://actabref.pages.dev/ . It can be installed and works offline after the first visit.

## 2. Or run it on your computer

In the unzipped folder, then open http://127.0.0.1:8080.

```bash
python3 -m http.server 8080 --bind 127.0.0.1 -d public
```

## 3. Work

Paste your notes, run the analysis, correct any item, then export Markdown or CSV.

## Good to know

- Deterministic rules can miss or misread items: review the result.
- Input is cut at 100,000 characters and the app says so.

## Help

Open an issue in this repository or write to contact@digitalprojects.dev.
