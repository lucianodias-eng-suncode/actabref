/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
/* Actabref engine: deterministic, rule-based text analysis in seven languages. No DOM, no network. */
(function (w) {
  "use strict";
  var LIMIT = 100000;
  function lex(words) { return new RegExp("(?:^|[^\\p{L}])(" + words + ")(?![\\p{L}])", "iu"); }
  var LABELS = [
    ["decision", /^(decision|décision|decisions|décisions|entscheidung|beschluss|entscheedung|decisão|decisione|decisión)\s*:\s*/iu],
    ["risk", /^(risk|risque|risiko|risco|rischio|riesgo|blocker)\s*:\s*/iu],
    ["action", /^(action|todo|to-do|action item|tâche|aufgabe|aktioun|aktion|ação|tarefa|azione|acción|tarea)\s*:\s*/iu],
    ["question", /^(question|open question|frage|fro|questão|pergunta|domanda|pregunta)\s*:\s*/iu]
  ];
  var RULES = {
    risk: lex("risks?|at risk|blocker|blocked|delays?|delayed|concerns?|issue|risques?|retard|bloqué|bloquant|risiken|risiko|verzögerung|blockiert|verspéidung|blockéiert|riscos?|atraso|bloqueado|rischio|rischi|ritardo|bloccato|riesgos?|retraso"),
    decision: lex("decided|agreed|approved|rejected|décidé|décide|approuvé|convenu|validé|rejeté|beschlossen|entschieden|genehmigt|vereinbart|abgelehnt|decidéiert|zougestëmmt|ofgeleent|decidiu|decidido|aprovad[oa]|acordad[oa]|rejeitad[oa]|deciso|approvat[oa]|concordat[oa]|respint[oa]|decidió|aprobad[oa]|acordó|rechazad[oa]"),
    action: lex("will|must|shall|needs? to|has to|follow up|to do|doit|doivent|devra|à faire|muss|müssen|wird|soll|sollen|mussen|wäert|deve|devem|precisa|vai|ficou de|devrà|devono|dovrà|debe|deben|deberá")
  };
  var NEGATION = /(?<![\p{L}])(no|not|never|without|aucune?|pas|sans|kein|keine[nr]?|nicht|ohne|keng|keen|net|não|sem|nenhuma?|non|senza|nessun[ao]?|sin|ningún|ninguna)\s+(?:\p{L}+\s+)?$/iu;
  var URGENT = lex("urgent|urgently|asap|immediately|critical|today|immédiatement|critique|dringend|sofort|kritisch|direkt|urgente|imediatamente|crítico|immediatamente|critico|inmediatamente");
  var MONTHS = "january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|januar|februar|märz|juni|juli|oktober|dezember|januar|mäerz|abrëll|mee|janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|settembre|ottobre|dicembre|enero|febrero|mayo|junio|julio|septiembre|octubre|noviembre|diciembre";
  var ORDINAL_DATE = new RegExp("(\\b\\d{1,2})\\.(?=\\s+(?:" + MONTHS + ")(?![\\p{L}]))", "giu");
  var DUE = [
    /\b\d{4}-\d{2}-\d{2}\b/u,
    /(?<![\d.\/])(?:0?[1-9]|[12]\d|3[01])\.(?:0?[1-9]|1[0-2])\.20\d{2}(?![\d\/])/u,
    /(?<![\d.\/])(?:0[1-9]|[12]\d|3[01])\.(?:0[1-9]|1[0-2])\.\d{2}(?![\d.\/])/u,
    /(?<![\d.\/])(?:(?:0?[1-9]|[12]\d|3[01])\/(?:0?[1-9]|1[0-2])|(?:0?[1-9]|1[0-2])\/(?:0?[1-9]|[12]\d|3[01]))\/(?:20\d{2}|\d{2})(?![\d\/])/u,
    new RegExp("(?<![\\p{L}\\d])\\d{1,2}(?:\\.|er|st|nd|rd|th)?\\s+(?:de\\s+)?(?:" + MONTHS + ")(?![\\p{L}])(?:\\s+(?:de\\s+)?\\d{4})?", "iu"),
    new RegExp("(?<![\\p{L}])(?:" + MONTHS + ")\\s+\\d{1,2}(?!\\d)(?:,?\\s+\\d{4})?", "iu"),
    /\b[QT][1-4]\s*20\d{2}\b/u,
    lex("today|tomorrow|monday|tuesday|wednesday|thursday|friday|aujourd’hui|demain|lundi|mardi|mercredi|jeudi|vendredi|heute|morgen|montag|dienstag|mittwoch|donnerstag|freitag|hoje|amanhã|segunda-feira|sexta-feira|oggi|domani|lunedì|venerdì|hoy|mañana|lunes|viernes")
  ];
  var NOT_OWNER = /^(we|i|it|they|he|she|this|that|the|there|which|who|nous|on|il|elle|ils|ce|cela|wir|es|sie|er|das|mir|nós|ele|ela|isso|noi|esso|nosotros|ello|action|decision|risk|team)$/iu;
  var OWNER = [
    /(?:owner|responsable|verantwortlich|responsável|responsabile)\s*[:=]\s*([\p{Lu}][\p{L}'-]*(?:\s+[\p{Lu}][\p{L}'-]*){0,2})/u,
    /(?<![\p{L}\p{N}._%+-])@([\p{L}][\p{L}\d._-]{1,30})/u,
    /^([\p{Lu}][\p{L}'-]*(?:\s+(?:team|lead|équipe|[\p{Lu}][\p{L}'-]*)){0,2})\s+(?:to|will|must|shall|needs to|has to|doit|va|devra|muss|wird|soll|vai|deve|precisa|devrà|debe|deberá)\s/u
  ];
  var ABBR = /\b(e\.g|i\.e|etc|Dr|Mr|Mrs|Ms|M|Mme|Art|art|vs|cf|z\.B|d\.h|Nr|No|approx)\./gu;
  var STOP = /^(this|that|with|from|have|will|must|shall|been|were|their|there|about|pour|avec|dans|cette|sont|nous|eine|einer|nicht|wird|sind|para|como|mais|pelo|pela|sono|della|nella|este|esta|pero|also|then|than|into)$/iu;

  function sentences(text) {
    var out = [];
    String(text).slice(0, LIMIT).split(/\r?\n+/).forEach(function (line) {
      var clean = line.replace(/^\s*(?:[-*•–]|\d{1,3}[.)])\s+/, "").replace(ABBR, function (m) { return m.replace(/\./g, "\u0001"); })
        .replace(ORDINAL_DATE, "$1\u0001"); /* "15. Januar" is one date, not two sentences */
      clean.split(/(?<=[.!?])\s+(?=[\p{Lu}\d@"«(])/u).forEach(function (s) {
        s = s.replace(/\u0001/g, ".").trim();
        if (s.length > 2) out.push(s);
      });
    });
    return out;
  }
  function classify(s) {
    for (var i = 0; i < LABELS.length; i++) {
      var m = s.match(LABELS[i][1]);
      if (m) {
        var rest = s.slice(m[0].length);
        return { type: LABELS[i][0], rule: m[1], text: rest.charAt(0).toUpperCase() + rest.slice(1) };
      }
    }
    if (/\?\s*$/.test(s)) return { type: "question", rule: "?", text: s };
    var order = ["risk", "decision", "action"];
    for (var j = 0; j < order.length; j++) {
      var hit = s.match(RULES[order[j]]);
      if (hit && order[j] !== "action" && NEGATION.test(s.slice(0, hit.index + hit[0].length - hit[1].length))) continue;
      if (hit) return { type: order[j], rule: hit[1], text: s };
    }
    /* "Security team to complete ... by 15 January": a named owner plus a date is an action. */
    if (owner(s) && due(s)) return { type: "action", rule: "owner + date", text: s };
    return { type: "note", rule: "", text: s };
  }
  function due(s) {
    for (var i = 0; i < DUE.length; i++) {
      var m = s.match(DUE[i]);
      if (m) return (i === DUE.length - 1 ? m[1] : m[0]).trim();
    }
    return "";
  }
  function owner(s) {
    for (var i = 0; i < OWNER.length; i++) {
      var m = s.match(OWNER[i]);
      if (m && !NOT_OWNER.test(m[1])) return m[1].replace(/[._-]+$/, "");
    }
    return "";
  }
  function words(s) { return (s.toLowerCase().match(/\p{L}{4,}/gu) || []).filter(function (x) { return !STOP.test(x); }); }
  /* Extractive summary: word-frequency score, bonus for decisions and risks, original order kept. */
  function summarize(items, max) {
    var freq = Object.create(null);
    items.forEach(function (it) { words(it.text).forEach(function (x) { freq[x] = (freq[x] || 0) + 1; }); });
    return items.map(function (it, i) {
      var list = words(it.text);
      var sum = list.reduce(function (a, x) { return a + freq[x]; }, 0) / Math.sqrt(list.length || 1);
      return { i: i, s: sum + (it.type === "decision" ? 3 : it.type === "risk" ? 2 : 0) };
    }).sort(function (a, b) { return b.s - a.s || a.i - b.i; }).slice(0, max)
      .sort(function (a, b) { return a.i - b.i; }).map(function (x) { return items[x.i].text; });
  }
  function redact(text) {
    return String(text)
      .replace(/(?<![\p{L}\p{N}._%+-])[\p{L}\p{N}._%+-]{1,64}@[\p{L}\p{N}-]{1,63}(?:\.[\p{L}\p{N}-]{1,63}){1,8}/gu, "[email]")
      .replace(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b/g, "[IBAN]")
      .replace(/\b[a-z]{2}\d{2}[a-z0-9]{11,30}\b/gi, "[IBAN]")
      .replace(/(?<![\w-])(?:\+|00)[1-9]\d{0,2}(?:[ .-]?\(\d{1,4}\))?(?:[ .-]?\d){6,12}(?!\d)/g, "[phone]")
      .replace(/\(\d{2,4}\)[ .-]?\d{3,5}[ .-]?\d{3,4}(?!\d)/g, "[phone]");
  }
  function analyze(text, options) {
    var source = options && options.redact ? redact(text) : String(text);
    var items = sentences(source).map(function (s) {
      var c = classify(s);
      var d = due(c.text), priority = URGENT.test(s) || c.type === "risk" ? "high" : d ? "medium" : "low";
      return { type: c.type, rule: c.rule, text: c.text, owner: owner(c.text), due: d, priority: priority };
    });
    var rank = { high: 0, medium: 1, low: 2 };
    function of(type) { return items.filter(function (i) { return i.type === type; }); }
    return {
      summary: summarize(items, 3), decisions: of("decision"), risks: of("risk"), questions: of("question"),
      actions: of("action").sort(function (a, b) { return rank[a.priority] - rank[b.priority]; }),
      sentences: items.length
    };
  }
  function cell(v) {
    var s = String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; /* spreadsheet formula injection guard */
    return '"' + s.replace(/"/g, '""') + '"';
  }
  function toCsv(brief) {
    var rows = [["type", "text", "owner", "due", "priority"]];
    ["decisions", "actions", "risks", "questions"].forEach(function (k) {
      brief[k].forEach(function (i) { rows.push([i.type, i.text, i.owner, i.due, i.priority]); });
    });
    return rows.map(function (r) { return r.map(cell).join(","); }).join("\r\n") + "\r\n";
  }
  function toMarkdown(brief, heading) {
    var out = ["# " + heading.title, "", "## " + heading.summary, ""];
    brief.summary.forEach(function (s) { out.push("- " + s); });
    ["decisions", "actions", "risks", "questions"].forEach(function (k) {
      if (!brief[k].length) return;
      out.push("", "## " + heading[k], "");
      brief[k].forEach(function (i) {
        var meta = [i.owner, i.due].filter(Boolean).join(", ");
        out.push("- " + i.text + (meta ? " (" + meta + ")" : ""));
      });
    });
    return out.join("\n") + "\n";
  }
  w.ActaEngine = { analyze: analyze, redact: redact, toCsv: toCsv, toMarkdown: toMarkdown, LIMIT: LIMIT };
})(window);
