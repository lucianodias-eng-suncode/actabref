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
    decision: lex("decided|agreed|approved|rejected|décidé|décide|approuvé|convenu|validé|rejeté|beschlossen|entschieden|genehmigt|vereinbart|abgelehnt|decidéiert|zougestëmmt|ofgeleent|decidiu|decidido|aprovad[oa]|acordad[oa]|rejeitad[oa]|deciso|approvat[oa]|concordat[oa]|respint[oa]|decidió|aprobad[oa]|acordó|rechazad[oa]|decidimos|decidiu-se|decidimo|aprovámos|aprovamos|acordámos|acordamos|aprobamos|acordamos"),
    action: lex("will|must|shall|needs? to|has to|follow up|to do|doit|doivent|devra|à faire|muss|müssen|wird|soll|sollen|mussen|wäert|deve|devem|deverá|deverão|precisa|têm? de|vai|ficou de|devrà|devono|dovrà|debe|deben|deberá|ficou com|fica com|ficaram de|ficou responsável|cabe [aà]o?|se charge|se chargera|à la charge|precisamos|temos de|temos que|é preciso|é necessário|il faut|il faudra|nous devons|on doit|es necesario|es preciso|hay que|tenemos que|necesitamos|bisogna|occorre|dobbiamo|è necessario")
  };
  var NEGATION = /(?<![\p{L}])(no|not|never|without|aucune?|pas|sans|kein|keine[nr]?|nicht|ohne|keng|keen|net|não|sem|nenhuma?|non|senza|nessun[ao]?|sin|ningún|ninguna)\s+(?:\p{L}+\s+)?$/iu;
  var URGENT = lex("urgent|urgently|asap|immediately|critical|today|immédiatement|critique|dringend|sofort|kritisch|direkt|urgente|imediatamente|crítico|immediatamente|critico|inmediatamente");
  var MONTHS = "january|february|march|april|may|june|july|august|september|october|november|december|jan|feb|mar|apr|jun|jul|aug|sept?|oct|nov|dec|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|januar|februar|märz|juni|juli|oktober|dezember|mäerz|abrëll|mee|janeiro|fevereiro|março|abril|maio|junho|julho|agosto|setembro|outubro|novembro|dezembro|gennaio|febbraio|marzo|aprile|maggio|giugno|luglio|settembre|ottobre|dicembre|enero|febrero|mayo|junio|julio|septiembre|octubre|noviembre|diciembre";
  var ORDINAL_DATE = new RegExp("(\\b\\d{1,2})\\.(?=\\s+(?:" + MONTHS + ")(?![\\p{L}]))", "giu");
  var DUE = [
    /\b\d{4}-\d{2}-\d{2}\b/u,
    /(?<![\d.\/])(?:0?[1-9]|[12]\d|3[01])\.(?:0?[1-9]|1[0-2])\.20\d{2}(?![\d\/])/u,
    /(?<![\d.\/])(?:0[1-9]|[12]\d|3[01])\.(?:0[1-9]|1[0-2])\.\d{2}(?![\d.\/])/u,
    /(?<![\d.\/])(?:(?:0?[1-9]|[12]\d|3[01])\/(?:0?[1-9]|1[0-2])|(?:0?[1-9]|1[0-2])\/(?:0?[1-9]|[12]\d|3[01]))\/(?:20\d{2}|\d{2})(?![\d\/])/u,
    new RegExp("(?<![\\p{L}\\d])\\d{1,2}(?:\\.|er|st|nd|rd|th)?\\s+(?:de\\s+)?(?:" + MONTHS + ")(?![\\p{L}])(?:\\s+(?:de\\s+)?\\d{4})?", "iu"),
    new RegExp("(?<![\\p{L}])(?:" + MONTHS + ")\\s+\\d{1,2}(?!\\d)(?:,?\\s+\\d{4})?", "iu"),
    /\b[QT][1-4]\s*20\d{2}\b/u,
    /(?<![\p{L}])até\s+(?:a\s+)?(?:segunda|terça|quarta|quinta|sexta|sábado)(?:-feira)?(?![\p{L}])/iu,
    /* Day and month without a year, two digits each ("20/12"); "24/7" and "1/2" are not dates. */
    /(?<![\d.\/])(?:0[1-9]|[12]\d|3[01])\/(?:0[1-9]|1[0-2])(?![\d\/]|[.,]\d)/u,
    lex("today|tomorrow|monday|tuesday|wednesday|thursday|friday|aujourd’hui|demain|lundi|mardi|mercredi|jeudi|vendredi|heute|morgen|montag|dienstag|mittwoch|donnerstag|freitag|hoje|amanhã|segunda-feira|sexta-feira|oggi|domani|lunedì|venerdì|hoy|mañana|lunes|viernes")
  ];
  var NOT_OWNER = /^(a|o|as|os|um|uma|un|une|we|i|it|they|he|she|this|that|the|there|which|who|nous|on|il|elle|ils|ce|cela|wir|es|sie|er|das|mir|nós|ele|ela|isso|noi|esso|nosotros|ello|action|decision|risk|team|note|nota|notes|notas|obs|ps|agenda|assunto|subject|objet|re|betreff|oggetto|asunto|info|atenção|attention|objetivo)$/iu;
  var NAME = "([\\p{Lu}][\\p{L}'-]*(?:\\s+[\\p{Lu}][\\p{L}'-]*)?)";
  /* Indirect and passive phrasing in Portuguese and French ("ficou com a Ana", "sera préparé par Marie"). */
  var INDIRECT = [
    "(?:[Ff]ic(?:ou|a) com|[Pp]or conta d|[Aa] cargo d|[Rr]esponsabilidade d|[Cc]abe)(?:e|a|o)?\\s+(?:a\\s+|o\\s+|à\\s+|ao\\s+)?" + NAME,
    "(?:^|[,;]\\s*)(?:[AO]\\s+)?" + NAME + "\\s+(?:ficou|fica|ficará|vai ficar)\\s+(?:de|com|responsável|encarregad)",
    "(?:será|serão|vai ser)\\s+\\p{L}+\\s+(?:por|pelo|pela)\\s+(?:a\\s+|o\\s+)?" + NAME,
    "(?:^|[,;]\\s*)" + NAME + "\\s+se\\s+charge(?:ra)?(?![\\p{L}])",
    "(?:à la charge d(?:e\\s+|[’'])|confiée?s?\\s+à\\s+|[Cc][’']est\\s+)" + NAME,
    "(?:sera|seront)\\s+\\p{L}+(?:é|i|is|t)e?s?\\s+par\\s+" + NAME
  ].map(function (p) { return new RegExp(p, "u"); });
  /* "Ana: enviar o relatório": a name, a colon and a task verb. */
  var DIRECTIVE = /^([\p{Lu}][\p{L}'-]*(?:\s+(?:team|équipe|[\p{Lu}][\p{L}'-]*))?)\s*:\s+(?=(?:\p{L}{2,}(?:ar|er|ir|are|ere|ire|dre)(?![\p{L}])|(?:send|review|prepare|check|update|call|schedule|draft|share|finish|complete|confirm|book|fix|write|test)(?![\p{L}])|.*(?<![\p{L}])(?:schicken|senden|prüfen|vorbereiten|erstellen|abschließen|planen)[.!]?$))/u;
  /* Leading article before a name ("O João" -> "João"). */
  var ARTICLE = /^(?:(?:O|A|Os|As|Le|La|Les|Il|El|Der|Die|Das|De|Den|The)\s+|[LD][’'])(?=\p{Lu})/u;
  var OWNER = [
    /(?:owner|responsable|verantwortlich|responsável|responsabile)\s*[:=]\s*([\p{Lu}][\p{L}'-]*(?:\s+[\p{Lu}][\p{L}'-]*){0,2})/u,
    /(?<![\p{L}\p{N}._%+-])@([\p{L}][\p{L}\d._-]{1,30})/u,
    /^([\p{Lu}][\p{L}'-]*(?:\s+(?:(?:(?:de|da|do|dos|das|des|du)\s+)?[\p{Lu}][\p{L}'-]*|team|lead|équipe)){0,2})\s+(?:to|will|must|shall|needs to|has to|doit|va|devra|muss|wird|soll|vai|deve|deverá|tem de|precisa|devrà|debe|deberá)\s/u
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
    var named = s.match(DIRECTIVE);
    if (named && !NOT_OWNER.test(named[1])) return { type: "action", rule: "owner + verb", text: s };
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
    var rules = OWNER.concat(INDIRECT, [DIRECTIVE]);
    for (var i = 0; i < rules.length; i++) {
      var m = s.match(rules[i]);
      if (!m) continue;
      var name = m[1].replace(ARTICLE, "").replace(/[._-]+$/, "");
      if (!NOT_OWNER.test(name)) return name;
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
  /* Brazilian taxpayer numbers. Since July 2026 new CNPJ roots may be alphanumeric; check digits use ASCII code - 48. */
  function checkDigit(chars, weights) {
    var sum = weights.reduce(function (a, w, i) { return a + w * (chars.charCodeAt(i) - 48); }, 0) % 11;
    return sum < 2 ? 0 : 11 - sum;
  }
  function validCpf(v) {
    if (/^(\d)\1{10}$/.test(v)) return false;
    return checkDigit(v, [10, 9, 8, 7, 6, 5, 4, 3, 2]) === +v[9] && checkDigit(v, [11, 10, 9, 8, 7, 6, 5, 4, 3, 2]) === +v[10];
  }
  function validCnpj(v) {
    if (/^(.)\1{13}$/.test(v)) return false;
    var w = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    return checkDigit(v, w.slice(1)) === +v[12] && checkDigit(v, w) === +v[13];
  }
  /* Tax numbers, individuals and companies (registry: docs/tax-ids.md). A labelled value is masked whatever its
     length or grouping. Short acronyms are case-sensitive because many are also ordinary words. */
  var TAX_ACRONYMS = "NIF|NIPC|NIE|CIF|DNI|CUIT|CUIL|RUT|RUC|RFC|CURP|NIT|RTN|RIF|CPF|CNPJ|MEI|SSN|ITIN|ATIN|PTIN|EIN|FEIN|TIN|SIN|BN|UTR|NINO|CRN|PPSN?|CRO|SIREN|SIRET|RCS|KBO|BCE|BSN|RSIN|KVK|UID|UIDNr|IDE|AHV|AVS|HRB|HRA|NIP|REGON|PESEL|OIB|EIK|CUI|CNP|DIČ|IČO|IČ DPH|CVR|CPR|HETU|OCN|ИНН|УНП|БИН|ИИН|ЕГРПОУ|ІПН|VKN|TCKN|PAN|TAN|GSTIN|NTN|BIN|ABN|ACN|TFN|IRD|NZBN|UEN|NRIC|USCC|TRN|CR No|KRA PIN|NUIT|NUIS|NIPT|JMBG|EMBS|ПИБ|PIB|ICE|NUP|ssPIN|EGN|EMBG|EDB|EMŠO|AMKA|AFM|HKID|NIK|NID|NPWP|IIN|PPSN|PPS|IDNP|CNIC|NIC|PSN|NHS|CHI|NHI|IMSS|RUN|RNC|JIB|GST|VSK|VASK|MWST|TVA-Nr|UNZR|RG|SSN/ITIN|ЕДБ|СТИР|ІНПП|БСН|ЖСН|ЄДРПОУ|РНОКПП|NRT|ИНН/КПП|ОГРН|СНИЛС";
  var TAX_NAMES = "n\\.?\\s?[º°o]\\.?\\s?(?:de\\s)?(?:contribuinte|TVA|IVA)|contribuinte|número (?:fiscal|de identificação fiscal|de contribuinte)|identificação fiscal|inscrição (?:estadual|municipal)|tax(?:payer)? (?:identification )?(?:id|number|no\\.?|ref(?:erence)?)|(?:VAT|GST) ?(?:id|number|no\\.?|reg(?:istration)?(?: no\\.?)?)|company (?:registration )?(?:number|no\\.?)|num[ée]ro (?:fiscal|d[’']identification fiscale|de TVA|SIREN|SIRET)|TVA intracommunautaire|matricule(?: national)?|n[uú]mero de identificaci[óo]n (?:fiscal|tributaria)|registro (?:fiscal|federal de contribuyentes)|codice fiscale|partita IVA|P\\.\\s?IVA|C\\.F\\.|Steuer-?(?:ID|identifikationsnummer|nummer)|USt-?Id(?:-?Nr\\.?|Nr\\.?)?|Umsatzsteuer-?ID|Handelsregister(?:nummer)?|UID-Nummer|Steiernummer|TVA-Nummer|BTW(?:-nummer)?|organisationsnummer|personnummer|Y-tunnus|momsnummer|national (?:identification|identity|id) (?:number|no\\.?|card)|personal (?:identification )?(?:number|code)|identity (?:card )?number|ID (?:number|no\\.?|card)|social (?:security|insurance) number|national insurance(?: number| no\\.?)?|corporate number|unified social credit (?:code|identifier)|insurance number|Aadhaar(?: card)?|Kennitala|kennitala|rodné číslo|rodne cislo|isikukood|henkilötunnus|asmens kodas|personas kods|fødselsnummer|organisasjonsnummer|orgnr\\.?|org\\.?\\s?nr\\.?|samordningsnummer|Mispar Zehut|T\\.?C\\.? Kimlik(?: No)?|Steuer-?IdNr\\.?|AHV(?:-Nr\\.?)?|N[o°º]\\.? AVS|Sozialversicherungsnummer|Matricule(?: CNS)?|numéro de sécurité sociale|INSEE(?: code)?|carte d[’']identité|numéro d[’']identification(?: national)?|cartão de cidadão|bilhete de identidade|número de identificação(?: civil| da segurança social)?|NISS|carteira de identidade|c[ée]dula(?: (?:de (?:ciudadan[ií]a|identidad|identificaci[óo]n)|jur[ií]dica))?|documento de identidad|número de la seguridad social|carta d[’']identit[àa]|tessera sanitaria|身份证号码?|統一社會信用代碼|統編|주민등록번호|رقم الهوية|C\\.O\\.E\\.|adószám|PVM kodas|PVN|ΑΦΜ|My Number|法人番号|マイナンバー|统一社会信用代码|纳税人识别号|사업자등록번호|الرقم الضريبي";
  var TOKEN = "[A-Z0-9]*\\d[A-Z0-9]*(?:\\([A-Z0-9]\\))?";
  var VALUE = "((?:[A-Z]{1,4}[ .-]?)?" + TOKEN + "(?:[ .\\/+-]" + TOKEN + "|[.\\/-][A-Z]{1,3}(?![\\p{L}\\d])| [A-Z](?![\\p{L}\\d]))*)";
  var LINK = "(\\)?\\s*(?:(?:[Nn]\\.?[º°]|[Nn]o\\.|[Nn]r\\.?|[Nn]umber|[Nn]úmero|[Nn]uméro|[Nn]ummer)\\s*)?(?:[:=#-]\\s*)?(?:(?:é|is|est|ist|es|è)\\s+)?)";
  function labelled(labels, flags) { return new RegExp("(?<![\\p{L}\\d])((?:" + labels + ")(?![\\p{L}]))" + LINK + VALUE, flags); }
  var BY_ACRONYM = labelled(TAX_ACRONYMS, "gu");
  var BY_NAME = labelled(TAX_NAMES, "giu");
  /* Acronyms that are also ordinary words or unrelated terms need an explicit separator or a long value. */
  var AMBIGUOUS = /^(PIB|ICE|BIN|RUN|RG|UID|NIC|PAN|SIN|GST|BN|CUI|CNP|MEI|TRN|CRN|IRD|NHI|PSN|JIB|TAN|IDE)$/;
  function maskValue(match, label, link, value, offset, whole) {
    if (AMBIGUOUS.test(label) && !/[A-Z]/.test(value) && !/[:=#º°]|[Nn](?:o\.|r\.|umber|úmero|uméro|ummer)/.test(link) && value.replace(/\D/g, "").length < 7) return match;
    if (/^(?:19|20)\d\d\/\d+$/.test(value)) return match;
    if (value.replace(/\D/g, "").length < 4 || /^(?:19|20)\d\d$/.test(value) || /^\s*(?:%|€|\$|EUR|USD|BRL)/.test(whole.slice(offset + match.length))) return match;
    return label + link + (/^(CPF|CNPJ|NIF)$/.test(label) ? "[" + label + "]" : "[tax ID]");
  }
  /* Unlabelled numbers are masked only when their shape is distinctive. */
  var TAX_SHAPES = [
    /\b(?:ATU\d{8}|BE[01]\d{9}|BG\d{9,10}|CY\d{8}[A-Z]|CZ\d{8,10}|DE\d{9}|DK\d{8}|EE\d{9}|EL\d{9}|ES[A-Z0-9]\d{7}[A-Z0-9]|FI\d{8}|FR[A-Z0-9]{2} ?\d{9}|HR\d{11}|HU\d{8}|IE\d{7}[A-Z]{1,2}|IT\d{11}|LT(?:\d{9}|\d{12})|LU\d{8}|LV\d{11}|MT\d{8}|NL\d{9}B\d{2}|PL\d{10}|PT\d{9}|RO\d{6,10}|SE\d{12}|SI\d{8}|SK\d{10}|GB(?:\d{9}|\d{12})|CHE-?\d{3}\.?\d{3}\.?\d{3})(?![\w-])/g,
    /(?<![\w.-])\d{3}-\d{2}-\d{4}(?![\w-])/g,                                 /* US SSN / ITIN */
    /(?<![\w.-])\d{2}-\d{7}(?![\w-]|[.,]\d)/g,                                /* US EIN */
    /(?<![\w.-])(?:20|23|24|27|30|33|34)-\d{8}-\d(?![\w-])/g,                 /* AR CUIT / CUIL */
    /(?<![\w.-])\d{1,2}\.\d{3}\.\d{3}-[\dkK](?![\w-])/g,                      /* CL RUT */
    /(?<![\w-])(?:\d{8}-?[A-HJ-NP-TV-Z]|[XYZ]-?\d{7}-?[A-Z])(?![\w-])/g,      /* ES DNI / NIE */
    /(?<![\w-])[A-Z]{6}\d{2}[A-EHLMPRST]\d{2}[A-Z]\d{3}[A-Z](?![\w-])/g,      /* IT codice fiscale */
    /(?<![\w-])[A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3}(?![\w-])/g,                       /* MX RFC */
    /(?<![\w-])\d{2}[A-Z]{5}\d{4}[A-Z][A-Z0-9]Z[A-Z0-9](?![\w-])/g,           /* IN GSTIN */
    /(?<![\w-])[A-Z]{3}[ABCFGHJLPT][A-Z]\d{4}[A-Z](?![\w-])/g,                /* IN PAN */
    /(?<![\w.+-])(?!(?:19|20)\d\d (?:19|20)\d\d)[2-9]\d{3} \d{4} \d{4}(?![\w-]| \d)/g,                             /* IN Aadhaar */
    /(?<![\w.-])\d{6}-\d{7}(?![\w-])/g,                                        /* KR RRN */
    /(?<![\w.-])(?:\d\d(?:0[1-9]|1[0-2])\d\d|(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])\d\d)[-+]\d{4}(?![\w-]|[.,]\d)/g,                              /* SE / DK personal number */
    /(?<![\w.-])\d{6}-\d{5}(?![\w-])/g,                                        /* LV personal code */
    /(?<![\w-])(?:0[1-9]|[12]\d|3[01])(?:0[1-9]|1[0-2])\d\d[-+A]\d{3}[0-9A-FHJ-NPR-Y](?![\w-])/g,                     /* FI henkilotunnus */
    /(?<![\w-])\d{17}[\dX](?![\w-])/g,                                         /* CN resident ID */
    /(?<![\w-])[A-CEGHJ-PR-TW-Z]{2} ?\d{2} ?\d{2} ?\d{2} ?[A-D](?![\w-])/g,   /* UK NINO */
    /(?<![\w-])784-?\d{4}-?\d{7}-?\d(?![\w-])/g,                               /* AE Emirates ID */
    /(?<![\w.-])\d-\d{4}-\d{5}-\d{2}-\d(?![\w-])/g,                            /* TH population code */
    /(?<![\w.-])756\.\d{4}\.\d{4}\.\d{2}(?![\w-])/g,                           /* CH AHV/AVS */
    /(?<![\w.-])\d{6}-\d{2}-\d{4}(?![\w-])/g,                                  /* MY NRIC */
    /(?<![\w.-])\d{5}-\d{7}-\d(?![\w-])/g,                                     /* PK CNIC */
    /(?<![\w-])[A-Z][12]\d{8}(?![\w-])/g,                                      /* TW national ID */
    /(?<![\w-])[STFGM]\d{7}[A-Z](?![\w-])/g,                                   /* SG NRIC / FIN */
    /(?<![\w-])[A-Z]{4}\d{6}[HMX][A-Z]{5}[A-Z0-9]\d(?![\w-])/g,                /* MX CURP */
    /(?<![\w-])[JGVEP]-\d{8}-\d(?![\w-])/g,                                    /* VE RIF */
    /(?<![\w.-])\d{2}\.\d{2}\.\d{2}-\d{3}\.\d{2}(?![\w-])/g,                   /* BE national register */
    /(?<![\w-])[A-Z]{1,2}\d{6}\([0-9A]\)/g,                                    /* HK ID */
    /(?<![\w-])\d{7}[A-W][A-IW]?(?![\w-])/g,                                   /* IE PPS */
    /(?<![\w.-])\d{3}\.\d{3}\.\d{3}-\d(?![\w-])/g,                             /* CO NIT */
    /(?<![\w-])(?:19|20)\d{2}(?:0[1-9]|1[0-2])(?:0[1-9]|[12]\d|3[01])\d{5}(?![\w-])/g  /* LU matricule */
  ];
  function validNif(v) {
    var sum = 0;
    for (var i = 0; i < 8; i++) sum += +v[i] * (9 - i);
    var check = 11 - (sum % 11);
    return /^(?:[1235689]|45|7)/.test(v) && !/^(\d)\1{8}$/.test(v) && +v[8] === (check > 9 ? 0 : check);
  }
  function redactTax(text) {
    var out = text.replace(BY_NAME, maskValue).replace(BY_ACRONYM, maskValue);
    return TAX_SHAPES.reduce(function (t, shape) { return t.replace(shape, "[tax ID]"); }, out);
  }
  function redact(text, longNumbers) {
    var out = String(text)
      .replace(/(?<![\p{L}\p{N}._%+-])[\p{L}\p{N}._%+-]{1,64}@[\p{L}\p{N}-]{1,63}(?:\.[\p{L}\p{N}-]{1,63}){1,8}/gu, "[email]")
      .replace(/\b[A-Z]{2}\d{2}(?: ?[A-Z0-9]{4}){3,7}(?: ?[A-Z0-9]{1,3})?\b/g, "[IBAN]")
      .replace(/\b[a-z]{2}\d{2}[a-z0-9]{11,30}\b/gi, "[IBAN]")
      /* Formatted numbers are masked even with a wrong check digit; bare ones only when the check digits match. */
      .replace(/(?<![\w.\/-])[0-9A-Z]{2}\.[0-9A-Z]{3}\.[0-9A-Z]{3}\/[0-9A-Z]{4}-\d{2}(?![\w-])/g, "[CNPJ]")
      .replace(/(?<![\w.-])\d{3}\.\d{3}\.\d{3}-\d{2}(?![\w-])/g, "[CPF]")
      .replace(/(?<![\w.\/-])[0-9A-Z]{12}\d{2}(?![\w-])/g, function (m) { return validCnpj(m) ? "[CNPJ]" : m; })
      .replace(/(?<![\w.+-])\d{9}-?\d{2}(?![\w-])/g, function (m) { return validCpf(m.replace("-", "")) ? "[CPF]" : m; })
      .replace(/^[\s\S]*$/, redactTax)
      .replace(/(?<![\w-])(?:\+|00)[1-9]\d{0,2}(?:[ .-]?\(\d{1,4}\))?(?:[ .-]?\d){6,12}(?!\d)/g, "[phone]")
      .replace(/\(\d{2,4}\)[ .-]?\d{3,5}[ .-]?\d{3,4}(?!\d)/g, "[phone]")
      /* National forms without country code: Portugal, Brazil, Luxembourg mobile, France/Germany, Italy, Spain. */
      /* Portugal: mobile 91, 92, 93 and 96, landline 2x; amounts in euros are left alone. */
      .replace(/(?<![\w.,\/€-]|€ |EUR )(?:9[1236]\d|2\d{2})[ .]?\d{3}[ .]?\d{3}(?![\w-]|[.,]\d| ?(?:€|EUR|euros))/g, "[phone]")
      .replace(/(?<![\w.,\/-])(?:[1-9]{2}[ .-]?)?9\d{4}-\d{4}(?![\w-])/g, "[phone]")
      .replace(/(?<![\w.,\/-])[1-9]{2}[ .-]?9\d{8}(?![\w-])/g, "[phone]")
      .replace(/(?<![\w.,\/-])[1-9]{2} [2-5]\d{3}[- ]\d{4}(?![\w-])/g, "[phone]")
      .replace(/(?<![\w.,\/-])6(?:21|28|51|61|71|91)[ .]?\d{3}[ .]?\d{3}(?![\w-])/g, "[phone]")
      .replace(/(?<![\w.,\/+-])0[1-9](?:[ .-]\d{2}){4}(?![\w-])/g, "[phone]")
      .replace(/(?<![\w.,\/+-])0\d{2,4}[ \/]\d{5,8}(?![\w-])/g, "[phone]")
      .replace(/(?<![\w.,\/-])3[1-9]\d[ .]\d{3}[ .]?\d{4}(?![\w-])/g, "[phone]")
      .replace(/(?<![\w.,\/-])[67]\d{2}(?: \d{2}){3}(?![\w-])/g, "[phone]");
    /* Portuguese NIF without a label: nine digits with a valid check digit (phones were already masked above). */
    out = out.replace(/(?<![\w.,\/€+-]|€ |EUR )\d{3} ?\d{3} ?\d{3}(?![\w-]|[.,]\d| ?(?:€|EUR|euros|%))/g, function (m) { return validNif(m.replace(/ /g, "")) ? "[NIF]" : m; });
    return longNumbers ? out.replace(/(?<![\p{L}\d])\d{8,}(?![\p{L}\d])/gu, "[number]") : out;
  }
  function analyze(text, options) {
    var source = options && options.redact ? redact(text, options.longNumbers) : String(text);
    var items = sentences(source).map(function (s, n) {
      var c = classify(s);
      var d = due(c.text), priority = URGENT.test(s) || c.type === "risk" ? "high" : d ? "medium" : "low";
      return { id: "i" + n, type: c.type, rule: c.rule, text: c.text, owner: owner(c.text), due: d, priority: priority };
    });
    return group({ summary: summarize(items, 3), items: items, sentences: items.length });
  }
  /* Rebuilds the sections from the items, also after the user reclassifies one. */
  function group(brief) {
    var rank = { high: 0, medium: 1, low: 2 };
    function of(type) { return brief.items.filter(function (i) { return i.type === type; }); }
    brief.decisions = of("decision"); brief.risks = of("risk"); brief.questions = of("question"); brief.notes = of("note");
    brief.actions = of("action").sort(function (a, b) { return rank[a.priority] - rank[b.priority]; });
    return brief;
  }
  function cell(v) {
    var s = String(v);
    if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; /* spreadsheet formula injection guard */
    return '"' + s.replace(/"/g, '""') + '"';
  }
  /* "labels" localises headers and values; without it the file keeps the neutral English codes. */
  function toCsv(brief, labels) {
    var rows = [labels ? labels.headers : ["type", "text", "owner", "due", "priority"]];
    ["decisions", "actions", "risks", "questions"].forEach(function (k) {
      brief[k].forEach(function (i) {
        rows.push([labels ? labels[i.type] : i.type, i.text, i.owner, i.due, labels ? labels[i.priority] : i.priority]);
      });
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
        var meta = [i.owner, i.due, heading.priority ? heading.priority + ": " + heading[i.priority] : ""].filter(Boolean).join(", ");
        out.push("- " + i.text + (meta ? " (" + meta + ")" : ""));
      });
    });
    return out.join("\n") + "\n";
  }
  w.ActaEngine = { analyze: analyze, group: group, redact: redact, toCsv: toCsv, toMarkdown: toMarkdown, LIMIT: LIMIT };
})(window);
