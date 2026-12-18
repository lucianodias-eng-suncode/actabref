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

---

## Français

Résumé pratique et didactique, avec des analogies directes et les commandes essentielles pour le lancer.

**Actabref (Web App / Cloudflare Pages)**

Application web pour résumer procès-verbaux et briefings.

Analogie rapide : Le carnet magique de résumés.

Site en ligne: https://actabref.pages.dev
Dépôt: https://github.com/lucianodias-eng-suncode/actabref

### Ce que ça fait / Objectif

Le nom évoque « procès-verbaux et briefings » (Acta + Bref). C'est une application web hébergée sur Cloudflare Pages qui transforme des notes de réunion en résumé, décisions, actions avec responsable, date et priorité, risques et questions, rapidement et sans bureaucratie. Elle applique des règles fixes sur votre propre appareil (aucun service d'IA), permet de corriger chaque élément, exporte en Markdown ou CSV, et rien n'est envoyé. Elle est servie à la vitesse d'une page statique depuis le cloud.

### Analogie simple

C'est un carnet magique de résumés. Au lieu de lire 10 pages d'une longue conversation pour se rappeler ce qui a été convenu, il garde tout proprement sur une seule feuille avec les points principaux de ce qu'il faut faire.

### Comment l'exécuter / Où et commandes

- **Où :** Dans le navigateur (déjà en ligne sur https://actabref.pages.dev) ou en local sur votre ordinateur. Fichiers statiques uniquement : Node.js n'est pas nécessaire.
- **Commandes :**

```bash
git clone https://github.com/lucianodias-eng-suncode/actabref
cd actabref
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # lancer les tests
python3 tools/serve.py 8080                  # ouvrir l'app en local (http://localhost:8080)
# La publication est automatique à chaque push sur main (Cloudflare Pages est connecté à GitHub).
# Publication manuelle, seulement si vous n'utilisez pas le déploiement Git automatique :
npx wrangler pages deploy public
```

---

## Português (Brasil)

Resumo prático e didático, com analogias diretas e os comandos essenciais para colocar para rodar.

**Actabref (Web App / Cloudflare Pages)**

App web para resumir atas e briefings.

Analogia didática rápida: Caderno mágico de resumos.

Site no ar: https://actabref.pages.dev
Repositório: https://github.com/lucianodias-eng-suncode/actabref

### O que faz / Propósito

O nome remete a "atas e briefings" (Acta + Bref). É um app web hospedado no Cloudflare Pages que transforma notas de reunião em resumo, decisões, ações com responsável, data e prioridade, riscos e perguntas, de forma rápida, direta e sem burocracia. Usa regras fixas no seu próprio aparelho (sem serviço de IA), permite corrigir cada item, exporta em Markdown ou CSV, e nada é enviado. É entregue com velocidade de página estática na nuvem.

### Analogia simples

É um caderno mágico de resumos. Em vez de você ter que ler 10 folhas de uma conversa comprida para lembrar do que foi combinado, ele guarda tudo limpinho em uma folha só com os pontos principais do que precisa ser feito.

### Como rodar / Onde e comandos

- **Onde:** No navegador (já publicado em https://actabref.pages.dev) ou localmente no seu computador. Só arquivos estáticos: não precisa de Node.js.
- **Comandos:**

```bash
git clone https://github.com/lucianodias-eng-suncode/actabref
cd actabref
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # roda os testes
python3 tools/serve.py 8080                  # abre o app localmente (http://localhost:8080)
# A publicação é automática a cada push na main (o Cloudflare Pages está conectado ao GitHub).
# Publicação manual, só se você não usar o deploy automático via Git:
npx wrangler pages deploy public
```

---

## Lëtzebuergesch

Praktesch an didaktesch Zesummefaassung, mat direkten Analogien an de wichtegste Befehler fir et ze starten.

**Actabref (Web App / Cloudflare Pages)**

Web-App fir Protokoller a Briefings zesummenzefaassen.

Séier didaktesch Analogie: Magescht Resumé-Heft.

Site am Netz: https://actabref.pages.dev
Repository: https://github.com/lucianodias-eng-suncode/actabref

### Wat et mécht / Zweck

Den Numm erënnert un „Protokoller a Briefings“ (Acta + Bref). Et ass eng Web-App, gehost op Cloudflare Pages, déi Reunioune-Notizen séier an ouni Bürokratie a Resumé, Decisiounen, Aktioune mat Verantwortlechem, Datum a Prioritéit, Risiken a Froe verwandelt. Si benotzt fest Reegelen op Ärem eegenen Apparat (kee KI-Service), erlaabt et, all Element ze korrigéieren, exportéiert Markdown oder CSV, an näischt gëtt eropgelueden. Si gëtt mat der Vitess vun enger statescher Säit aus der Cloud geliwwert.

### Einfach Analogie

Et ass e magescht Resumé-Heft. Amplaz 10 Säite vun engem laange Gespréich ze liesen, fir ze erënneren, wat ofgemaach gouf, hält et alles proper op engem eenzege Blat mat den Haaptpunkten fest, wat ze maache ass.

### Wéi et leeft / Wou a Befehler

- **Wou:** Am Browser (schonn online op https://actabref.pages.dev) oder lokal op Ärem Computer. Nëmme statesch Fichieren: Node.js ass net néideg.
- **Befehler:**

```bash
git clone https://github.com/lucianodias-eng-suncode/actabref
cd actabref
python3 -m pip install -r requirements.txt && python3 -m playwright install chromium
python3 -m unittest discover -s tests -t .   # d'Tester lafe loossen
python3 tools/serve.py 8080                  # d'App lokal opmaachen (http://localhost:8080)
# D'Publikatioun ass automatesch bei all Push op main (Cloudflare Pages ass mat GitHub verbonnen).
# Manuell Publikatioun, nëmmen ouni automatesche Git-Deploy:
npx wrangler pages deploy public
```
