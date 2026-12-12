"""Build the Ek Thiyo website data.

Run from anywhere:   python ekthiyo-channel/website-src/build.py

Finds every story folder (stories/NN-slug, ekthiyo-channel/stories/NN-slug,
ekthiyo-channel/uploads/NN-slug), reads its scripts and UPLOAD.md, merges the
Ek Thiyo video ids from website-src/stories.json, and writes
  website/data/stories.js         all story text + metadata
  website/img/covers/<slug>-<lang>.jpg   cover pictures (from out/thumb-yt-<lang>.png)
  website/img/logo.jpg, banner.jpg, favicon.png
The website/ folder is what Netlify publishes.
"""
import html
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

CH = Path(__file__).resolve().parent.parent           # ekthiyo-channel/
PROJECT = CH.parent                                    # ClaudeVideoGeneration/
SRC = CH / "website-src"
OUT = CH / "website"
LANGS = ("ne", "en", "hi")
SCRIPT = {"ne": "script.txt", "en": "script.en.txt", "hi": "script.hi.txt"}
SECTION = {"ne": "Nepali", "en": "English", "hi": "Hindi"}
# later roots win when the same slug exists twice (Ek Thiyo copies over NepaliABC ones)
ROOTS = [PROJECT / "stories", CH / "stories", CH / "uploads"]

try:
    from PIL import Image
except ImportError:
    Image = None


def read_story(path: Path):
    """Scenes -> list of paragraphs (each a list of lines). Lines starting with # are notes."""
    paras, cur = [], []
    for raw in path.read_text(encoding="utf-8").splitlines():
        line = raw.strip()
        if line.startswith("#"):
            if line.upper().startswith("# SCENE") and cur:
                paras.append(cur)
                cur = []
            continue
        line = re.sub(r"\[[^\]]*\]|<[^>]+>", "", line).strip()   # voice / stage tags
        if line:
            cur.append(line)
    if cur:
        paras.append(cur)
    return paras


def blurb(text: str, lang: str) -> str:
    """First paragraph of the YouTube description for that language."""
    m = re.search(rf"^## {SECTION[lang]}\b.*?### YouTube description\s*```[a-z]*\s*\n(.*?)```", text, re.S | re.M)
    if not m:
        return ""
    first = m.group(1).strip().split("\n\n")[0]
    return " ".join(l.strip() for l in first.splitlines())


def titles(folder: Path):
    head = (folder / "UPLOAD.md").read_text(encoding="utf-8").splitlines()[0]
    head = re.sub(r"^#\s*Upload sheet:\s*", "", head).strip()
    ne, _, en = head.partition(" / ")
    hi = (folder / "script.hi.txt").read_text(encoding="utf-8").splitlines()[0]
    hi = re.sub(r"^#\s*", "", hi)
    hi = re.split(r"\s+\((?:Hindi|हिन्दी)[^)]*\)|\s+—\s+", hi)[0].strip()
    return {"ne": ne.strip(), "en": (en or ne).strip(), "hi": hi}


def cover(folder: Path, slug: str, lang: str):
    src = folder / "out" / f"thumb-yt-{lang}.png"
    if not src.exists():
        src = folder / "out" / "thumb-yt-ne.png"
    if not src.exists() or Image is None:
        return None
    dst = OUT / "img" / "covers" / f"{slug}-{lang}.jpg"
    if not dst.exists() or dst.stat().st_mtime < src.stat().st_mtime:
        dst.parent.mkdir(parents=True, exist_ok=True)
        Image.open(src).convert("RGB").resize((640, 360), Image.LANCZOS).save(dst, quality=78, optimize=True)
    return f"/img/covers/{slug}-{lang}.jpg"


def site_images():
    if Image is None:
        print("Pillow missing: images not regenerated")
        return
    (OUT / "img").mkdir(parents=True, exist_ok=True)
    logo = Image.open(CH / "channel" / "profile.png").convert("RGB")
    logo.resize((256, 256), Image.LANCZOS).save(OUT / "img" / "logo.jpg", quality=88)
    logo.resize((32, 32), Image.LANCZOS).save(OUT / "img" / "favicon.png")
    banner = Image.open(CH / "channel" / "banner.png").convert("RGB")
    banner.resize((1600, 900), Image.LANCZOS).save(OUT / "img" / "banner.jpg", quality=82, optimize=True)


def fill_video_facts(stories, folders):
    """Complete video entries from video-facts.json (keyed by YouTube id; its values win over stories.json).
    The uploader (youtube/ekthiyo_yt.py) saves stories.json with "seconds": null and can overwrite edits made there,
    so corrections live in video-facts.json. Missing lengths are read once from the rendered mp4 and remembered."""
    path = SRC / "video-facts.json"
    facts = json.loads(path.read_text(encoding="utf-8")) if path.exists() else {}
    added = 0
    for s in stories:
        for lang, v in s["videos"].items():
            known = facts.get(v["id"], {})
            if not v.get("seconds") and not known.get("seconds") and shutil.which("ffprobe"):
                name = folders[s["slug"]].name
                # same story folder name can sit in stories/ or uploads/; take whichever still has the video
                for root in reversed(ROOTS):
                    mp4 = root / name / "out" / (name + ("" if lang == "ne" else f"-{lang}") + ".mp4")
                    if not mp4.exists():
                        continue
                    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mp4)],
                                       capture_output=True, text=True)
                    if r.returncode == 0 and r.stdout.strip():
                        known = facts.setdefault(v["id"], {})
                        known["seconds"] = round(float(r.stdout))
                        added += 1
                        break
            v.update(known)
    if added:
        path.write_text(json.dumps(facts, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")


HOME_META = {
    "ne": ("Ek Thiyo | एक थियो: नेपालका कथा", "भूतका कथा, लोककथा र पौराणिक कथा: नेपाली, अङ्ग्रेजी र हिन्दीमा। भिडियो हेर्नुहोस् वा कथा पढ्नुहोस्।"),
    "en": ("Ek Thiyo | Stories from Nepal", "Ghost stories, folk tales and legends from Nepal, in Nepali, English and Hindi. Watch the video or read the story."),
    "hi": ("Ek Thiyo | नेपाल की कहानियाँ", "नेपाल की भूतिया कहानियाँ, लोककथाएँ और पौराणिक कथाएँ: नेपाली, अंग्रेज़ी और हिन्दी में।"),
}


def with_meta(page: str, lang: str, title: str, desc: str, image: str, url: str, kind: str = "website") -> str:
    """Put a page's own title, description and link-preview tags (Facebook, WhatsApp, X...) into the index.html template."""
    a = lambda v: html.escape(v, quote=True)
    page = re.sub(r'<html lang="[^"]*">', f'<html lang="{lang}">', page, count=1)
    page = re.sub(r"<title>.*?</title>", f"<title>{a(title)}</title>", page, count=1, flags=re.S)
    page = re.sub(r'\n\s*<meta (?:property="og:[^"]*"|name="twitter:[^"]*"|name="description")[^>]*>', "", page)
    tags = [f'<meta name="description" content="{a(desc)}">',
            f'<meta property="og:title" content="{a(title)}">',
            f'<meta property="og:description" content="{a(desc)}">',
            f'<meta property="og:image" content="{a(image)}">',
            f'<meta property="og:url" content="{a(url)}">',
            f'<meta property="og:type" content="{kind}">',
            '<meta property="og:site_name" content="Ek Thiyo | एक थियो">',
            '<meta name="twitter:card" content="summary_large_image">']
    return page.replace("</title>", "</title>\n  " + "\n  ".join(tags), 1)


def share_pages(stories, site: str):
    """website/<lang>/<slug>.html (and <lang>/index.html): the same app page, but with that story's preview tags,
    so a shared link shows the story's cover and title. Netlify serves /en/murkatta from en/murkatta.html."""
    tpl_path = OUT / "index.html"
    tpl = tpl_path.read_text(encoding="utf-8")
    tpl_path.write_text(with_meta(tpl, "ne", *HOME_META["ne"], f"{site}/img/banner.jpg", f"{site}/"), encoding="utf-8")
    n = 0
    for lang in LANGS:
        d = OUT / lang
        if d.exists():
            for old in d.glob("*.html"):
                old.unlink()
        d.mkdir(exist_ok=True)
        (d / "index.html").write_text(
            with_meta(tpl, lang, *HOME_META[lang], f"{site}/img/banner.jpg", f"{site}/{lang}/"), encoding="utf-8")
        for s in stories:
            img = s["cover"].get(lang) or s["cover"].get("ne") or "/img/banner.jpg"
            page = with_meta(tpl, lang, f"{s['title'][lang]} | Ek Thiyo", s["blurb"][lang] or HOME_META[lang][1],
                             site + img, f"{site}/{lang}/{s['slug']}", "article")
            (d / f"{s['slug']}.html").write_text(page, encoding="utf-8")
            n += 1
    return n


def main():
    cfg = json.loads((SRC / "stories.json").read_text(encoding="utf-8"))
    genre_of = {}
    for g, slugs in cfg["genres"].items():
        if not g.startswith("_"):
            for s in slugs:
                genre_of[s] = g
    default_genre = cfg["genres"].get("_default", "legend")

    folders = {}
    for root in ROOTS:
        for d in sorted(root.glob("[0-9][0-9]-*")):
            if d.is_dir() and (d / "script.txt").exists():
                folders[d.name.split("-", 1)[1]] = d

    stories, problems = [], []
    for slug, folder in folders.items():
        upload = (folder / "UPLOAD.md").read_text(encoding="utf-8") if (folder / "UPLOAD.md").exists() else ""
        entry = {
            "slug": slug,
            "num": int(folder.name.split("-", 1)[0]),
            "genre": genre_of.get(slug, default_genre),
            "title": titles(folder),
            "videos": cfg["videos"].get(slug, {}),
            "cover": {}, "blurb": {}, "text": {},
        }
        for lang in LANGS:
            p = folder / SCRIPT[lang]
            if p.exists():
                entry["text"][lang] = read_story(p)
            else:
                problems.append(f"{slug}: no {SCRIPT[lang]}")
            entry["blurb"][lang] = blurb(upload, lang)
            if not entry["blurb"][lang]:
                problems.append(f"{slug}: no {lang} blurb")
            entry["cover"][lang] = cover(folder, slug, lang)
        stories.append(entry)

    for slug in cfg["videos"]:
        if slug not in folders:
            problems.append(f"videos entry '{slug}' has no story folder")

    fill_video_facts(stories, folders)
    for s in stories:
        for lang, v in s["videos"].items():
            if not v.get("release"):
                problems.append(f"{s['slug']} {lang}: video {v['id']} has no release date, the site will not show it")

    # story text goes into one small JSON per story, loaded when the story is opened
    text_dir = OUT / "data" / "text"
    text_dir.mkdir(parents=True, exist_ok=True)
    for old in text_dir.glob("*.json"):
        old.unlink()
    for s in stories:
        text = s.pop("text")
        s["paras"] = {l: len(v) for l, v in text.items()}
        s["words"] = {l: len(" ".join(" ".join(p) for p in v).split()) for l, v in text.items()}
        (text_dir / f"{s['slug']}.json").write_text(json.dumps(text, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")

    stories.sort(key=lambda s: s["num"])
    data = {"channel": cfg["channel"], "built": __import__("datetime").date.today().isoformat(), "stories": stories}
    js = "window.EKTHIYO = " + json.dumps(data, ensure_ascii=False, separators=(",", ":")) + ";\n"
    (OUT / "data" / "stories.js").write_text(js, encoding="utf-8")
    site_images()
    site = cfg["channel"].get("site", "").rstrip("/")
    if site:
        print(f"{share_pages(stories, site)} story pages with link previews for {site}")
    else:
        problems.append('stories.json channel.site is empty: no link-preview pages made')
    with_video = sum(1 for s in stories if s["videos"])
    print(f"{len(stories)} stories ({with_video} with Ek Thiyo videos) -> {OUT / 'data' / 'stories.js'} ({len(js) // 1024} KB)")
    for p in problems:
        print("  !", p)


if __name__ == "__main__":
    sys.exit(main())
