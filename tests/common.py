"""Shared fixtures: a local server with production headers and one browser per test class (Python Playwright)."""
import time
import os
import sys
import threading
import unittest
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools"))
from serve import make_server  # noqa: E402

BROWSER = os.environ.get("BROWSER", "chromium")


def wait_js(page, expression, timeout=10.0):
    """Poll with evaluate(): wait_for_function needs eval, which Trusted Types blocks on WebKit."""
    end = time.monotonic() + timeout
    while not page.evaluate(expression):
        if time.monotonic() > end:
            raise AssertionError("timed out waiting for: " + expression)
        page.wait_for_timeout(100)


class AppTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = make_server()
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.base = f"http://127.0.0.1:{cls.server.server_port}/"
        cls.playwright = sync_playwright().start()
        cls.browser = getattr(cls.playwright, BROWSER).launch()

    @classmethod
    def tearDownClass(cls):
        cls.browser.close()
        cls.playwright.stop()
        cls.server.shutdown()
        cls.server.server_close()

    def open(self, locale="en-GB", **options):
        context = self.browser.new_context(locale=locale, accept_downloads=True, **options)
        self.addCleanup(context.close)
        page = context.new_page()
        self.problems, self.requests = [], []
        page.on("console", lambda m: self.problems.append(m.text) if m.type == "error" else None)
        page.on("pageerror", lambda e: self.problems.append(str(e)))
        page.on("request", lambda r: self.requests.append(r.url))
        page.goto(self.base)
        wait_js(page, "window.Alpine !== undefined")
        return page
