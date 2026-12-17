/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
document.addEventListener("alpine:init", function () {
  "use strict";
  window.Alpine.data("app", function () {
    return {
      lang: "fr", raw: "", redact: true, longNumbers: false, editing: false, truncated: false, types: ["decision", "action", "risk", "question", "note"],
      tabs: ["summary", "decisions", "actions", "risks", "questions"], tab: "summary", lastRaw: "", edits: {}, installed: Core.standalone(),
      brief: null, copied: false, showHelp: false,
      init: function () {
        var self = this;
        this.lang = Core.detect(Core.store("actabref.lang"), navigator.languages || [navigator.language]);
        document.documentElement.lang = this.lang;
        this.setTitle();
        window.addEventListener("appinstalled", function () { self.installed = true; });
        this.$nextTick(function () { document.documentElement.classList.remove("i18n-pending"); });
      },
      t: function (k) { return Core.pick(UI[k], this.lang); },
      setTitle: function () { document.title = "Actabref | " + this.t("tagline"); },
      setLang: function () { Core.store("actabref.lang", this.lang); document.documentElement.lang = this.lang; this.setTitle(); },
      /* The part of the title between brackets is highlighted. */
      titlePart: function (n) { return this.t("title").split(/[\[\]]/)[n] || ""; },
      sample: function () {
        if (this.raw.trim() && SAMPLES.indexOf(this.raw) === -1 && !window.confirm(this.t("confirmSample"))) return;
        this.edits = {};
        this.raw = SAMPLES[Core.LANGS.indexOf(this.lang)];
        this.truncated = false;
        this.generate();
      },
      generate: function () {
        if (this.raw !== this.lastRaw && Object.keys(this.edits).length) {
          if (!window.confirm(this.t("confirmDiscard"))) return;
          this.edits = {};
        }
        this.lastRaw = this.raw;
        this.tab = "summary";
        this.editing = false;
        this.analyze();
      },
      /* Manual corrections are kept by item position and applied again after every analysis. */
      analyze: function () {
        var brief = this.lastRaw.trim() ? ActaEngine.analyze(this.lastRaw, { redact: this.redact, longNumbers: this.longNumbers }) : null;
        var edits = this.edits;
        if (brief) {
          brief.items.forEach(function (i) { Object.assign(i, edits[i.id] || {}); });
          brief = ActaEngine.group(brief);
        } else this.edits = {};
        this.brief = brief;
        this.copied = false;
      },
      /* Changing a masking option rebuilds the result at once, so nothing unmasked stays on screen or in an export. */
      remask: function () {
        var self = this;
        this.$nextTick(function () {
          if (!self.brief) return;
          var count = self.brief.items.length;
          self.analyze();
          if (self.brief && self.brief.items.length !== count) { self.edits = {}; self.analyze(); }
        });
      },
      get full() { return this.truncated || this.raw.length >= ActaEngine.LIMIT; },
      pasted: function (event) {
        var box = event.target, add = event.clipboardData ? event.clipboardData.getData("text").length : 0;
        this.truncated = box.value.length - (box.selectionEnd - box.selectionStart) + add > ActaEngine.LIMIT;
      },
      typed: function () { if (this.raw.length < ActaEngine.LIMIT) this.truncated = false; },
      toggleEdit: function () { this.editing = !this.editing; if (this.editing) this.tab = "summary"; },
      typeName: function (k) { return this.t("type_" + k); },
      setTab: function (event) { this.tab = event.currentTarget.dataset.tab; },
      tabClass: function (k) { return this.tab === k ? "border-cobalt-glow/60 bg-cobalt text-white" : "border-line bg-field/60 text-muted hover:text-ink"; },
      shown: function (k) { return this.tab === "summary" || this.tab === k ? "" : "screen-hidden"; },
      change: function (id, key, value) {
        var edit = this.edits[id] || (this.edits[id] = {});
        edit[key] = value;
        this.brief.items.forEach(function (i) { if (i.id === id) i[key] = value; });
        this.brief = ActaEngine.group(Object.assign({}, this.brief));
        this.copied = false;
      },
      setType: function (event) {
        var type = event.target.value;
        if (this.types.indexOf(type) !== -1) this.change(event.target.dataset.id, "type", type);
      },
      setOwner: function (event) { this.change(event.target.dataset.id, "owner", event.target.value.trim().slice(0, 80)); },
      clear: function () {
        if ((this.raw.trim() || this.brief) && !window.confirm(this.t("confirmClear"))) return;
        this.editing = false; this.truncated = false; this.raw = ""; this.lastRaw = ""; this.edits = {}; this.brief = null; this.copied = false; this.tab = "summary";
      },
      get sections() {
        var b = this.brief, self = this;
        if (!b) return [];
        return ["decisions", "actions", "risks", "questions"].concat(this.editing ? ["notes"] : []).map(function (k) {
          return { key: k, title: self.t(k), items: b[k] };
        }).filter(function (s) { return s.items.length; });
      },
      get emptyTab() { return !!this.brief && this.tab !== "summary" && !this.brief[this.tab].length; },
      meta: function (i) {
        var out = [], rules = { "owner + date": "rule_owner_date", "owner + verb": "rule_owner_verb" };
        if (i.owner) out.push(this.t("owner") + ": " + i.owner);
        if (i.due) out.push(this.t("due") + ": " + i.due);
        out.push(this.t("priority") + ": " + this.t(i.priority));
        if (i.rule) out.push(this.t("why") + ": " + (rules[i.rule] ? this.t(rules[i.rule]) : i.rule));
        return out.join(" · ");
      },
      tone: function (i) { return { high: "border-l-rose-400", medium: "border-l-amber-400", low: "border-l-slate-500" }[i.priority]; },
      get printHead() {
        var locale = { lb: "de-LU", en: "en-GB", pt: "pt-PT" }[this.lang] || this.lang;
        return "Actabref · " + this.t("printed") + " " + new Date().toLocaleDateString(locale, { day: "2-digit", month: "2-digit", year: "numeric" });
      },
      markdown: function () {
        var self = this, heading = { title: this.t("output") };
        ["summary", "decisions", "actions", "risks", "questions", "priority", "high", "medium", "low"].forEach(function (k) { heading[k] = self.t(k); });
        return ActaEngine.toMarkdown(this.brief, heading);
      },
      csv: function () {
        var self = this;
        var labels = { headers: [this.t("type"), this.t("input"), this.t("owner"), this.t("due"), this.t("priority")] };
        this.types.forEach(function (k) { labels[k] = self.typeName(k); });
        ["high", "medium", "low"].forEach(function (k) { labels[k] = self.t(k); });
        return ActaEngine.toCsv(this.brief, labels);
      },
      copy: function () {
        var self = this;
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(this.markdown()).then(function () { self.copied = true; setTimeout(function () { self.copied = false; }, 2000); }, function () {});
      },
      saveMd: function () { Core.download("actabref.md", this.markdown(), "text/markdown;charset=utf-8"); },
      saveCsv: function () { Core.download("actabref.csv", "\ufeff" + this.csv(), "text/csv;charset=utf-8"); },
      printBrief: function () { window.print(); },
      installApp: function () { if (!Core.install()) this.showHelp = !this.showHelp; }
    };
  });
});
