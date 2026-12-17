"""Packs dist/ into gorealty-dist.zip (hidden .htaccess files included) for Hostinger's File Manager: upload, then Extract into public_html.
Called by scripts/build-static.mjs. Pictures and films are already compressed, so they are stored as they are."""
import os, sys, zipfile
root = os.path.abspath(sys.argv[1]); out = os.path.abspath(sys.argv[2])
LONG = '//?/'.replace('/', chr(92))  # \?\ prefix: dist paths here can pass Windows' 260-character limit
long = lambda p: LONG + p if os.name == 'nt' else p
STORED = ('.jpg', '.jpeg', '.png', '.webp', '.mp4', '.woff2', '.zip')
with zipfile.ZipFile(long(out), 'w', zipfile.ZIP_DEFLATED, compresslevel=6) as z:
    for d, _, files in os.walk(long(root)):
        for f in files:
            p = os.path.join(d, f); arc = os.path.relpath(p, long(root)).replace(os.sep, '/')
            z.write(p, arc, zipfile.ZIP_STORED if f.lower().endswith(STORED) else zipfile.ZIP_DEFLATED)
print(f'gorealty-dist.zip: {os.path.getsize(long(out)) / 1048576:.0f} MB')
