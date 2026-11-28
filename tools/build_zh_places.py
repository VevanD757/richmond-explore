#!/usr/bin/env python3
"""Build js/places-zh.js: Chinese-friendly places in Richmond from OpenStreetMap data.

A place is included when OpenStreetMap shows at least one of:
  - Chinese / Cantonese / Taiwanese / Sichuan / hot pot / dim sum cuisine
  - a Chinese-language name (name:zh etc.)
  - Taiwanese-style bubble tea
  - it is one of Richmond's Asian shopping centres or a Chinese community centre
Languages spoken by staff are NOT verified; the app says so.
Input: data/osm-food.json, data/osm-places.json (© OpenStreetMap contributors, ODbL)."""
import json, os, re
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
food = json.load(open(os.path.join(ROOT, 'data', 'osm-food.json')))
other = json.load(open(os.path.join(ROOT, 'data', 'osm-places.json')))
B = dict(s=49.08, n=49.24, w=-123.26, e=-122.94)
CJK = re.compile(r'[一-鿿]')
ZH_CUISINE = {'chinese': 'Chinese', 'cantonese': 'Cantonese', 'taiwanese': 'Taiwanese', 'hotpot': 'Hot pot', 'hot_pot': 'Hot pot', 'dim_sum': 'Dim sum',
              'sichuan': 'Sichuan', 'szechuan': 'Sichuan', 'hong_kong': 'Hong Kong style', 'shanghai': 'Shanghainese', 'hunan': 'Hunan', 'dumpling': 'Dumplings',
              'northern_chinese': 'Northern Chinese', 'beijing': 'Beijing', 'xinjiang': 'Xinjiang', 'bubble_tea': 'Bubble tea'}
EXTRA = {'noodle': 'Noodles', 'seafood': 'Seafood', 'barbecue': 'BBQ', 'dessert': 'Dessert', 'tea': 'Tea', 'cake': 'Cake', 'bakery': 'Bakery'}
ZH_MALL = re.compile(r'aberdeen|parker place|yaohan|president plaza|empire centre|fairchild|continental (centre|center)|pacific plaza|admiralty|central square|union square|alexandra|cosmo plaza|wenda', re.I)
ZH_SHOP = re.compile(r't ?& ?t|chinese|oriental|great wall|dragon|golden|lucky|happy|china|hong kong|taiwan|canton|shanghai|szechuan|sichuan|beijing|dim sum|wonton|won ton|congee|bbq house|noodle', re.I)

def street(a):
    road = a.get('road', '')
    road = re.sub(r'^Number (\d) Road', r'No. \1 Rd', road).replace(' Road', ' Rd').replace(' Street', ' St').replace(' Avenue', ' Ave').replace(' Highway', ' Hwy').replace(' Boulevard', ' Blvd')
    return (a.get('house_number', '') + ' ' + road).strip() if road else ''

def zh_name(p):
    n = p.get('names') or {}
    for k in ('name:zh-Hant', 'name:zh-Hans', 'name:zh', 'name:yue', 'name:zh-HK', 'name:zh-TW'):
        if n.get(k) and CJK.search(n[k]): return n[k]
    for v in n.values():
        if CJK.search(v or ''): return v
    return None

out, seen = [], []
for key, p in list(food.items()) + [(k, dict(v, extra={}, names={})) for k, v in other.items()]:
    a = p.get('addr') or {}
    if not p.get('name') or a.get('city') != 'Richmond' or not (B['s'] < p['lat'] < B['n'] and B['w'] < p['lng'] < B['e']): continue
    t = p.get('type'); cuis = [c.strip() for c in (p.get('extra', {}).get('cuisine') or '').split(';') if c.strip()]
    nz = zh_name(p); name = p['name']
    zc = [ZH_CUISINE[c] for c in cuis if c in ZH_CUISINE]
    reason = None
    if t == 'mall' and ZH_MALL.search(name): kind, reason = 'mall', 'Asian shopping centre with many Mandarin- and Cantonese-speaking businesses'
    elif re.search(r'chinese cultural centre', name, re.I): kind, reason = 'culture', 'Chinese community and cultural centre'
    elif t == 'supermarket' and re.search(r'h ?mart', name, re.I): continue  # Korean supermarket
    elif t == 'supermarket' and re.search(r't ?& ?t|chinese|oriental|asia|osaka', name, re.I): kind, reason = 'supermarket', 'Asian supermarket with Chinese-language signage and products'
    elif t == 'supermarket' and nz: kind, reason = 'supermarket', 'Has a Chinese-language name'
    elif t in ('restaurant', 'fast_food', 'cafe', 'bakery', 'tea', 'pastry'):
        kind = {'restaurant': 'restaurant', 'fast_food': 'restaurant', 'cafe': 'cafe', 'bakery': 'bakery', 'pastry': 'bakery', 'tea': 'tea'}[t]
        if 'bubble_tea' in cuis or re.search(r'bubble|boba|chatime|coco fresh|presotea|sharetea|gong cha|yifang|tiger sugar|the alley|chicha|xing fu|truedan|ten ren|kungfu tea|meet fresh|heytea', name, re.I):
            kind, reason = 'tea', 'Taiwanese-style bubble tea and drinks'
        elif zc: reason = 'Serves Chinese cuisine'
        elif nz: reason = 'Has a Chinese-language name'
        elif kind == 'restaurant' and ZH_SHOP.search(name) and not cuis: reason = 'Chinese-style restaurant'
    if not reason: continue
    if any(abs(q['lat'] - p['lat']) < 0.0003 and abs(q['lng'] - p['lng']) < 0.0004 and q['name'] == name for q in seen): continue
    cuisine = list(dict.fromkeys(zc + [EXTRA[c] for c in cuis if c in EXTRA]))[:3]
    icon = {'mall': 'bags', 'supermarket': 'cart', 'tea': 'bubbletea', 'bakery': 'food', 'cafe': 'tea', 'culture': 'city'}.get(kind) or ('bowl' if re.search(r'noodle|ramen|congee|pho', name + ' '.join(cuis), re.I) else 'cooking' if re.search(r'hot ?pot', name + ' '.join(cuis), re.I) else 'food')
    rec = dict(id=f'z{len(out) + 1}', name=name, kind=kind, icon=icon, lat=round(p['lat'], 5), lng=round(p['lng'], 5), addr=street(a), hood=a.get('neighbourhood') or a.get('quarter') or a.get('suburb') or '', reason=reason)
    if nz: rec['nameZh'] = nz
    if cuisine: rec['cuisine'] = cuisine
    seen.append(p); out.append(rec)

js = '/* GENERATED by tools/build_zh_places.py — Chinese-friendly places in Richmond.\n   Source: OpenStreetMap (© OpenStreetMap contributors, ODbL). Staff languages are not verified. */\nRX.PLACES = [\n' + ',\n'.join('  ' + json.dumps(o, ensure_ascii=False) for o in out) + '\n];\n'
open(os.path.join(ROOT, 'js', 'places-zh.js'), 'w').write(js)
from collections import Counter
print(len(out), dict(Counter(o['kind'] for o in out)), dict(Counter(o['reason'] for o in out)))
