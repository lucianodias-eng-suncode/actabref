#!/usr/bin/env python3
# @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA
"""Local server that applies public/_headers, so the CSP is the same as in production. Usage: serve.py [port]"""
import functools
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PUBLIC = Path(__file__).resolve().parent.parent / "public"


def headers() -> list[tuple[str, str]]:
    found, active = [], False
    for line in (PUBLIC / "_headers").read_text(encoding="utf-8").splitlines():
        if line and not line.startswith(" "):
            active = line.strip() == "/*"
        elif active and ":" in line:
            key, value = line.split(":", 1)
            found.append((key.strip(), value.strip()))
    return found


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, ".webmanifest": "application/manifest+json", ".js": "text/javascript"}

    def end_headers(self):
        for key, value in headers():
            self.send_header(key, value)
        super().end_headers()

    def translate_path(self, path):
        """Mirror Cloudflare Pages clean URLs: /legal serves legal.html."""
        local = Path(super().translate_path(path))
        page = local.with_name(local.name + ".html")
        return str(page if not local.exists() and page.exists() else local)

    def log_message(self, *args):
        pass


def make_server(port: int = 0) -> ThreadingHTTPServer:
    return ThreadingHTTPServer(("127.0.0.1", port), functools.partial(Handler, directory=str(PUBLIC)))


if __name__ == "__main__":
    server = make_server(int(sys.argv[1]) if len(sys.argv) > 1 else 8080)
    print(f"http://127.0.0.1:{server.server_port}")
    server.serve_forever()
