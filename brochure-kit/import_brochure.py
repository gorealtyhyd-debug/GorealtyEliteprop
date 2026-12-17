"""Brochure importer (free, no AI): reads a project folder on this computer and prepares it for review.

    python brochure-kit/import_brochure.py "C:/Users/admin/Desktop/Projects/FORTUNE ONE - P02500001139"

The folder may hold brochure PDFs, plan images and an Atlas details.json (any of them; sub-folders are read too).
Output: brochures/<slug>/  with
    pages/      every PDF page as a picture (page-001.jpg ...), a small thumbnail (t-001.jpg ...), and for plan pages
                a sharp lossless copy (hi-001.png, about 3600 px) because plans are usually drawn as lines, not stored as photos
    images/     every picture inside the PDFs, saved with its original bytes (same quality as the brochure),
                plus copies of the folder's own pictures
    stock/      only when the brochure has too few photos: licence-free HD photos (Pexels), marked as representative
    text.txt    all text from the PDFs, page by page
    project.json  what was found: facts, units, and a suggested tag for every page and picture
Nothing is guessed silently: every fact keeps the page it was read from, and the review screen lets you change it.
"""
import argparse, hashlib, json, re, shutil, sys, time
from collections import Counter
from pathlib import Path

try:
    import pymupdf
except ImportError:  # older PyMuPDF
    import fitz as pymupdf
from PIL import Image, ImageFilter, ImageStat

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'brochures'
PIC = {'.jpg', '.jpeg', '.png', '.webp'}
AMENITIES = ['clubhouse', 'club house', 'swimming pool', 'infinity pool', 'kids pool', 'gym', 'gymnasium', 'yoga', 'meditation', 'jogging track', 'walking track', 'cycling track',
             'tennis', 'badminton', 'squash', 'basketball', 'cricket', 'football', 'volleyball', 'skating', 'table tennis', 'billiards', 'snooker', 'indoor games', 'chess',
             'library', 'reading room', 'co-working', 'business centre', 'business center', 'conference', 'banquet', 'party hall', 'multipurpose hall', 'amphitheatre', 'amphitheater',
             'mini theatre', 'home theatre', 'theatre', 'spa', 'sauna', 'steam', 'jacuzzi', 'salon', 'cafe', 'cafeteria', 'restaurant', 'supermarket', 'convenience store', 'creche',
             'day care', "children's play", 'kids play', 'play area', 'senior citizen', 'pet park', 'barbecue', 'bbq', 'sky lounge', 'sky deck', 'terrace garden', 'landscaped',
             'central park', 'garden', 'gazebo', 'ev charging', 'power backup', '24x7 security', 'cctv', 'guest rooms', 'bowling', 'golf', 'aerobics', 'dance', 'squash court', 'pickleball']
NUM = r'(\d{1,2},?\d{3}(?:\.\d+)?|\d{3,5}(?:\.\d+)?)'
SFT = re.compile(NUM + r'\s*(?:sq\.?\s*f(?:ee)?t\.?|sft\.?|sq\.?\s*ft\.?|square\s*feet|sqft)', re.I)
BHK = re.compile(r'(\d(?:\.5)?)\s*(?:&|and|,|/)?\s*(?:(\d(?:\.5)?)\s*)?b\.?\s*h\.?\s*k', re.I)
FACE = re.compile(r'\b(north|south|east|west)(?:[\s-]*(east|west))?[\s-]*fac', re.I)
RERA = re.compile(r'\bP\s?0\d{10}\b')


def slugify(s):
    return re.sub(r'-+', '-', re.sub(r'[^a-z0-9]+', '-', s.lower())).strip('-')[:60] or 'project'


def is_drawing(im):
    """Floor plans and site plans are mostly white paper with lines; photographs are not."""
    g = im.convert('RGB').resize((160, 160))
    px = list(g.getdata())
    white = sum(1 for r, gg, b in px if r > 225 and gg > 225 and b > 225) / len(px)
    sat = ImageStat.Stat(g.convert('HSV')).mean[1] / 255
    return white > .38 or (white > .22 and sat < .16), round(white, 2)


def tag_page(text, drawing, n):
    t = text.lower()
    words = len(t.split())
    if re.search(r'master\s*plan|site\s*plan|layout\s*plan|site\s*layout|master\s*layout', t):
        return 'master_plan'
    rooms = len(set(re.findall(r'bed\s*room|toilet|kitchen|living|dining|balcony|utility|dress|foyer|bath', t)))
    if drawing and (rooms >= 2 or re.search(r'unit\s*plan|typical\s*floor|\d\s*b\s*h\s*k\s*type|type\s*[a-z0-9]+\s*[-–]', t)):
        return 'floor_plan'
    if drawing and re.search(r'floor\s*plan|typical|tower|block', t):
        return 'floor_plan'
    if re.search(r'location|connectivity|distance|landmark', t) and re.search(r'\bkm\b|mins?\b|minutes', t):
        return 'location'
    if re.search(r'specification', t):
        return 'specs'
    if sum(a in t for a in AMENITIES) >= 3 and not drawing:
        return 'amenities'
    if n == 0:
        return 'cover'
    if words < 60 and not drawing:
        return 'gallery'
    return 'other'


def add_stock(out, name, kind, n):
    """HD photos from Pexels (free licence, no attribution required) when PEXELS_API_KEY is set; otherwise from the site's own Pexels pool."""
    import os, urllib.request, urllib.parse
    d = out / 'stock'; d.mkdir(exist_ok=True); res = []
    key = os.environ.get('PEXELS_API_KEY') or (ROOT / 'brochure-kit' / '.pexels-key').read_text().strip() if (ROOT / 'brochure-kit' / '.pexels-key').exists() or os.environ.get('PEXELS_API_KEY') else ''
    if key:
        q = 'luxury villa exterior' if 'villa' in kind else 'luxury apartment building exterior'
        for query in (q, 'modern luxury living room interior'):
            try:
                req = urllib.request.Request('https://api.pexels.com/v1/search?' + urllib.parse.urlencode({'query': query, 'per_page': max(2, n // 2), 'orientation': 'landscape', 'size': 'large'}), headers={'Authorization': key, 'User-Agent': 'GoRealty-brochure-kit'})
                for ph in json.load(urllib.request.urlopen(req, timeout=30))['photos']:
                    url = ph['src'].get('original'); f = d / f"pexels-{ph['id']}.jpg"
                    if not f.exists():
                        f.write_bytes(urllib.request.urlopen(urllib.request.Request(url, headers={'User-Agent': 'GoRealty-brochure-kit'}), timeout=90).read())
                    im = Image.open(f)
                    res.append({'file': f'stock/{f.name}', 'page': None, 'w': im.width, 'h': im.height, 'bytes': f.stat().st_size, 'original': True, 'stock': True,
                                'credit': f"Photo: {ph.get('photographer', '')} / Pexels", 'source_url': ph.get('url'), 'drawing': False, 'tag': 'gallery'})
            except Exception as e:
                print('  Pexels download failed:', e)
    if not res:
        pool = sorted((ROOT / 'public' / 'assets' / 'img' / 'stock').glob('*.jpg'))
        for f in pool[:n]:
            g = d / f.name; shutil.copy(f, g); im = Image.open(g)
            res.append({'file': f'stock/{g.name}', 'page': None, 'w': im.width, 'h': im.height, 'bytes': g.stat().st_size, 'original': True, 'stock': True, 'credit': 'Photo: Pexels', 'drawing': False, 'tag': 'gallery'})
    print(f'  only a few project photos in the brochure: added {len(res)} representative HD photos ({"Pexels" if key else "site stock pool"})')
    return res


def first(pattern, text, flags=re.I):
    m = re.search(pattern, text, flags)
    return m.group(1).strip() if m else None


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('folder', help='project folder (or a single PDF) on this computer')
    ap.add_argument('--slug', help='page name to use, e.g. fortune-one (default: from the project name)')
    ap.add_argument('--dpi', type=int, default=150, help='resolution of the page previews (default 150)')
    ap.add_argument('--stock', type=int, default=6, help='HD stock photos to add when the brochure has fewer than 4 photos (0 = none)')
    a = ap.parse_args()
    src = Path(a.folder.strip('"').replace('file:///', '')).expanduser()
    if not src.exists():
        sys.exit(f'Not found: {src}')
    files = [src] if src.is_file() else sorted(p for p in src.rglob('*') if p.is_file())
    pdfs = [p for p in files if p.suffix.lower() == '.pdf']
    pics = [p for p in files if p.suffix.lower() in PIC]
    det = next((p for p in files if p.name == 'details.json'), None)
    details = json.loads(det.read_text(encoding='utf-8')) if det else {}
    name = (details.get('project_name') or re.sub(r'\s*-\s*P\d{6,}.*$', '', (src.stem if src.is_file() else src.name))).strip()
    nice = name.title() if name.isupper() else name
    slug = a.slug or slugify(nice)
    out = OUT / slug
    if out.exists():
        old = out / 'project.json'
        if old.exists():
            shutil.copy(old, out / f'prev-{time.strftime("%m%d-%H%M")}.json')
        for d in ('pages', 'images'):
            shutil.rmtree(out / d, ignore_errors=True)
    (out / 'pages').mkdir(parents=True, exist_ok=True)
    (out / 'images').mkdir(parents=True, exist_ok=True)
    print(f'Project: {nice}  ->  brochures/{slug}/   ({len(pdfs)} PDF, {len(pics)} pictures)')

    pages, images, texts, seen = [], [], [], {}
    n_all = 0
    for pdf in pdfs:
        try:
            doc = pymupdf.open(pdf)
        except Exception as e:
            print('  could not open', pdf.name, e)
            continue
        print(f'  {pdf.name}: {doc.page_count} pages')
        xref_pages, masks = Counter(), set()
        for pg in doc:
            for im in pg.get_images(full=True):
                xref_pages[im[0]] += 1
                if im[1]:
                    masks.add(im[1])        # transparency masks of other pictures are not pictures
        for i, pg in enumerate(doc):
            n_all += 1
            k = f'{n_all:03d}'
            text = pg.get_text('text') or ''
            texts.append(f'===== page {n_all} ({pdf.name} p.{i + 1}) =====\n{text}')
            pix = pg.get_pixmap(dpi=a.dpi)
            big = out / 'pages' / f'page-{k}.jpg'
            pix.save(big, jpg_quality=88) if hasattr(pix, 'save') else pix.pil_save(big)
            im = Image.open(big)
            drawing, white = is_drawing(im)
            th = im.copy(); th.thumbnail((360, 360)); th.save(out / 'pages' / f't-{k}.jpg', quality=82)
            tg = tag_page(text, drawing, n_all - 1)
            hi = None
            if tg in ('floor_plan', 'master_plan') or (drawing and tg in ('location', 'other')):
                z = min(4.0, 3600 / max(pg.rect.width, pg.rect.height))
                hp = pg.get_pixmap(matrix=pymupdf.Matrix(z, z), alpha=False)
                hi = f'pages/hi-{k}.png'; hp.save(out / hi)
            pages.append({'hi': hi, 'n': n_all, 'file': f'pages/page-{k}.jpg', 'thumb': f'pages/t-{k}.jpg', 'source': f'{pdf.name} p.{i + 1}', 'w': im.width, 'h': im.height,
                          'words': len(text.split()), 'drawing': drawing, 'white': white, 'tag': tg})
            for info in pg.get_images(full=True):
                x = info[0]
                if xref_pages[x] >= 3 or x in masks:      # logos and page decorations repeat on many pages
                    continue
                try:
                    d = doc.extract_image(x)
                except Exception:
                    continue
                if not d or d['width'] < 500 or d['height'] < 350 or len(d['image']) < 25_000:
                    continue
                h = hashlib.md5(d['image']).hexdigest()
                if h in seen:
                    continue
                ext = d['ext'] if d['ext'] in ('jpg', 'jpeg', 'png', 'webp') else None
                if not ext:                  # JPX, JBIG2 etc.: browsers can't show them, so save a PNG copy
                    try:
                        pm = pymupdf.Pixmap(doc, x)
                        if pm.n - pm.alpha >= 4:
                            pm = pymupdf.Pixmap(pymupdf.csRGB, pm)
                        data, ext = pm.tobytes('png'), 'png'
                    except Exception:
                        continue
                else:
                    data = d['image']
                f = out / 'images' / f'p{n_all:03d}-{len(images) + 1:03d}.{ext}'   # short names: Windows paths have a length limit
                f.write_bytes(data)
                try:
                    pim = Image.open(f); pim.draft('RGB', (400, 400)); dr, wh = is_drawing(pim)
                except Exception:
                    dr, wh = False, 0
                seen[h] = f.name
                try:
                    q = Image.open(f).convert('L'); q.thumbnail((900, 900)); hist = q.histogram(); n = sum(hist)
                    mono = (sum(hist[:20]) + sum(hist[236:])) / n
                    sharp = round(ImageStat.Stat(q.filter(ImageFilter.FIND_EDGES)).var[0], 1)
                except Exception:
                    mono, sharp = 0, 0
                if mono > .97:              # flat black-and-white shapes: masks or stencils, not pictures
                    f.unlink(); continue
                images.append({'sharp': sharp, 'file': f'images/{f.name}', 'page': n_all, 'w': d['width'], 'h': d['height'], 'bytes': len(data), 'original': ext == d['ext'],
                               'drawing': dr, 'tag': ('floor_plan' if pages[-1]['tag'] == 'floor_plan' else pages[-1]['tag'] if pages[-1]['tag'] in ('master_plan', 'location') else 'skip') if dr else ('gallery' if d['width'] >= 900 else 'skip')})
            if tg == 'gallery' and not any(i['page'] == n_all and i['w'] >= 1200 for i in images):
                z = min(4.0, 3000 / max(pg.rect.width, pg.rect.height))
                fp = out / 'images' / f'page{k}.jpg'
                pg.get_pixmap(matrix=pymupdf.Matrix(z, z), alpha=False).save(fp, jpg_quality=94)
                pim = Image.open(fp)
                images.append({'file': f'images/{fp.name}', 'page': n_all, 'w': pim.width, 'h': pim.height, 'bytes': fp.stat().st_size, 'original': False, 'whole_page': True, 'drawing': False, 'tag': 'gallery'})
        doc.close()
    for p in pics:
        data = p.read_bytes()
        h = hashlib.md5(data).hexdigest()
        if h in seen:
            continue
        f = out / 'images' / f'f{len(images) + 1:03d}{p.suffix.lower()}'
        f.write_bytes(data)
        try:
            pim = Image.open(f); w, hh = pim.size; dr, _ = is_drawing(pim)
        except Exception:
            continue
        seen[h] = f.name
        low = p.stem.lower()
        tag = 'master_plan' if re.search(r'master|site|layout', low) else 'floor_plan' if re.search(r'bhk|type|unit|flat|typical', low) else 'other_plan' if re.search(r'plan|floor|terrace|club', low) else ('gallery' if not dr else 'other_plan')
        images.append({'file': f'images/{f.name}', 'page': None, 'from_folder': p.name, 'w': w, 'h': hh, 'bytes': len(data), 'original': True, 'drawing': dr, 'tag': tag})
    # ---- too few project photos: add licence-free HD photos ----
    stock = []
    photos = [i for i in images if i['tag'] == 'gallery' and i['w'] >= 1200]
    if len(photos) < 4 and a.stock:
        stock = add_stock(out, nice, (details.get('property_type') or 'apartment'), a.stock)
        images += stock
    # the sharpest large landscape project photo goes at the top of the page (change it in the review screen)
    cands = [i for i in images if i['tag'] == 'gallery' and not i.get('stock') and i['w'] >= 1400 and i['w'] >= i['h'] * 1.2]
    if cands:
        max(cands, key=lambda i: i.get('sharp', 0) * min(i['w'], 4000))['tag'] = 'hero'
    (out / 'text.txt').write_text('\n\n'.join(texts), encoding='utf-8')

    # ---- facts from the text, each with the page it came from ----
    found = {}
    def note(field, value, page):
        if value is None or value == '':
            return
        found.setdefault(field, [])
        if all(v['value'] != value for v in found[field]):
            found[field].append({'value': value, 'page': page})
    for k, block in enumerate(texts):
        t = block.split('\n', 1)[1] if '\n' in block else block
        pn = k + 1
        for m in RERA.finditer(t):
            note('rera', m.group(0).replace(' ', ''), pn)
        for m in BHK.finditer(t):
            note('config', f"{m.group(1)}{' & ' + m.group(2) if m.group(2) else ''} BHK", pn)
        for m in SFT.finditer(t):
            v = float(m.group(1).replace(',', ''))
            if 350 <= v <= 15000:
                note('sizes', int(round(v)), pn)
        for pat, field in [(r'(\d+(?:\.\d+)?)\s*acres?', 'acres'), (r'(\d+)\s*(?:high[\s-]*rise\s*)?(?:towers|blocks)\b', 'towers'),
                           (r'\b(G\s*\+\s*\d+|B\s*\+\s*G\s*\+\s*\d+|\d+\s*B\s*\+\s*G\s*\+\s*\d+)', 'floors'), (r'(\d{2})\s*(?:floors|storeys|storied|stories)', 'floors'),
                           (r'(\d{2,5})\s*(?:units|apartments|homes|residences|flats|villas)\b', 'units_total'),
                           (r'(?:possession|completion|handover)[^\n]{0,30}?((?:jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)[a-z]*[\s,\'-]*20\d\d|20\d\d)', 'possession'),
                           (r'([^\n]{0,80}hyderabad[^\n]{0,40}\b50\d{4})', 'address'), (r'([^\n]{10,90}\b50\d{4})\b', 'address')]:
            for m in re.finditer(pat, t, re.I):
                note(field, re.sub(r'\s+', ' ', m.group(1)).strip(' ,.-'), pn)
        low = t.lower()
        for am in AMENITIES:
            if am in low:
                note('amenities', am.title(), pn)

    # ---- unit types: from plan pages and from picture names such as Type-A-3BHK-1796sqft.jpg ----
    units = []
    for im in images:
        if im['tag'] != 'floor_plan' or not im.get('from_folder'):
            continue
        s = im['from_folder']
        sz = re.search(r'(\d{3,5})\s*(?:sq\.?ft|sqft|sft)', s, re.I)
        bk = re.search(r'(\d(?:\.5)?)\s*bhk', s, re.I)
        ty = re.search(r'type[\s_-]*([A-Z0-9]+)', s, re.I)
        units.append({'label': f"Type {ty.group(1).upper()}" if ty else Path(s).stem.replace('-', ' '), 'bhk': f'{bk.group(1)} BHK' if bk else '', 'sft': int(sz.group(1)) if sz else None,
                      'facing': '', 'plan': im['file'], 'source': f'picture {s}'})
    if not units:
        for p in pages:
            if p['tag'] != 'floor_plan':
                continue
            t = texts[p['n'] - 1].split('\n', 1)[-1]
            sizes = [int(round(float(m.group(1).replace(',', '')))) for m in SFT.finditer(t) if 350 <= float(m.group(1).replace(',', '')) <= 15000]
            bk = BHK.search(t); fc = FACE.search(t)
            plan = next((i['file'] for i in images if i['page'] == p['n'] and i['tag'] == 'floor_plan'), p['file'])
            units.append({'label': f"Plan, page {p['n']}", 'bhk': f'{bk.group(1)} BHK' if bk else '', 'sft': max(sizes) if sizes else None,
                          'facing': (fc.group(0).split()[0].title() + ' facing') if fc else '', 'plan': plan, 'source': f'page {p["n"]}'})

    reg = (details.get('rera_registrations') or [{}])[0]
    pick = lambda f: found[f][0]['value'] if found.get(f) else None
    sizes = sorted({u['sft'] for u in units if u['sft']} or {v['value'] for v in found.get('sizes', [])})
    facts = {
        'name': nice, 'builder': (details.get('promoter_name') or '').title(), 'type': details.get('property_type') or ('villa' if 'villa' in name.lower() else 'apartment'),
        'config': pick('config') or '', 'sizes_sft': [sizes[0], sizes[-1]] if sizes else [],
        'locality': (details.get('village') or '').title(), 'city': 'Hyderabad', 'address': next((v['value'] for v in found.get('address', []) if (details.get('village') or '~').lower() in v['value'].lower()), ''),
        'rera': details.get('rera_numbers') or pick('rera') or '', 'possession': (reg.get('proposed_completion') or '')[:7] or pick('possession') or '',
        'approval': reg.get('approval_authority') or '', 'towers': details.get('buildings') or pick('towers') or '', 'floors': pick('floors') or '',
        'acres': pick('acres') or '', 'total_units': details.get('total_units') or pick('units_total') or '', 'description': '',
        'amenities': [v['value'] for v in found.get('amenities', [])][:24], 'show_price': False, 'rate_psf': details.get('latest_avg_psf') or None,
    }
    proj = {'slug': slug, 'source_folder': str(src), 'imported': time.strftime('%Y-%m-%d %H:%M'), 'status': 'imported', 'facts': facts, 'found': found, 'units': units,
            'pages': pages, 'images': images, 'brochure': str(pdfs[0]) if pdfs else '', 'atlas': {k: details.get(k) for k in ('atlas_project_id', 'latest_avg_psf', 'latest_quarter', 'units_booked')} if details else {}}
    (out / 'project.json').write_text(json.dumps(proj, indent=1, ensure_ascii=False), encoding='utf-8')
    idx = OUT / 'index.json'
    allp = json.loads(idx.read_text(encoding='utf-8')) if idx.exists() else {}
    allp[slug] = {'name': nice, 'imported': proj['imported'], 'status': 'imported'}
    idx.write_text(json.dumps(allp, indent=1, ensure_ascii=False), encoding='utf-8')
    tags = Counter(p['tag'] for p in pages)
    print(f'  pages: {dict(tags)}')
    print(f'  pictures: {len(images)} ({sum(i["tag"] == "gallery" for i in images)} for the gallery, {sum(i["tag"] == "floor_plan" for i in images)} plans)')
    print(f'  units found: {len(units)}; facts: ' + ', '.join(f'{k}={v}' for k, v in facts.items() if v and k not in ('amenities', 'description')))
    print(f'\nNext: open http://localhost:3000/brochure-review.html?p={slug}  to check, then press "Build page".')


if __name__ == '__main__':
    main()
