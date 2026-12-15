import http.server
import json
import os
from urllib.parse import urlparse

PORT = 3000
DIST_DIR = os.path.join(os.getcwd(), "dist")


class SpaHandler(http.server.SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIST_DIR, **kwargs)

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

    def do_GET(self):
        parsed = urlparse(self.path)
        rel_path = parsed.path.lstrip("/")
        full_path = os.path.join(DIST_DIR, rel_path)
        if parsed.path != "/" and not os.path.exists(full_path):
            self.path = "/index.html"
        return super().do_GET()

    def do_POST(self):
        if self.path == "/api/contact":
            length = int(self.headers.get("Content-Length", 0))
            body = self.rfile.read(length).decode("utf-8") if length > 0 else "{}"
            try:
                data = json.loads(body)
            except Exception:
                payload = json.dumps({"error": "Invalid JSON"}).encode("utf-8")
                self.send_response(400)
                self.send_header("Content-Type", "application/json")
                self.send_header("Content-Length", str(len(payload)))
                self.end_headers()
                self.wfile.write(payload)
                return

            payload = json.dumps({"ok": True, "summary": {"name": data.get("name", "")}}).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(payload)))
            self.end_headers()
            self.wfile.write(payload)
            return

        self.send_response(404)
        self.send_header("Content-Length", "0")
        self.end_headers()


class ReusableThreadingHTTPServer(http.server.ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


with ReusableThreadingHTTPServer(("0.0.0.0", PORT), SpaHandler) as httpd:
    print(f"Serving portfolio (threaded) at http://localhost:{PORT}/", flush=True)
    httpd.serve_forever()
