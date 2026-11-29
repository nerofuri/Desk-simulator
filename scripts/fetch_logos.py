#!/usr/bin/env python3
"""
fetch_logos.py: build generic company logos from openly licensed icon sets.

For each fictional company, the script searches the Iconify API for an icon that
matches the company's industry keywords, downloads it, and composes:
  logos/<id>.svg          square logo mark (gradient tile + icon)
  logos/<id>-lockup.svg   mark + company name (wordmark)
  logos/attribution.json  which icon, which set, and its licence
  logos/preview.html      a gallery to review everything

Only general-purpose icon sets with permissive licences are used (MIT, ISC,
Apache 2.0). Brand-logo sets (Simple Icons, "logos", Devicon and similar) are
never searched, so the script cannot pull a real company's trademark.

Uses only the Python standard library. Example:
  python3 scripts/fetch_logos.py                     # all built-in companies
  python3 scripts/fetch_logos.py --only c3 c7        # just two companies
  python3 scripts/fetch_logos.py --companies my.json --out public/logos
  python3 scripts/fetch_logos.py --seed 7            # different icon picks

my.json format: [{"id":"c1","name":"Acme Ltd","keywords":["truck","box"],"colors":["#14532D","#F59E0B"]}]
"""
import argparse, json, os, random, re, sys, time, urllib.parse, urllib.request
from html import escape

API = "https://api.iconify.design"
# Permissively licensed, general-purpose icon sets (no brand logos).
SAFE_SETS = ["tabler", "lucide", "ph", "mdi", "material-symbols", "carbon", "heroicons", "iconoir", "solar", "mingcute"]
# Never used: these contain real company logos/trademarks.
BLOCKED_SETS = {"logos", "simple-icons", "devicon", "devicon-plain", "skill-icons", "cib", "bxl", "fa-brands", "fa6-brands", "ri", "akar-icons"}
SAFE_LICENSES = re.compile(r"\b(MIT|ISC|Apache|CC0|CC BY 4\.0|OFL)\b", re.I)

COMPANIES = [
    ("c1", "Ebi & Sons Logistics", ["truck", "package", "delivery"], ["#14532D", "#F59E0B"]),
    ("c2", "PixelPatch Studio", ["palette", "brush", "pixel"], ["#DB2777", "#06B6D4"]),
    ("c3", "QuickBasket Stores", ["basket", "shopping cart", "store"], ["#EA580C", "#DC2626"]),
    ("c4", "Brightline Realty", ["home", "building", "key"], ["#1E3A8A", "#F59E0B"]),
    ("c5", "Lumen Clinics", ["stethoscope", "medical cross", "heartbeat"], ["#0F766E", "#5EEAD4"]),
    ("c6", "Harbor & Pine Insurance", ["shield", "umbrella", "tree"], ["#14532D", "#1E3A8A"]),
    ("c7", "Corvane Bank", ["bank", "building columns", "vault"], ["#0B1F3A", "#C9A227"]),
    ("c8", "Atlas Freight Group", ["globe", "ship", "container"], ["#1E40AF", "#F97316"]),
    ("c9", "Northwind Telecom", ["antenna", "signal", "wifi"], ["#0369A1", "#22D3EE"]),
    ("c10", "Meridian Health Systems", ["heart pulse", "health", "activity"], ["#7E22CE", "#EC4899"]),
    ("c11", "Orbital Cloud", ["planet", "cloud", "orbit"], ["#4338CA", "#A78BFA"]),
    ("c12", "Halcyon Global Consulting", ["bird", "compass", "briefcase"], ["#0F766E", "#111827"]),
    ("c13", "Nimbus Learn", ["book", "school", "graduation cap"], ["#0284C7", "#FACC15"]),
    ("c14", "Tidewater Hospital Group", ["hospital", "first aid", "wave"], ["#1D4ED8", "#EF4444"]),
    ("c15", "Mango Mart Online", ["fruit", "shopping bag", "cart"], ["#F59E0B", "#16A34A"]),
    ("c16", "Ledgerline Pay", ["wallet", "credit card", "coins"], ["#047857", "#111827"]),
    ("c17", "Delta Basin Energy Services", ["flame", "oil", "energy"], ["#991B1B", "#F97316"]),
    ("c18", "Skybridge Airways", ["plane", "airplane", "flight"], ["#0C4A6E", "#38BDF8"]),
    ("c19", "Lumora Labs", ["sparkles", "sun", "bulb"], ["#6D28D9", "#C4B5FD"]),
    ("c20", "TagWise Data", ["tag", "label", "database"], ["#0F766E", "#2DD4BF"]),
    ("c21", "Northstar Language AI", ["message", "chat", "language"], ["#1D4ED8", "#FBBF24"]),
    ("c22", "OpticForge Vision", ["eye", "camera", "aperture"], ["#C2410C", "#FDBA74"]),
    ("c23", "Veritas AI Assurance", ["shield check", "badge check", "verified"], ["#065F46", "#34D399"]),
    ("c24", "Synapse Research Institute", ["network", "atom", "flask"], ["#3730A3", "#818CF8"]),
    ("c25", "Polaris Enterprise AI", ["star", "north star", "compass"], ["#0F172A", "#38BDF8"]),
    ("c26", "Cortexa Machine Learning", ["brain", "chart line", "cpu"], ["#B91C1C", "#FCA5A5"]),
    ("c27", "PeopleFirst Consulting", ["users", "people", "handshake"], ["#BE185D", "#F9A8D4"]),
    ("c28", "Insightly Analytics", ["chart bar", "analytics", "search"], ["#0E7490", "#67E8F9"]),
    ("c29", "DataBridge Africa", ["bridge", "database", "link"], ["#1D4ED8", "#F59E0B"]),
]

UA = {"User-Agent": "desk-simulator-logo-builder/1.0"}


def get(url, as_json=True, retries=3):
    for i in range(retries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=20) as r:
                data = r.read().decode("utf-8")
                return json.loads(data) if as_json else data
        except Exception as e:  # network hiccup: back off and retry
            if i == retries - 1:
                raise RuntimeError(f"GET {url} failed: {e}")
            time.sleep(1.5 * (i + 1))


def licences(sets):
    info = get(f"{API}/collections?prefixes={','.join(sets)}")
    out = {}
    for prefix, meta in info.items():
        lic = (meta.get("license") or {})
        out[prefix] = {"set": meta.get("name", prefix), "license": lic.get("title", "unknown"), "license_url": lic.get("url", ""), "author": (meta.get("author") or {}).get("name", "")}
    return out


def find_icon(keywords, sets, rng):
    for kw in keywords:
        q = urllib.parse.urlencode({"query": kw, "limit": 32, "prefixes": ",".join(sets)})
        res = get(f"{API}/search?{q}")
        icons = [i for i in res.get("icons", []) if i.split(":")[0] in sets and i.split(":")[0] not in BLOCKED_SETS]
        if icons:
            # prefer filled / bold variants: they read better on a coloured tile
            icons.sort(key=lambda i: (0 if re.search(r"fill|bold|solid", i) else 1))
            top = icons[: min(6, len(icons))]
            return rng.choice(top), kw
    return None, None


def icon_svg(icon_id, color="#ffffff"):
    prefix, name = icon_id.split(":", 1)
    return get(f"{API}/{prefix}/{name}.svg?color={urllib.parse.quote(color)}&width=64&height=64", as_json=False)


def inner(svg):
    """Return the icon's viewBox and inner markup so it can be nested."""
    vb = re.search(r'viewBox="([^"]+)"', svg)
    body = re.sub(r"^.*?<svg[^>]*>|</svg>\s*$", "", svg, flags=re.S)
    return (vb.group(1) if vb else "0 0 24 24"), body


def mark_svg(cid, colors, icon):
    vb, body = inner(icon)
    c1, c2 = colors
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="96" height="96">'
            f'<defs><linearGradient id="g{cid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>'
            f'<rect width="48" height="48" rx="12" fill="url(#g{cid})"/>'
            f'<svg x="10" y="10" width="28" height="28" viewBox="{vb}">{body}</svg></svg>')


def lockup_svg(cid, name, colors, icon):
    vb, body = inner(icon)
    c1, c2 = colors
    words = name.split(" ")
    first, rest = escape(words[0]), escape(" ".join(words[1:]))
    width = 64 + int(len(name) * 13.5)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {width} 48" height="48">'
            f'<defs><linearGradient id="l{cid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient></defs>'
            f'<rect width="48" height="48" rx="12" fill="url(#l{cid})"/><svg x="10" y="10" width="28" height="28" viewBox="{vb}">{body}</svg>'
            f'<text x="60" y="31" font-family="Inter, Helvetica, Arial, sans-serif" font-size="22" font-weight="700">'
            f'<tspan fill="{c1}">{first}</tspan><tspan fill="#0f172a" font-weight="500"> {rest}</tspan></text></svg>')


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--out", default="logos", help="output folder (default: logos)")
    ap.add_argument("--companies", help="JSON file of companies (see docstring); default: the game's 29 companies")
    ap.add_argument("--only", nargs="*", help="only these company ids")
    ap.add_argument("--sets", default=",".join(SAFE_SETS), help="comma-separated icon sets to search")
    ap.add_argument("--seed", type=int, default=1, help="change to get different icon picks")
    a = ap.parse_args()

    sets = [s for s in a.sets.split(",") if s and s not in BLOCKED_SETS]
    comps = COMPANIES
    if a.companies:
        comps = [(c["id"], c["name"], c["keywords"], c["colors"]) for c in json.load(open(a.companies))]
    if a.only:
        comps = [c for c in comps if c[0] in a.only]
    os.makedirs(a.out, exist_ok=True)

    lic = licences(sets)
    sets = [s for s in sets if s in lic and SAFE_LICENSES.search(lic[s]["license"])]
    if not sets:
        sys.exit("No icon sets with a permissive licence are available.")
    print("Using icon sets:", ", ".join(f"{s} ({lic[s]['license']})" for s in sets))

    rng = random.Random(a.seed)
    attribution, cards = [], []
    for cid, name, kws, colors in comps:
        try:
            icon_id, kw = find_icon(kws, sets, rng)
            if not icon_id:
                print(f"  {cid} {name}: no icon found for {kws}")
                continue
            svg = icon_svg(icon_id)
            open(os.path.join(a.out, f"{cid}.svg"), "w").write(mark_svg(cid, colors, svg))
            open(os.path.join(a.out, f"{cid}-lockup.svg"), "w").write(lockup_svg(cid, name, colors, svg))
            p = icon_id.split(":")[0]
            attribution.append({"company": cid, "name": name, "icon": icon_id, "matched": kw, **lic[p]})
            cards.append(f'<figure><img src="{cid}.svg" width="72"><img src="{cid}-lockup.svg" height="40"><figcaption>{escape(name)}<br><small>{icon_id} · {escape(lic[p]["license"])}</small></figcaption></figure>')
            print(f"  {cid} {name}: {icon_id} ({lic[p]['license']})")
            time.sleep(0.15)  # be polite to the public API
        except Exception as e:
            print(f"  {cid} {name}: skipped ({e})")
    json.dump(attribution, open(os.path.join(a.out, "attribution.json"), "w"), indent=2)
    open(os.path.join(a.out, "preview.html"), "w").write(
        "<!doctype html><meta charset=utf-8><title>Logos</title><style>body{font-family:system-ui;margin:24px;background:#f8fafc}"
        "main{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:14px}figure{margin:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:14px;display:grid;gap:10px}"
        "small{color:#64748b}</style><h1>Generated logos</h1><main>" + "".join(cards) + "</main>")
    print(f"\nDone: {len(attribution)} logos in {a.out}/ (see preview.html and attribution.json)")


if __name__ == "__main__":
    main()
