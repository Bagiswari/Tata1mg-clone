"""Copy the official Tata 1mg price of every test and package into the site data.

Reads the price box of each official page (the URL in tools/data/details.json, the page
1mg shows with no city chosen) and writes it into:
  - assets/js/lab-tests-data.js       (tests: price, plus mrp and discount when 1mg shows a discount)
  - tools/data/health-packages.json   (packages: the same fields)
Packages marked "special": true are ours only (not on 1mg); their price is never changed here.
Then rebuild the pages:

    python tools/update_prices.py
    python tools/build_lab_tests_page.py
    python tools/build_package_pages.py
    python tools/build_detail_pages.py

Prices on the homepage, city pages and blog posts are written by hand: update them too.
"""
import json
import re
import sys
import time
import urllib.request

from site_parts import ROOT, load_details

UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36'
TESTS_JS = ROOT / 'assets/js/lab-tests-data.js'
PACKAGES_JSON = ROOT / 'tools/data/health-packages.json'
# Official pages of tests that have no entry in details.json.
EXTRA_URLS = {
    'Hemoglobin HPLC / Electrophoresis': 'https://www.1mg.com/labs/test/hemoglobin-hplc-electrophoresis-1694',
    'Anti Thyroglobulin Antibody': 'https://www.1mg.com/labs/test/anti-thyroglobulin-antibody-2174',
}


def rupees(s):
    """'₹2429' → '₹2,429' (the site's style)."""
    return f'₹{int(re.sub(r"[^0-9]", "", s)):,}'


def official_price(url):
    """{'price', 'mrp'?, 'discount'?} from the price box of an official 1mg page."""
    req = urllib.request.Request(url, headers={'User-Agent': UA, 'Accept-Language': 'en-IN,en;q=0.9'})
    with urllib.request.urlopen(req, timeout=40) as r:
        page = r.read().decode('utf-8', 'replace')
    i = page.index('{"type":"price_box"')
    box = json.JSONDecoder().raw_decode(page, i)[0]['data']['price']
    return price_fields(box)


def price_fields(box):
    """1mg price box → our fields. MRP only when there is no discounted price."""
    suffix = re.sub(r'<[^>]+>', '', box.get('priceSuffix') or '').strip()  # e.g. 'onwards'
    if box.get('discountedPrice'):
        fields = dict(price=rupees(box['discountedPrice']), mrp=rupees(box['mrp']), discount=box['discount'].upper())
    else:
        fields = dict(price=rupees(box['mrp']))
    if suffix:
        fields['price'] += ' ' + suffix
    return fields


def set_price(item, fields):
    for k in ('price', 'mrp', 'discount'):
        item.pop(k, None)
    item.update(fields)


def update(lookup):
    """lookup(kind, name, url) → price fields, or None to leave the item as it is."""
    details = load_details()
    text = TESTS_JS.read_text(encoding='utf-8')
    a, b = text.index('['), text.rindex(']') + 1
    cats = json.loads(text[a:b])
    missing = []
    for c in cats:
        for t in c['tests']:
            url = (details['tests'].get(t['name']) or {}).get('url') or EXTRA_URLS.get(t['name'])
            fields = url and lookup('tests', t['name'], url)
            if fields:
                set_price(t, fields)
            else:
                missing.append(t['name'])
    TESTS_JS.write_text(text[:a] + json.dumps(cats, indent=4, ensure_ascii=False) + text[b:], encoding='utf-8', newline='')

    groups = json.loads(PACKAGES_JSON.read_text(encoding='utf-8'))
    for g in groups:
        for p in g['packages']:
            if p.get('special'):
                continue
            url = (details['packages'].get(p['name']) or {}).get('url')
            fields = url and lookup('packages', p['name'], url)
            if fields:
                set_price(p, fields)
            else:
                missing.append(p['name'])
    PACKAGES_JSON.write_text(json.dumps(groups, indent=2, ensure_ascii=False) + '\n', encoding='utf-8', newline='')
    print('No official price found for:', ', '.join(missing) if missing else 'none')


def live(kind, name, url):
    try:
        fields = official_price(url)
    except Exception as e:  # leave the old price; reported at the end
        print('  failed:', name, e)
        return None
    print(name, fields)
    time.sleep(1)
    return fields


if __name__ == '__main__':
    sys.stdout.reconfigure(encoding='utf-8')
    update(live)
