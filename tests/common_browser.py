"""Behaviour every app must have: clean console, same-origin only, language negotiation, offline, small screens."""
from tests.common import BROWSER, AppTest, wait_js


class PlatformTests:
    def test_loads_without_errors_or_third_party_requests(self):
        page = self.open()
        page.wait_for_timeout(500)
        self.assertEqual(self.problems, [])
        self.assertEqual([u for u in self.requests if not u.startswith((self.base, "data:"))], [])

    def test_language_is_english_unless_the_system_is_french(self):
        for locale, expected in (("en-GB", "en"), ("fr-LU", "fr"), ("fr-CA", "fr"), ("de-DE", "en"),
                                 ("pt-BR", "en"), ("lb-LU", "en"), ("ja-JP", "en")):
            page = self.open(locale=locale)
            preferred = page.evaluate("(navigator.languages || [navigator.language])[0]")
            if locale == "lb-LU" and not preferred.lower().startswith("lb"):
                continue  # some WebKit builds cannot emulate this locale
            self.assertEqual(page.evaluate("document.documentElement.lang"), expected, locale)

    def test_only_english_and_french_are_offered(self):
        page = self.open()
        for path in ("", "legal"):
            page.goto(self.base + path)
            values = page.eval_on_selector_all("#lang option", "o => o.map(e => e.value)")
            self.assertEqual(values, ["en", "fr"], path)

    def test_every_text_has_both_translations(self):
        page = self.open()
        missing = page.evaluate("Object.keys(UI).filter(k => UI[k].length !== 2 || UI[k].some(v => !v))")
        self.assertEqual(missing, [])

    def test_manual_language_choice_is_kept(self):
        page = self.open(locale="en-GB")
        page.select_option("#lang", "fr")
        page.reload()
        wait_js(page, "window.Alpine !== undefined")
        self.assertEqual(page.input_value("#lang"), "fr")

    def test_no_horizontal_scroll_on_a_small_phone(self):
        page = self.open(viewport={"width": 320, "height": 640})
        self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth"), 320)

    def test_works_offline_after_the_first_visit(self):
        if BROWSER != "chromium":
            self.skipTest("offline emulation with service workers is verified on Chromium")
        page = self.open()
        page.evaluate("navigator.serviceWorker.ready.then(() => true)")
        page.context.set_offline(True)
        page.reload()
        wait_js(page, "window.Alpine !== undefined")
        self.assertTrue(page.locator("h1").first.inner_text())
        page.goto(self.base + "legal")
        self.assertIn("Cloudflare", page.content())

    def test_phone_emulation_has_no_errors_and_no_horizontal_scroll(self):
        if BROWSER == "firefox":
            self.skipTest("Firefox has no mobile emulation")
        device = "iPhone 13" if BROWSER == "webkit" else "Pixel 7"
        options = dict(self.playwright.devices[device])
        options.pop("default_browser_type", None)
        page = self.open(**options)
        page.wait_for_timeout(500)
        self.assertEqual(self.problems, [])
        self.assertLessEqual(page.evaluate("document.documentElement.scrollWidth - window.innerWidth"), 0)
