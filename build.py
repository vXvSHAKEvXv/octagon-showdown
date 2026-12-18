"""Build index.html, the playable single-file game, from the files in src/."""
from pathlib import Path

ROOT = Path(__file__).parent
SRC = ROOT / "src"
SCRIPTS = ["engine.js", "art_portraits.js", "art_stage.js", "app.js"]

head = (SRC / "head.html").read_text()
js = "\n".join((SRC / name).read_text() for name in SCRIPTS)
out = head + '\n<div id="app"></div>\n<script>\n' + js + "\n</script>\n"
(ROOT / "index.html").write_text(out)
print(f"built index.html ({len(out):,} bytes)")
