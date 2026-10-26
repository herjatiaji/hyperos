#!/usr/bin/env python3
"""
=============================================================================
HYPERPULSE - Local Server & Live Crawler API Gateway
=============================================================================
Server HTTP lokal terintegrasi dengan Live Crawler API:
- Melayani website statis (HTML, CSS, JS, Assets) pada port 8088
- Menyediakan endpoint API:
    POST /api/crawl     -> Menjalankan crawler (X, Facebook, Reddit, Quora, YT, atau URL)
    POST /api/add-post  -> Memasukkan data sentimen baru langsung ke js/data.js
    GET  /api/stats     -> Menampilkan metrik total post berdasarkan platform
=============================================================================
"""

import http.server
import socketserver
import webbrowser
import os
import sys
import json
import traceback

PORT = 8088
DIRECTORY = os.path.dirname(os.path.abspath(__file__))

# Import crawler pipeline jika ada
try:
    import crawler
except ImportError:
    crawler = None


class HyperPulseHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=DIRECTORY, **kwargs)

    def _send_json_response(self, data, status_code=200):
        self.send_response(status_code)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.send_header('Cache-Control', 'no-cache, no-store, must-revalidate')
        self.end_headers()
        response_bytes = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self.wfile.write(response_bytes)

    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

    def do_GET(self):
        if self.path == '/api/stats':
            try:
                data_js_path = os.path.join(DIRECTORY, 'js', 'data.js')
                if os.path.exists(data_js_path):
                    with open(data_js_path, 'r', encoding='utf-8') as f:
                        content = f.read()
                    import re
                    m = re.search(r'const DASHBOARD_DATA = (\{[\s\S]*?\});', content)
                    if m:
                        d = json.loads(m.group(1))
                        posts = d.get('communityPosts', [])
                        from collections import Counter
                        counts = dict(Counter(p.get('platform') for p in posts))
                        return self._send_json_response({
                            "status": "success",
                            "total": len(posts),
                            "platforms": counts,
                            "lastUpdated": d.get("meta", {}).get("lastUpdated")
                        })
                return self._send_json_response({"status": "not_found", "total": 0})
            except Exception as e:
                return self._send_json_response({"status": "error", "message": str(e)}, 500)

        super().do_GET()

    def do_POST(self):
        content_length = int(self.headers.get('Content-Length', 0))
        post_data = self.rfile.read(content_length).decode('utf-8') if content_length > 0 else "{}"
        
        try:
            req_json = json.loads(post_data) if post_data else {}
        except Exception:
            req_json = {}

        # 1. API: Trigger Crawler
        if self.path == '/api/crawl':
            source = req_json.get('source', 'all')
            custom_url = req_json.get('url', None)
            limit = int(req_json.get('limit', 5))
            
            try:
                if crawler:
                    res = crawler.run_crawler_pipeline(
                        source=source,
                        limit=limit,
                        custom_url=custom_url,
                        save_to_web=True
                    )
                    return self._send_json_response(res)
                else:
                    return self._send_json_response({
                        "status": "error",
                        "message": "Modul crawler.py tidak ditemukan."
                    }, 500)
            except Exception as e:
                traceback.print_exc()
                return self._send_json_response({
                    "status": "error",
                    "message": str(e)
                }, 500)

        # 2. API: Ingest Post Langsung
        elif self.path == '/api/add-post':
            try:
                new_post = req_json.get('post')
                if not new_post:
                    return self._send_json_response({"status": "error", "message": "Field 'post' wajib diisi."}, 400)
                
                target_paths = [
                    os.path.join(DIRECTORY, 'js', 'data.js'),
                    os.path.abspath('C:/Users/HERJATI AJI/.gemini/antigravity-ide/scratch/hyperos-sentiment-dashboard/js/data.js')
                ]
                
                if crawler:
                    added = crawler.inject_to_website([new_post], target_paths)
                    return self._send_json_response({
                        "status": "success",
                        "added": added,
                        "post": new_post
                    })
                return self._send_json_response({"status": "error", "message": "Crawler injector unavailable"}, 500)
            except Exception as e:
                return self._send_json_response({"status": "error", "message": str(e)}, 500)

        else:
            self.send_error(404, "Endpoint tidak ditemukan")


def run():
    os.chdir(DIRECTORY)
    with socketserver.TCPServer(("", PORT), HyperPulseHandler) as httpd:
        url = f"http://localhost:{PORT}"
        print(f"============================================================")
        print(f"  HyperPulse - Xiaomi HyperOS Sentiment Dashboard & Crawler")
        print(f"  Web & Live API Server berjalan di: {url}")
        print(f"  API Endpoints:")
        print(f"    POST {url}/api/crawl     -> Crawl medsos & inject ke web")
        print(f"    POST {url}/api/add-post  -> Ingest ulasan baru ke web")
        print(f"    GET  {url}/api/stats     -> Status database ulasan")
        print(f"  Tekan Ctrl+C untuk menghentikan server.")
        print(f"============================================================")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer dihentikan.")
            sys.exit(0)


if __name__ == "__main__":
    run()
