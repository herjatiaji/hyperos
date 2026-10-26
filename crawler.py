#!/usr/bin/env python3
"""
HYPERPULSE - Real Netizen Sentiment Crawler & Web Injector (v3)
=============================================================================
HANYA data asli hasil request langsung ke sumber publik. TIDAK ADA data seed /
hardcoded / random. Teks komentar disimpan verbatim (tidak diubah).

Sumber yang benar-benar berjalan (tanpa login):
  reddit        -> Reddit via Pullpush API (komentar & thread, skor asli)
  mastodon      -> Mastodon hashtag timeline (pengganti X, publik)
  lemmy         -> Lemmy comment search (lemmy.world)
  stackexchange -> Android StackExchange (pertanyaan HyperOS/Xiaomi)
  x             -> X via instance Nitter (best effort, sering diblokir)

Tidak didukung tanpa login/anti-bot: Facebook Group, Quora (--url hanya bisa
membaca halaman PUBLIK lewat meta tag Open Graph).
"""
import sys, os, re, json, time, argparse, html, urllib.parse
from datetime import datetime, timezone

import requests
try:
    from bs4 import BeautifulSoup
except ImportError:
    BeautifulSoup = None

if sys.platform == "win32":
    try:
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
        sys.stderr.reconfigure(encoding='utf-8', errors='replace')
    except Exception:
        pass

UA = {'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
      'Accept-Language': 'id-ID,id;q=0.9,en;q=0.8'}

class C:
    CYAN = '\033[96m'; GREEN = '\033[92m'; YELLOW = '\033[93m'; RED = '\033[91m'
    RESET = '\033[0m'; BOLD = '\033[1m'

RELEVANT = ['hyperos', 'hyper os', 'miui']  # harus membahas OS-nya, bukan sekadar merek
MIN_LEN = 40

# ----------------------------------------------------------------------------
# Analisis (lexicon sederhana, hasilnya ESTIMASI otomatis, bukan label manusia)
# ----------------------------------------------------------------------------
POS = ['lancar', 'mulus', 'stabil', 'enak', 'bagus', 'smooth', 'fast', 'cepat', 'fixed', 'love', 'worth it',
       'adem', 'hemat', 'mantap', 'cakep', 'puas', 'keren', 'rapi', 'ringan', 'responsif', 'fluid', 'awesome',
       'great', 'better', 'improvement', 'impressive', 'happy', 'recommend', 'juara', 'good', 'nice', 'works well']
NEG = ['boros', 'bug', 'lag', 'panas', 'iklan', 'bloatware', 'drain', 'lemot', 'restart', 'crash', 'stutter',
       'kecewa', 'parah', 'rusak', 'benci', 'gagal', 'freeze', 'hang', 'delay', 'patah', 'buruk', 'downgrade',
       'hate', 'trash', 'awful', 'terrible', 'worst', 'unusable', 'disappointed', 'ads', 'broken', 'issue',
       'problem', 'annoying', 'ribet', 'nyusahin', 'overheat', 'bootloop', 'sucks']
CATS = {
    'battery': ['baterai', 'battery', 'drain', 'sot', 'charger', 'charging', 'boros', 'suhu', 'panas', 'thermal', 'overheat'],
    'performance': ['performa', 'performance', 'fps', 'game', 'gaming', 'lag', 'animasi', 'animation', 'smooth', 'fluid', 'speed', 'ram', 'chipset', 'snapdragon', 'dimensity'],
    'bloatware': ['iklan', 'ads', 'getapps', 'glance', 'msa', 'bloat', 'spam', 'debloat', 'adware'],
    'bugs': ['bug', 'crash', 'force close', 'restart', 'freeze', 'wifi', 'bluetooth', 'error', 'glitch', 'gagal', 'bootloader', 'unlock', 'ubl', 'bootloop', 'notification', 'notifikasi'],
    'ui_customization': ['lockscreen', 'lock screen', 'control center', 'tema', 'theme', 'font', 'blur', 'launcher', 'widget', 'icon', 'wallpaper', 'customiz'],
    'ecosystem': ['interconnect', 'tablet', 'pad', 'sync', 'share', 'airdrop', 'connect', 'laptop', 'ecosystem', 'ekosistem', 'watch', 'band'],
}
OS_CMP = {
    'Samsung One UI': ['one ui', 'oneui', 'samsung', 'galaxy'],
    'ColorOS / OxygenOS': ['coloros', 'oxygenos', 'oppo', 'oneplus', 'realme'],
    'Nothing OS': ['nothing os', 'nothing phone'],
    'Apple iOS': ['ios', 'iphone', 'apple'],
    'Google Pixel UI': ['pixel', 'stock android'],
    'MIUI 14': ['miui'],
}

def analyze_sentiment(t):
    t = t.lower()
    p = sum(1 for w in POS if w in t); n = sum(1 for w in NEG if w in t)
    return 'positive' if p > n else 'negative' if n > p else 'neutral'

def detect_category(t):
    t = t.lower()
    s = {c: sum(1 for k in ks if k in t) for c, ks in CATS.items()}
    s = {c: v for c, v in s.items() if v}
    return max(s, key=s.get) if s else 'performance'

def detect_os(t):
    t = t.lower()
    for name, ks in OS_CMP.items():
        if any(k in t for k in ks):
            return name
    return ''

def detect_device(t):
    t = t.lower()
    for key, name in [('poco x6 pro', 'POCO X6 Pro 5G'), ('poco f6', 'POCO F6'), ('poco f5', 'POCO F5'),
                      ('xiaomi 14 ultra', 'Xiaomi 14 Ultra'), ('xiaomi 14', 'Xiaomi 14'), ('xiaomi 13t', 'Xiaomi 13T'),
                      ('redmi note 13', 'Redmi Note 13 Series'), ('redmi note 12', 'Redmi Note 12'),
                      ('xiaomi pad', 'Xiaomi Pad Series'), ('poco', 'POCO Smartphone'), ('redmi', 'Redmi Series')]:
        if key in t:
            return name
    return 'Xiaomi Device'

def is_relevant(t):
    t = t.lower()
    return any(k in t for k in RELEVANT)

BOT_MARKERS = ['welcome to our community', 'i am a bot', 'this action was performed automatically',
               'please take a moment to read the subreddit rules', 'beep boop', 'your post has been removed']

def is_bot(author, text):
    a = str(author or '').lower()
    t = (text or '').lower()
    return 'automoderator' in a or a.endswith('bot') or '_bot' in a or any(m in t for m in BOT_MARKERS)

def clean_html(raw):
    if not raw:
        return ''
    if BeautifulSoup:
        txt = BeautifulSoup(raw, 'html.parser').get_text(' ')
    else:
        txt = re.sub(r'<[^>]+>', ' ', raw)
    return ' '.join(html.unescape(txt).split())

def fmt_date(ts):
    try:
        return datetime.fromtimestamp(int(ts), tz=timezone.utc).strftime('%d %b %Y')
    except Exception:
        return ''

def build(platform, badge, uid, author, title, content, url, score, date):
    text = f"{title} {content}"
    device = detect_device(text)
    category = detect_category(text)
    tags = [f"#{device.replace(' ', '')}", f"#{category}", f"#{platform.capitalize()}"]
    return {
        "id": f"crawl-{platform}-{uid}", "platform": platform, "sourceBadge": badge, "author": author,
        "device": device, "osComparison": detect_os(text), "sentiment": analyze_sentiment(text),
        "category": category, "date": date, "upvotes": int(score or 0),
        "title": title[:140], "content": content, "tags": tags,
        "sourceUrl": url, "isVerbatimCrawl": True,
    }

def get(url, params=None, timeout=40, retries=2):
    for attempt in range(retries):
        try:
            r = requests.get(url, params=params, headers=UA, timeout=timeout)
            if r.status_code == 200:
                return r
            print(f"    {C.YELLOW}[HTTP {r.status_code}]{C.RESET} {url}")
            if r.status_code in (400, 404, 422, 451):
                return None
        except Exception as e:
            print(f"    {C.YELLOW}[Gagal {attempt + 1}/{retries}]{C.RESET} {url.split('?')[0]}: {type(e).__name__}")
        time.sleep(2)
    return None

# ----------------------------------------------------------------------------
# Crawlers
# ----------------------------------------------------------------------------
def crawl_reddit(limit):
    print(f"{C.CYAN}[Reddit/Pullpush]{C.RESET} mengambil komentar & thread asli...")
    out = []
    queries = ['HyperOS', 'HyperOS Xiaomi', 'HyperOS poco', 'hyperos redmi', 'hyperos update', 'hyperos bug',
               'hyperos battery', 'hyperos iklan', 'hyperos ads', 'hyperos bloatware', 'MIUI vs HyperOS',
               'hyperos 2.0', 'hyperos 3', 'hyperos lag', 'hyperos baterai', 'hyperos vs one ui', 'hyperos vs coloros']
    PAGES = 3

    def pages(url, q):
        before = None
        for _ in range(PAGES):
            params = {'q': q, 'size': 100, 'sort': 'desc', 'sort_type': 'created_utc'}
            if before:
                params['before'] = before
            r = get(url, params, timeout=20, retries=1)
            data = r.json().get('data', []) if r else []
            if not data:
                return
            for row in data:
                yield row
            before = min(int(x.get('created_utc', 0) or 0) for x in data) or None
            if len(data) < 100 or not before:
                return
            time.sleep(1)

    for qi, q in enumerate(queries, 1):
        print(f"    [{qi}/{len(queries)}] query '{q}' | terkumpul sejauh ini: {len(out)}", flush=True)
        for c in pages('https://api.pullpush.io/reddit/search/comment/', q):
            body = (c.get('body') or '').strip()
            if len(body) < MIN_LEN or body in ('[removed]', '[deleted]') or not is_relevant(body) or is_bot(c.get('author'), body):
                continue
            link = 'https://www.reddit.com' + c['permalink'] if c.get('permalink') else None
            if not link:
                continue
            out.append(build('reddit', f"r/{c.get('subreddit')} (Komentar)", c['id'], 'u/' + str(c.get('author')),
                             body[:90], body, link, c.get('score'), fmt_date(c.get('created_utc'))))
        for s in pages('https://api.pullpush.io/reddit/search/submission/', q):
            body = (s.get('selftext') or '').strip()
            if body in ('[removed]', '[deleted]'):
                body = ''
            title = (s.get('title') or '').strip()
            full = f"{title} {body}"
            if len(full) < MIN_LEN or not is_relevant(full) or not s.get('permalink') or is_bot(s.get('author'), full):
                continue
            out.append(build('reddit', f"r/{s.get('subreddit')} (Thread)", s['id'], 'u/' + str(s.get('author')),
                             title, body or title, 'https://www.reddit.com' + s['permalink'], s.get('score'),
                             fmt_date(s.get('created_utc'))))
        time.sleep(1)
    return dedupe(out)[:limit]

def crawl_mastodon(limit):
    print(f"{C.CYAN}[Mastodon]{C.RESET} mengambil posting publik (#hyperos, #xiaomi, #poco, #redmi)...")
    out = []
    for inst in ['mastodon.social', 'fosstodon.org']:
        for tag in ['HyperOS', 'Xiaomi', 'POCO', 'Redmi', 'MIUI']:
          max_id = None
          for _pg in range(4):
            r = get(f'https://{inst}/api/v1/timelines/tag/{tag}', {'limit': 40, **({'max_id': max_id} if max_id else {})})
            batch = r.json() if r else []
            if not batch:
                break
            max_id = batch[-1]['id']
            for p in batch:
                if p.get('reblog') or p.get('language') not in ('en', 'id', None):
                    continue
                text = clean_html(p.get('content'))
                if len(text) < MIN_LEN or not is_relevant(text):
                    continue
                acc = p.get('account', {})
                try:
                    ts = datetime.fromisoformat(p['created_at'].replace('Z', '+00:00')).timestamp()
                except Exception:
                    ts = None
                out.append(build('mastodon', f"Mastodon (@{acc.get('acct')})", p['id'], '@' + str(acc.get('acct')),
                                 text[:90], text, p.get('url'), p.get('favourites_count'), fmt_date(ts)))
            time.sleep(0.5)
    return dedupe(out)[:limit]

def crawl_lemmy(limit):
    print(f"{C.CYAN}[Lemmy]{C.RESET} mengambil komentar asli dari lemmy.world...")
    out = []
    for q, pg in [(q, pg) for q in ['HyperOS', 'MIUI', 'Xiaomi', 'POCO', 'Redmi', 'HyperOS update', 'HyperOS bug'] for pg in (1, 2, 3, 4)]:
        r = get('https://lemmy.world/api/v3/search', {'q': q, 'type_': 'Comments', 'sort': 'New', 'limit': 50, 'page': pg})
        for it in (r.json().get('comments', []) if r else []):
            c = it.get('comment', {})
            text = (c.get('content') or '').strip()
            if len(text) < MIN_LEN or c.get('deleted') or c.get('removed') or not is_relevant(text) or is_bot(it.get('creator', {}).get('name'), text):
                continue
            try:
                ts = datetime.fromisoformat(c['published'].replace('Z', '+00:00')).timestamp()
            except Exception:
                ts = None
            comm = it.get('community', {}).get('name', 'lemmy')
            out.append(build('lemmy', f"Lemmy / {comm}", c['id'], str(it.get('creator', {}).get('name')),
                             text[:90], text, c.get('ap_id'), it.get('counts', {}).get('score'), fmt_date(ts)))
        time.sleep(0.5)
    return dedupe(out)[:limit]

def crawl_stackexchange(limit):
    print(f"{C.CYAN}[StackExchange]{C.RESET} mengambil pertanyaan Android SE...")
    out = []
    for q, pg in [(q, pg) for q in ['HyperOS', 'MIUI', 'Xiaomi', 'POCO', 'Redmi', 'HyperOS update'] for pg in (1, 2, 3)]:
        r = get('https://api.stackexchange.com/2.3/search/advanced',
                {'q': q, 'site': 'android', 'pagesize': 50, 'page': pg, 'order': 'desc', 'sort': 'creation', 'filter': 'withbody'})
        for it in (r.json().get('items', []) if r else []):
            title = html.unescape(it.get('title', ''))
            body = clean_html(it.get('body'))
            if not is_relevant(f"{title} {body}"):
                continue
            out.append(build('stackexchange', 'Android StackExchange', it['question_id'],
                             html.unescape(it.get('owner', {}).get('display_name', 'user')),
                             title, body[:600] or title, it.get('link'), it.get('score'), fmt_date(it.get('creation_date'))))
        time.sleep(0.5)
    return dedupe(out)[:limit]

def crawl_x(limit):
    print(f"{C.CYAN}[X/Nitter]{C.RESET} mencoba instance Nitter (best effort)...")
    out = []
    if not BeautifulSoup:
        print("    bs4 tidak terpasang"); return out
    for inst in ['https://nitter.net', 'https://xcancel.com', 'https://nitter.poast.org']:
        r = get(f'{inst}/search', {'f': 'tweets', 'q': 'HyperOS'}, timeout=15)
        if not r:
            continue
        soup = BeautifulSoup(r.text, 'html.parser')
        items = soup.select('.timeline-item')
        for it in items:
            txt = it.select_one('.tweet-content'); lk = it.select_one('a.tweet-link'); un = it.select_one('.username')
            if not (txt and lk):
                continue
            text = ' '.join(txt.get_text(' ').split())
            if len(text) < MIN_LEN or not is_relevant(text):
                continue
            path = lk['href'].split('#')[0]
            url = 'https://x.com' + path
            out.append(build('twitter', 'X (Twitter)', re.sub(r'\W', '', path)[-18:], un.get_text(strip=True) if un else '@x',
                             text[:90], text, url, 0, ''))
        if out:
            break
        print(f"    {inst}: 0 tweet (kemungkinan diblokir/rate-limit)")
    if not out:
        print(f"    {C.YELLOW}X tidak bisa di-crawl tanpa login saat ini.{C.RESET}")
    return dedupe(out)[:limit]

def crawl_unsupported(name):
    print(f"{C.YELLOW}[{name}]{C.RESET} tidak didukung: butuh login / diblokir anti-bot. "
          f"Gunakan --url untuk halaman publik, atau impor via --file.")
    return []

def dedupe(items):
    seen, res = set(), []
    for i in items:
        if i['sourceUrl'] in seen:
            continue
        seen.add(i['sourceUrl']); res.append(i)
    return res

def crawl_custom_url(url):
    """Baca halaman publik (Open Graph / paragraf). Teks diambil apa adanya."""
    print(f"{C.CYAN}[URL]{C.RESET} {url}")
    r = get(url, timeout=20)
    if not r:
        return None
    title, content = '', ''
    if BeautifulSoup:
        s = BeautifulSoup(r.text, 'html.parser')
        og = lambda p: (s.find('meta', {'property': p}) or {}).get('content') if s.find('meta', {'property': p}) else None
        title = og('og:title') or (s.title.string.strip() if s.title and s.title.string else '')
        content = og('og:description') or ' '.join(p.get_text(' ').strip() for p in s.find_all('p')[:4])
    content = ' '.join((content or '').split())
    if len(content) < MIN_LEN:
        print(f"    {C.YELLOW}Konten publik tidak ditemukan (halaman butuh login / diblokir).{C.RESET}")
        return None
    host = urllib.parse.urlparse(url).netloc.replace('www.', '')
    plat = 'twitter' if host in ('x.com', 'twitter.com') else 'facebook' if 'facebook' in host else 'reddit' if 'reddit' in host else 'quora' if 'quora' in host else 'forum'
    return build(plat, host, abs(hash(url)) % 10**8, host, title or content[:90], content, url, 0, datetime.now().strftime('%d %b %Y'))

# ----------------------------------------------------------------------------
# Injector ke js/data.js
# ----------------------------------------------------------------------------
def inject_to_website(new_posts, paths):
    print(f"\n{C.BOLD}=== MEMPERBARUI js/data.js ==={C.RESET}")
    best = 0
    for path in paths:
        if not os.path.exists(path):
            continue
        try:
            src = open(path, encoding='utf-8').read()
            m = re.search(r'const DASHBOARD_DATA = (\{[\s\S]*?\});\s*(?://|if \(typeof window|window|\n)', src)
            data = json.loads(m.group(1))
            posts = data.get('communityPosts', [])
            urls = {p.get('sourceUrl') for p in posts}; ids = {p.get('id') for p in posts}
            added = 0
            for it in new_posts:
                if it['sourceUrl'] in urls or it['id'] in ids:
                    continue
                posts.insert(0, it); urls.add(it['sourceUrl']); ids.add(it['id']); added += 1
            data['communityPosts'] = posts
            # Statistik dihitung dari data nyata (bukan angka karangan)
            from collections import Counter
            sc = Counter(p.get('sentiment') for p in posts)
            tot = max(len(posts), 1)
            meta = data.setdefault('meta', {})
            meta['totalFeedbackAnalyzed'] = len(posts)
            meta['totalSources'] = dict(Counter(p.get('platform') for p in posts))
            meta['sentimentBreakdown'] = {k: round(sc.get(k, 0) * 100 / tot, 1) for k in ('positive', 'neutral', 'negative')}
            meta['lastUpdated'] = datetime.now().strftime('%d %B %Y - %H:%M WIB')
            now = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
            out = ("/**\n * Dataset sentimen HyperOS - data hasil crawling nyata (verbatim, tanpa data buatan).\n"
                   f" * Terakhir diperbarui oleh crawler: {now}\n */\n\n"
                   f"const DASHBOARD_DATA = {json.dumps(data, indent=2, ensure_ascii=False)};\n\n"
                   "// Ekspor untuk browser environment\n"
                   "if (typeof window !== \"undefined\") {\n  window.DASHBOARD_DATA = DASHBOARD_DATA;\n}\n")
            open(path, 'w', encoding='utf-8').write(out)
            print(f" {C.GREEN}[OK]{C.RESET} +{added} baru | total {len(posts)} | {path}")
            best = max(best, added)
        except Exception as e:
            print(f" {C.RED}[Error]{C.RESET} {path}: {e}")
    return best

# ----------------------------------------------------------------------------
# Pipeline & CLI
# ----------------------------------------------------------------------------
SOURCES = {'reddit': crawl_reddit, 'mastodon': crawl_mastodon, 'lemmy': crawl_lemmy,
           'stackexchange': crawl_stackexchange, 'x': crawl_x}

def run_crawler_pipeline(source="all", limit=25, custom_url=None, file_path=None, save_to_web=True, deploy=False):
    results, report = [], {}
    if custom_url:
        it = crawl_custom_url(custom_url)
        if it:
            results.append(it)
    elif file_path and os.path.exists(file_path):
        d = json.load(open(file_path, encoding='utf-8'))
        results = d if isinstance(d, list) else d.get('communityPosts', [])
    else:
        source = {'twitter': 'x'}.get(source, source)
        if source in ('facebook', 'fb', 'quora'):
            crawl_unsupported(source)
            report[source] = 0
        names = list(SOURCES) if source == 'all' else [source] if source in SOURCES else []
        for n in names:
            got = SOURCES[n](limit)
            report[n] = len(got)
            print(f" -> {n}: {len(got)} data asli")
            results.extend(got)
    here = os.path.dirname(os.path.abspath(__file__))
    paths = list(dict.fromkeys([os.path.join(here, 'js', 'data.js'), os.path.abspath('js/data.js'),
                                r'C:\Users\HERJATI AJI\.gemini\antigravity-ide\scratch\hyperos-sentiment-dashboard\js\data.js']))
    added = inject_to_website(results, paths) if save_to_web and results else 0
    if deploy:
        os.system("git add . && git commit -m \"Auto-update dataset from crawler\" && npx vercel --prod --yes")
    print(f"\n{C.BOLD}{C.GREEN}Selesai: {len(results)} terkumpul, {added} baru masuk ke web.{C.RESET}")
    return {"status": "success", "crawled_count": len(results), "added_to_web": added, "report": report, "items": results}

def main():
    ap = argparse.ArgumentParser(description="HyperPulse real sentiment crawler")
    ap.add_argument("--source", default="all", choices=["all", *SOURCES, "twitter", "facebook", "fb", "quora"])
    ap.add_argument("--limit", type=int, default=25, help="maks data per sumber")
    ap.add_argument("--url", help="URL halaman publik")
    ap.add_argument("--file", help="impor JSON")
    ap.add_argument("--deploy", action="store_true")
    a = ap.parse_args()
    run_crawler_pipeline(a.source, a.limit, a.url, a.file, True, a.deploy)

if __name__ == "__main__":
    main()
