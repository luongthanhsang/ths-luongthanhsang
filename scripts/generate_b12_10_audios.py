import asyncio
import base64
import http.server
import json
import re
import shutil
import socketserver
import subprocess
import tempfile
import threading
from pathlib import Path

import edge_tts

ROOT = Path(r"d:\Wed_ThS. Lương Thanh Sáng")
DATA_JS = ROOT / "js" / "lesson-12-10-data.js"
AUDIO_DIR = ROOT / "assets" / "audio"
CACHE_JS = ROOT / "js" / "b12-10-audio-cache.js"
NETLIFY_DIR = ROOT / "BAN_CAP_NHAT_NETLIFY"
CHROME_EXE = Path(r"C:\Program Files\Google\Chrome\Application\chrome.exe")
VOICE = "vi-VN-NamMinhNeural"


def extract_audio_items(js_text: str):
    pattern = re.compile(
        r'(?:goalsAudioScript|audioScript):\s*"((?:[^"\\]|\\.)*)"'
        r'[\s\S]{0,6000}?'
        r'(?:goalsAudioUrl|audioUrl):\s*"(assets/audio/b12_10_[^"]+\.mp3)"',
        re.MULTILINE,
    )
    items = []
    seen = set()
    for m in pattern.finditer(js_text):
        raw_script = m.group(1)
        script = json.loads(f'"{raw_script}"')
        url = m.group(2)
        if url not in seen:
            seen.add(url)
            items.append((url, script))
    return items


async def synthesize_all(items):
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    for url, script in items:
        out_path = ROOT / url
        if out_path.exists() and out_path.stat().st_size > 5000:
            print(f"Skipping existing {url} ({out_path.stat().st_size} bytes)", flush=True)
            continue
        last_err = None
        for attempt in range(1, 7):
            try:
                communicate = edge_tts.Communicate(script, VOICE)
                await communicate.save(str(out_path))
                if out_path.exists() and out_path.stat().st_size > 5000:
                    print(f"Synthesized {url} ({out_path.stat().st_size} bytes) [attempt {attempt}]", flush=True)
                    last_err = None
                    break
            except Exception as e:
                last_err = e
                print(f"Retry {attempt} for {url}: {e}", flush=True)
                await asyncio.sleep(4.0 * attempt)
        if last_err is not None:
            raise last_err
        await asyncio.sleep(3.5)


def build_audio_cache(items):
    lines = [
        "// Auto-generated Base64 Audio Cache for Bai 10 Toan 12 KNTT (Phuong sai & Do lech chuan)",
        "window.AUDIO_CACHE = window.AUDIO_CACHE || {};",
        "window.B12_10_AUDIO_CACHE = {",
    ]
    for idx, (url, _) in enumerate(items):
        raw_bytes = (ROOT / url).read_bytes()
        b64 = base64.b64encode(raw_bytes).decode("ascii")
        comma = "," if idx < len(items) - 1 else ""
        lines.append(f'  "{url}": "data:audio/mpeg;base64,{b64}"{comma}')
    lines.append("};")
    lines.append("Object.assign(window.AUDIO_CACHE, window.B12_10_AUDIO_CACHE);")
    CACHE_JS.write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"Wrote {CACHE_JS} ({CACHE_JS.stat().st_size} bytes)", flush=True)


def measure_durations_in_chrome(items):
    urls = [u for u, _ in items]
    html = f"""<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>Measure</title></head>
<body>
<pre id="out">PENDING</pre>
<script>
const urls = {json.dumps(urls)};
Promise.all(urls.map(u => new Promise((res) => {{
  const a = new Audio(u);
  a.addEventListener('loadedmetadata', () => res([u, Number(a.duration.toFixed(2))]));
  a.addEventListener('error', () => res([u, -1]));
}}))).then(pairs => {{
  const obj = Object.fromEntries(pairs);
  document.getElementById('out').textContent = 'DURATIONS:' + JSON.stringify(obj);
}});
</script>
</body></html>"""
    probe_path = ROOT / "_measure_b12_10_durations.html"
    probe_path.write_text(html, encoding="utf-8")

    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def __init__(self, *args, **kwargs):
            super().__init__(*args, directory=str(ROOT), **kwargs)

        def log_message(self, format, *args):
            pass

    httpd = socketserver.TCPServer(("127.0.0.1", 0), QuietHandler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    try:
        with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as user_dir:
            cmd = [
                str(CHROME_EXE),
                "--headless=new",
                "--disable-gpu",
                "--no-sandbox",
                f"--user-data-dir={user_dir}",
                "--virtual-time-budget=12000",
                "--dump-dom",
                f"http://127.0.0.1:{port}/_measure_b12_10_durations.html",
            ]
            proc = subprocess.run(cmd, capture_output=True, text=True, timeout=30)
            m = re.search(r"DURATIONS:(\{[^}]+\})", proc.stdout)
            if not m:
                raise RuntimeError(f"Failed to read durations from Chrome DOM:\n{proc.stdout}\n{proc.stderr}")
            durations = json.loads(m.group(1))
            print("Measured durations:", json.dumps(durations, indent=2), flush=True)
            return durations
    finally:
        httpd.shutdown()
        httpd.server_close()
        if probe_path.exists():
            probe_path.unlink()


def sync_to_netlify(items):
    net_audio = NETLIFY_DIR / "assets" / "audio"
    net_js = NETLIFY_DIR / "js"
    net_audio.mkdir(parents=True, exist_ok=True)
    net_js.mkdir(parents=True, exist_ok=True)
    for url, _ in items:
        src = ROOT / url
        dst = NETLIFY_DIR / url
        shutil.copy2(src, dst)
    shutil.copy2(CACHE_JS, net_js / CACHE_JS.name)
    print(f"Copied {len(items)} MP3 files + {CACHE_JS.name} to {NETLIFY_DIR}", flush=True)


def main():
    js_text = DATA_JS.read_text(encoding="utf-8")
    items = extract_audio_items(js_text)
    assert len(items) == 8, f"Expected 8 audio items, got {len(items)}: {[u for u, _ in items]}"
    for u, s in items:
        if "\\" in s:
            raise ValueError(f"Backslash found in TTS audioScript for {u}: {s}")
    asyncio.run(synthesize_all(items))
    build_audio_cache(items)
    durations = measure_durations_in_chrome(items)
    sync_to_netlify(items)
    (ROOT / "scripts" / "b12_10_durations.json").write_text(json.dumps(durations, indent=2), encoding="utf-8")


if __name__ == "__main__":
    main()
