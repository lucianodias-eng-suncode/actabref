/* @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA */
document.addEventListener("alpine:init", function () {
  "use strict";
  window.Alpine.data("app", function () {
    return {
      lang: "fr", raw: "", redact: true, longNumbers: false, editing: false, truncated: false, types: ["decision", "action", "risk", "question", "note"], brief: null, copied: false, showHelp: false,
      init: function () {
        this.lang = Core.detect(Core.store("actabref.lang"), navigator.languages || [navigator.language]);
        document.documentElement.lang = this.lang;
        this.$nextTick(function () { document.documentElement.classList.remove("i18n-pending"); });
      },
      t: function (k) { return Core.pick(UI[k], this.lang); },
      setLang: function () { Core.store("actabref.lang", this.lang); document.documentElement.lang = this.lang; },
      sample: function () { this.raw = SAMPLES[Core.LANGS.indexOf(this.lang)]; this.generate(); },
      generate: function () {
        this.brief = this.raw.trim() ? ActaEngine.analyze(this.raw, { redact: this.redact, longNumbers: this.longNumbers }) : null;
        this.editing = false;
        this.copied = false;
      },
      get full() { return this.truncated || this.raw.length >= ActaEngine.LIMIT; },
      pasted: function (event) {
        var box = event.target, add = event.clipboardData ? event.clipboardData.getData("text").length : 0;
        this.truncated = box.value.length - (box.selectionEnd - box.selectionStart) + add > ActaEngine.LIMIT;
      },
      typed: function () { if (this.raw.length < ActaEngine.LIMIT) this.truncated = false; },
      toggleEdit: function () { this.editing = !this.editing; },
      typeName: function (k) { return this.t("type_" + k); },
      setType: function (event) {
        var type = event.target.value, id = event.target.dataset.id;
        if (this.types.indexOf(type) === -1) return;
        this.brief.items.forEach(function (i) { if (i.id === id) i.type = type; });
        this.brief = ActaEngine.group(Object.assign({}, this.brief));
        this.copied = false;
      },
      setOwner: function (event) {
        var value = event.target.value.trim().slice(0, 80), id = event.target.dataset.id;
        this.brief.items.forEach(function (i) { if (i.id === id) i.owner = value; });
        this.brief = ActaEngine.group(Object.assign({}, this.brief));
        this.copied = false;
      },
      clear: function () { this.editing = false; this.truncated = false; this.raw = ""; this.brief = null; this.copied = false; },
      get sections() {
        var b = this.brief, self = this;
        if (!b) return [];
        return ["decisions", "actions", "risks", "questions"].concat(this.editing ? ["notes"] : []).map(function (k) {
          return { key: k, title: self.t(k), items: b[k] };
        }).filter(function (s) { return s.items.length; });
      },
      meta: function (i) {
        var out = [];
        if (i.owner) out.push(this.t("owner") + ": " + i.owner);
        if (i.due) out.push(this.t("due") + ": " + i.due);
        out.push(this.t("priority") + ": " + this.t(i.priority));
        if (i.rule) out.push(this.t("why") + ": " + i.rule);
        return out.join(" · ");
      },
      tone: function (i) { return { high: "border-rose-400", medium: "border-amber-400", low: "border-slate-300" }[i.priority]; },
      markdown: function () {
        return ActaEngine.toMarkdown(this.brief, { title: this.t("output"), summary: this.t("summary"), decisions: this.t("decisions"), actions: this.t("actions"), risks: this.t("risks"), questions: this.t("questions") });
      },
      copy: function () {
        var self = this;
        if (!navigator.clipboard) return;
        navigator.clipboard.writeText(this.markdown()).then(function () { self.copied = true; setTimeout(function () { self.copied = false; }, 2000); }, function () {});
      },
      saveMd: function () { Core.download("actabref.md", this.markdown(), "text/markdown;charset=utf-8"); },
      saveCsv: function () { Core.download("actabref.csv", "\ufeff" + ActaEngine.toCsv(this.brief), "text/csv;charset=utf-8"); },
      printBrief: function () { window.print(); },
      installApp: function () { if (!Core.install()) this.showHelp = !this.showHelp; }
    };
  });
});
