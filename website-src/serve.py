"""Local preview of the website with the same fallback Netlify uses (every unknown path -> index.html).

python ekthiyo-channel/website-src/serve.py   then open http://localhost:8787
"""
import http.server
import os
import sys
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent / "website"
PORT = int(sys.argv[1]) if len(sys.argv) > 1 else 8787


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **kw):
        super().__init__(*a, directory=str(SITE), **kw)

    def send_head(self):
        path = self.translate_path(self.path.split("?", 1)[0])
        if not os.path.exists(path):
            # like Netlify: /en/murkatta -> en/murkatta.html, anything else -> index.html
            clean = self.path.split("?", 1)[0].rstrip("/")
            self.path = clean + ".html" if os.path.exists(path.rstrip("\\/") + ".html") else "/index.html"
        return super().send_head()

    def do_POST(self):
        """Stand-in for Netlify Forms when testing locally: logs the submission, answers 200."""
        n = int(self.headers.get("Content-Length") or 0)
        body = self.rfile.read(n).decode("utf-8", "replace")
        from urllib.parse import parse_qs
        fields = {k: v[0] for k, v in parse_qs(body).items()}
        log = Path(__file__).resolve().parent / "local-form-submissions.log"
        with log.open("a", encoding="utf-8") as f:
            f.write(repr(fields) + "\n")
        print("form submission:", fields.get("form-name"), fields.get("kind"), fields.get("story"))
        self.send_response(200)
        self.send_header("Content-Type", "text/plain")
        self.end_headers()
        self.wfile.write(b"ok")


if __name__ == "__main__":
    print(f"Serving {SITE} at http://localhost:{PORT}")
    http.server.ThreadingHTTPServer(("127.0.0.1", PORT), Handler).serve_forever()
