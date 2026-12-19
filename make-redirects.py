#!/usr/bin/env python3
"""For every app in apps.json with an external "url", write <slug>/index.html that forwards to it."""
import json, os, html
here = os.path.dirname(os.path.abspath(__file__))
for a in json.load(open(os.path.join(here, "apps.json")))["apps"]:
    if not a.get("url"): continue
    d = os.path.join(here, a["slug"]); os.makedirs(d, exist_ok=True)
    u, n = html.escape(a["url"], quote=True), html.escape(a["name"])
    open(os.path.join(d, "index.html"), "w").write(f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>{n}</title>
<meta http-equiv="refresh" content="0; url={u}"><link rel="canonical" href="{u}">
<meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body><p>{n} lives at <a href="{u}">{u}</a>.</p></body></html>
""")
    print("wrote", a["slug"])
