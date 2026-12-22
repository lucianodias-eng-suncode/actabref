#!/usr/bin/env python3
# @owner L.G.D. | @contact contact@digitalprojects.dev | SPDX-License-Identifier: MIT | @provenance LGD-SUNCODE-2026-824AC4B4FE898B5AC6AA
"""Rebuilds public/app.css with the standalone Tailwind CLI (no Node.js) and stamps the service worker version.

Usage: python3 tools/build.py            build
       python3 tools/build.py --check    fail if the service worker version is stale (used by the tests)
"""
import hashlib
import platform
import re
import subprocess
import sys
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
VERSION = "3.4.17"
BINARIES = {
    ("Linux", "x86_64"): ("tailwindcss-linux-x64", "7d24f7fa191d2193b78cd5f5a42a6093e14409521908529f42d80b11fde1f1d4"),
    ("Linux", "aarch64"): ("tailwindcss-linux-arm64", "69b1378b8133192d7d2feb12a116fa12d035594f58db3eff215879e4ad8cf39b"),
    ("Darwin", "x86_64"): ("tailwindcss-macos-x64", "6cbdad74be776c087ffa5e9a057512c54898f9fe8828d3362212dfe32fc933a3"),
    ("Darwin", "arm64"): ("tailwindcss-macos-arm64", "a1d0c7985759accca0bf12e51ac1dcbf0f6cf2fffb62e6e0f62d091c477a10a3"),
    ("Windows", "AMD64"): ("tailwindcss-windows-x64.exe", "67f1c5e3f5a03406a7bf5badf5ada09b79f3ae78ec43450c15f7e983068da346"),
}


def content_version() -> str:
    digest = hashlib.sha256()
    for path in sorted(PUBLIC.rglob("*")):
        if path.is_file() and path.name != "sw.js":
            data = path.read_bytes()
            if path.suffix in {".html", ".js", ".css", ".svg", ".json", ".webmanifest", ".txt"} or path.name == "_headers":
                data = data.replace(b"\r\n", b"\n")
            digest.update(path.relative_to(PUBLIC).as_posix().encode() + b"\0" + data)
    return digest.hexdigest()[:12]


def stamped(text: str) -> str:
    return re.sub(r'var VERSION = "[^"]*";', f'var VERSION = "{ROOT_NAME}-{content_version()}";', text)


ROOT_NAME = "actabref"


def tailwind() -> Path:
    name, checksum = BINARIES[(platform.system(), platform.machine())]
    target = ROOT / ".tools" / f"{VERSION}-{name}"
    if not target.exists():
        target.parent.mkdir(exist_ok=True)
        url = f"https://github.com/tailwindlabs/tailwindcss/releases/download/v{VERSION}/{name}"
        urllib.request.urlretrieve(url, target)
    if hashlib.sha256(target.read_bytes()).hexdigest() != checksum:
        target.unlink()
        sys.exit("Tailwind binary checksum mismatch; aborted.")
    target.chmod(0o755)
    return target


def main() -> int:
    worker = PUBLIC / "sw.js"
    if "--check" in sys.argv:
        text = worker.read_text(encoding="utf-8")
        if stamped(text) != text:
            print("sw.js version is stale: run python3 tools/build.py")
            return 1
        print("service worker version matches the content")
        return 0
    subprocess.run([str(tailwind()), "-c", "tailwind.config.js", "-i", "styles/input.css",
                    "-o", "public/app.css", "--minify"], check=True, cwd=ROOT)
    worker.write_text(stamped(worker.read_text(encoding="utf-8")), encoding="utf-8", newline="\n")
    print("built public/app.css and stamped public/sw.js")
    return 0


if __name__ == "__main__":
    sys.exit(main())
