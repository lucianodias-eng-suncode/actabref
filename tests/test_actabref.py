from tests.common import AppTest
from tests.common_browser import PlatformTests

LANGS = ["fr", "en", "lb", "de", "pt", "it", "es"]


class ActabrefTests(PlatformTests, AppTest):
    def test_each_language_sample_yields_every_section(self):
        page = self.open()
        for index, code in enumerate(LANGS):
            brief = page.evaluate(f"ActaEngine.analyze(SAMPLES[{index}])")
            for key in ("summary", "decisions", "actions", "risks", "questions"):
                self.assertTrue(brief[key], f"{code}: {key}")
            self.assertTrue(any(a["due"] for a in brief["actions"]), f"{code}: due date")

    def test_owner_due_date_and_priority(self):
        page = self.open()
        action = page.evaluate("ActaEngine.analyze('Security team to complete the DPIA review by 15 January 2027.').actions[0]")
        self.assertEqual((action["owner"], action["due"], action["priority"]), ("Security team", "15 January 2027", "medium"))

    def test_sensitive_values_are_masked(self):
        page = self.open()
        text = page.evaluate("ActaEngine.redact('Mail ana@example.com, IBAN LU28 0019 4006 4475 0000, tel +352 621 123 456.')")
        self.assertEqual(text, "Mail [email], IBAN [IBAN], tel [phone].")

    def test_csv_blocks_formula_injection(self):
        page = self.open()
        csv = page.evaluate("""ActaEngine.toCsv({decisions:[], risks:[], questions:[], actions:[{type:'action',text:'=HYPERLINK(1)',owner:'',due:'',priority:'low'}]})""")
        self.assertIn("\"'=HYPERLINK(1)\"", csv)

    def test_pasted_markup_is_shown_as_text(self):
        page = self.open()
        page.fill("#raw", "Action: <img src=x onerror=alert(1)> will ship.")
        page.click("#generate")
        self.assertEqual(page.locator("#actions img").count(), 0)
        self.assertEqual(self.problems, [])

    def test_sample_button_fills_the_brief_and_nothing_is_stored(self):
        page = self.open(locale="en-GB")
        page.click("#sample")
        self.assertGreater(page.locator("#actions li").count(), 0)
        self.assertEqual(page.evaluate("Object.keys(localStorage).filter(k => k !== 'actabref.lang').length"), 0)

    def test_redaction_covers_accented_mail_iban_and_phone_formats(self):
        page = self.open()
        out = page.evaluate("""ActaEngine.redact('josé.müller@exemple.lu lu280019400644750000 00352 621 123 456 (11) 98888-7777 2026-12-16')""")
        self.assertEqual(out, "[email] [IBAN] [phone] [phone] 2026-12-16")

    def test_negated_statements_are_not_risks_or_decisions(self):
        page = self.open()
        kinds = page.evaluate("""['There is no risk.', 'We have not decided yet.', 'Keine Risiken gefunden.', 'The release is at risk.', 'We decided to ship.']
          .map(t => { const b = ActaEngine.analyze(t); return b.risks.length * 10 + b.decisions.length; })""")
        self.assertEqual(kinds, [0, 0, 0, 10, 1])

    def test_mail_domains_and_versions_are_not_owners_or_dates(self):
        page = self.open()
        item = page.evaluate("ActaEngine.analyze('We must send version 1.2.10 to ana@acme.com.', {redact: false}).actions[0]")
        self.assertEqual((item["owner"], item["due"]), ("", ""))

    def test_hostile_and_huge_input_stays_inert_and_fast(self):
        page = self.open()
        millis = page.evaluate("""(() => { const t0 = performance.now();
          for (const s of ['a'.repeat(100000), 'a.'.repeat(50000), '1 '.repeat(50000), '+1'.repeat(50000), 'A '.repeat(50000), '@'.repeat(100000), '(12) '.repeat(20000)])
            ActaEngine.analyze(s, {redact: true});
          return performance.now() - t0; })()""")
        self.assertLess(millis, 10000)
        page.fill("#raw", "<img src=x onerror=alert(1)> We must <script>alert(2)</script> act.")
        page.click("#generate")
        page.wait_for_selector("#actions")
        self.assertEqual(page.locator("#actions img, #actions script, #summary img").count(), 0)
        self.assertEqual(self.problems, [])

