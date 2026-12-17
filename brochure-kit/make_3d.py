"""Makes the 2D plan, 3D plan picture and walkthrough lighting for one traced home type.

    python brochure-kit/make_3d.py prestige-beverly-hills 0            (0 = first home type in the review screen)
    python brochure-kit/make_3d.py prestige-beverly-hills 0 --no-walk  (3D picture only, about 1 minute)

Needs the site running (npm run dev, at http://localhost:3000) and Google Chrome. The lighting bake takes 3 to 6 minutes; close other
heavy programs first, because it needs the graphics card's memory.
Writes to public/assets/projects/<slug>/: plan-<n>.js, plan-<n>-3d.webp and walk-<n>/lightmap.jpg (+ lightmap-m.jpg).
Then press "Save and build page" in the review screen (or run build-brochure.js) to put them on the page."""
import argparse, json, os, shutil, subprocess, sys, tempfile, time, urllib.request
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent   # the Next.js project folder
PUB = ROOT / 'public'                            # files the site serves
SITE = os.environ.get('GOREALTY_SITE', 'http://localhost:3000/')
CHROME = [p for p in [os.environ.get('CHROME', ''), r'C:\Program Files\Google\Chrome\Application\chrome.exe', r'C:\Program Files (x86)\Google\Chrome\Application\chrome.exe',
                      os.path.expandvars(r'%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe'), r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe', '/usr/bin/google-chrome'] if p and Path(p).exists()]


def run_page(url, work, wait_for, timeout, label):
    """Open a page in a hidden Chrome window and wait until it saves its result."""
    if not CHROME:
        sys.exit('Google Chrome (or Edge) was not found. Install Chrome, or set CHROME to its path.')
    for f in [wait_for, 'err']:
        (work / f).unlink(missing_ok=True)
    prof = Path(tempfile.mkdtemp(prefix='gr3d-'))
    p = subprocess.Popen([CHROME[0], '--headless=new', '--enable-gpu', '--use-angle=d3d11', '--enable-unsafe-swiftshader', '--no-first-run', '--hide-scrollbars',
                          f'--user-data-dir={prof}', '--window-size=900,700', url], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    t0, last = time.time(), -1
    try:
        while time.time() - t0 < timeout:
            if (work / 'err').exists():
                sys.exit(f'{label} failed: ' + (work / 'err').read_text(errors='replace')[:300])
            if (work / wait_for).exists():
                return time.time() - t0
            s = int(time.time() - t0)
            if s // 20 != last:
                last = s // 20; print(f'  {label}: {s} s', flush=True)
            time.sleep(1)
        sys.exit(f'{label} took longer than {timeout} s. Close other programs and try again.')
    finally:
        p.kill(); time.sleep(1); shutil.rmtree(prof, ignore_errors=True)


def poster(a, work, wd):
    """The walkthrough's start picture: build the page, open it, and let it save its first view."""
    subprocess.run(['node', 'brochure-kit/build-brochure.js', a.slug], cwd=ROOT, capture_output=True)
    try:
        run_page(f'{SITE}{a.slug}?t={int(time.time())}#capture', work, 'poster.jpg', 300, 'start picture')
        (work / 'poster.jpg').replace(wd / 'poster.jpg'); print(f'  {wd.name}/poster.jpg ready')
    except SystemExit as e:
        print('  start picture skipped:', e)
    subprocess.run(['node', 'brochure-kit/build-brochure.js', a.slug], cwd=ROOT, capture_output=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('slug'); ap.add_argument('unit', type=int, nargs='?', default=0)
    ap.add_argument('--no-walk', action='store_true', help='skip the walkthrough lighting (3D picture only)')
    ap.add_argument('--quality', type=int, default=170, help='3D picture passes (more = smoother light, slower)')
    ap.add_argument('--poster-only', action='store_true', help='only remake the walkthrough start picture (after moving doors or furniture, no new lighting)')
    a = ap.parse_args()
    try:
        urllib.request.urlopen(SITE, timeout=5)
    except Exception:
        sys.exit('The site is not running. Start it first:  npm run dev')
    out = PUB / 'assets' / 'projects' / a.slug; work = out / '_work'; work.mkdir(parents=True, exist_ok=True)
    print('1/3 plan model')
    r = subprocess.run(['node', 'brochure-kit/trace-to-plan.js', a.slug, str(a.unit)], cwd=ROOT, capture_output=True, text=True)
    print('  ' + (r.stdout + r.stderr).strip())
    if r.returncode:
        sys.exit(1)
    if not (PUB / 'assets' / 'js' / 'home3d.js').exists() or (PUB / 'cinq-home.js').stat().st_mtime > (PUB / 'assets' / 'js' / 'home3d.js').stat().st_mtime:
        subprocess.run(['node', 'brochure-kit/make-home3d.js'], cwd=ROOT, check=True)
    plan = f'assets/projects/{a.slug}/plan-{a.unit}.js'
    if a.poster_only:
        return poster(a, work, out / f'walk-{a.unit}')
    print('2/3 3D plan picture')
    name = f'plan-{a.unit}-3d.png'
    run_page(f'{SITE}plan-3d.html?plan={plan}&post={name}&w=2000&h=1600&n={a.quality}&t={int(time.time())}', work, name, 400, '3D picture')
    im = Image.open(work / name).convert('RGBA'); bb = im.getbbox(); im = im.crop((max(0, bb[0] - 8), max(0, bb[1] - 8), min(im.width, bb[2] + 8), min(im.height, bb[3] + 8)))
    im.save(out / f'plan-{a.unit}-3d.webp', quality=90, method=6); print(f'  plan-{a.unit}-3d.webp {im.width}x{im.height}')
    if a.no_walk:
        print('3/3 walkthrough lighting skipped'); return
    print('3/3 walkthrough lighting (3 to 6 minutes)')
    ok = False
    for attempt in range(2):
        try:
            run_page(f'{SITE}walk-bake-plan.html?plan={plan}&n=900&nb=1000&t={int(time.time())}', work, 'done_bake', 900, 'lighting')
            ok = True; break
        except SystemExit as e:
            print('  ', e, '- trying once more' if attempt == 0 else '')
    if not ok:
        sys.exit('The lighting could not be made on this computer right now (graphics memory). The 3D picture is ready; try the walkthrough again later.')
    print('  ' + (work / 'done_bake').read_text(errors='replace')[:200])
    lm = Image.open(work / 'lightmap.png').convert('RGB')
    if sum(lm.resize((64, 64)).convert('L').getdata()) / 4096 < 3:
        sys.exit('The lighting came out black (graphics memory ran out while saving). Close other programs and run this again.')
    wd = out / f'walk-{a.unit}'; wd.mkdir(exist_ok=True)
    lm.save(wd / 'lightmap.jpg', quality=95, subsampling=0); lm.resize((2048, 2048), Image.LANCZOS).save(wd / 'lightmap-m.jpg', quality=94, subsampling=0)
    print(f'  walk-{a.unit}/lightmap.jpg ready')
    poster(a, work, wd)
    P = json.loads((ROOT / 'brochures' / a.slug / 'project.json').read_text(encoding='utf-8'))
    P['units'][a.unit]['made3d'] = {'plan': plan, 'picture': f'assets/projects/{a.slug}/plan-{a.unit}-3d.webp', 'walk': f'assets/projects/{a.slug}/walk-{a.unit}/', 'at': time.strftime('%Y-%m-%d %H:%M')}
    (ROOT / 'brochures' / a.slug / 'project.json').write_text(json.dumps(P, indent=1, ensure_ascii=False), encoding='utf-8')
    print('Done. Build the page to show it (review screen: "Save and build page").')


if __name__ == '__main__':
    main()
