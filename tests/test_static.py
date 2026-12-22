"""Static guarantees that need no browser."""
import json
import re
import subprocess
import sys
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"


class StaticTests(unittest.TestCase):
    def test_no_third_party_resource_is_loaded(self):
        for page in PUBLIC.glob("*.html"):
            html = page.read_text(encoding="utf-8")
            loaded = re.findall(r'<(?:script|img|iframe)[^>]*\ssrc="([^"]+)"', html) + re.findall(r'<link[^>]*\shref="([^"]+)"', html)
            self.assertFalse([u for u in loaded if u.startswith(("http:", "https:", "//"))], page.name)

    def test_csp_is_strict(self):
        headers = (PUBLIC / "_headers").read_text(encoding="utf-8")
        for needed in ("default-src 'none'", "script-src 'self';", "require-trusted-types-for 'script'", "Strict-Transport-Security"):
            self.assertIn(needed, headers)
        self.assertNotIn("unsafe-", headers)

    def test_no_inline_script_or_style(self):
        for page in PUBLIC.glob("*.html"):
            html = page.read_text(encoding="utf-8")
            self.assertIsNone(re.search(r"<script(?![^>]*\ssrc=)", html), page.name)
            self.assertIsNone(re.search(r"<style|\sstyle=|\son[a-z]+=", html), page.name)

    def test_manifest_and_precache_files_exist(self):
        manifest = json.loads((PUBLIC / "manifest.webmanifest").read_text(encoding="utf-8"))
        for icon in manifest["icons"]:
            self.assertTrue((PUBLIC / icon["src"]).is_file(), icon["src"])
        worker = (PUBLIC / "sw.js").read_text(encoding="utf-8")
        for asset in json.loads(re.search(r"var ASSETS = (\[.*?\]);", worker).group(1)):
            path = PUBLIC / asset
            self.assertTrue(path.exists() or path.with_name(path.name + ".html").exists(), asset)

    def test_service_worker_version_matches_content(self):
        run = subprocess.run([sys.executable, str(ROOT / "tools" / "build.py"), "--check"], capture_output=True, text=True)
        self.assertEqual(run.returncode, 0, run.stdout)


if __name__ == "__main__":
    unittest.main()
