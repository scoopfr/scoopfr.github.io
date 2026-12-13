"""Scoop : pré-tri gratuit (sans IA) pour les mises à jour de la journée.

Usage : python3 scripts/new_topics.py AAAA-MM-JJ   (après fetch_news.py)

Compare les « sujets recoupés » de scripts/news-today.txt aux infos déjà publiées
dans data/days/<date>.js et écrit dans scripts/news-new.txt UNIQUEMENT les sujets
nouveaux (au moins 2 rédactions). Les sujets déjà proposés lors d'un passage
précédent du jour (retenus ou écartés) sont mémorisés dans
scripts/topics-seen.txt pour ne pas être réexaminés.

Dernière ligne affichée :
  RIEN DE NOUVEAU          -> la routine s'arrête sans rien lire d'autre
  N SUJET(S) CANDIDAT(S)   -> lire scripts/news-new.txt
"""
import re
import sys
import pathlib

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from fetch_news import norm_tokens  # noqa: E402

ROOT = pathlib.Path(__file__).resolve().parent.parent
NEWS = ROOT / "scripts" / "news-today.txt"
OUT = ROOT / "scripts" / "news-new.txt"
SEEN = ROOT / "scripts" / "topics-seen.txt"
MAX_CANDIDATES = 6


def parse_clusters(text):
    part = text.split("################ 2.")[0]
    clusters = []
    for block in re.split(r"\n(?=\[S\d+\])", part):
        m = re.match(r"\[S\d+\] (\d+) médias : (.*)", block)
        if not m:
            continue
        titles = re.findall(r"^\s+- \((.+?)\) (.+)$", block, re.M)
        links = re.findall(r"^\s+(https?://\S+)$", block, re.M)
        clusters.append({"n": int(m.group(1)), "medias": m.group(2), "titles": titles,
                         "links": links, "block": block.strip()})
    return clusters


def media(name):
    """Nom de rédaction comparable (« AFP (via Le Figaro) » = flux « Le Figaro Flash »)."""
    if "AFP" in name:
        return "AFP"
    return re.sub(r" \(.*?\)| International| Économie| Médias| Culture| English", "", name)


def parse_stories(js):
    m = re.search(r"\n  stories: \[(.*?)\n  \],?\n  [a-zA-Z]+:", js, re.S)
    region = m.group(1) if m else js
    stories = []
    for chunk in re.split(r"\n\s*[\"']?tag[\"']?:", region)[1:]:
        strings = re.findall(r"(?:title|text|why)[\"']?:\s*(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*')", chunk)
        toks = set()
        for s in strings:
            toks |= norm_tokens(s)
        names = re.findall(r"name[\"']?:\s*(?:'((?:[^'\\]|\\.)*)'|\"([^\"]*)\")", chunk)
        stories.append({"toks": toks, "medias": {media((a or b).replace("\\", "")) for a, b in names}, "urls": set(re.findall(r"https?://[^'\"\s]+", chunk))})
    return stories


def core_tokens(cluster):
    """Mots-clés partagés par au moins 2 titres du groupe (le cœur du sujet)."""
    counts = {}
    for _, t in cluster["titles"]:
        for w in norm_tokens(t):
            counts[w] = counts.get(w, 0) + 1
    core = {w for w, c in counts.items() if c >= 2}
    return core or set(counts)


PASSAGES = ROOT / "scripts" / "passages.txt"


def signal_passage(date):
    """Un passage « rien de nouveau » est publié dans scripts/passages.txt : les routines de secours
    (Claude à +1 h, sans IA à +1 h 45) savent ainsi que le créneau a été assuré et ne font rien.
    Gratuit (git seulement) ; une erreur ici n'empêche rien."""
    import datetime
    import subprocess
    try:
        lines = PASSAGES.read_text(encoding="utf-8").splitlines()[-50:] if PASSAGES.exists() else []
        lines.append(f"{datetime.datetime.utcnow():%Y-%m-%d %H:%M} UTC · {date} · rien de nouveau")
        PASSAGES.write_text("\n".join(lines) + "\n", encoding="utf-8")
        git = ["git", "-C", str(ROOT), "-c", "user.name=Scoop", "-c", "user.email=190466635+nicolaschaix34@users.noreply.github.com"]
        subprocess.run(git + ["add", str(PASSAGES), str(SEEN)], check=False, capture_output=True)
        subprocess.run(git + ["commit", "-q", "-m", "Passage : rien de nouveau"], check=False, capture_output=True)
        subprocess.run(git + ["pull", "-q", "--rebase", "origin", "main"], check=False, capture_output=True)
        subprocess.run(git + ["push", "-q", "origin", "HEAD:refs/heads/main"], check=False, capture_output=True, timeout=60)
    except Exception:
        pass


def main():
    if len(sys.argv) < 2:
        sys.exit("Usage : python3 scripts/new_topics.py AAAA-MM-JJ")
    date = sys.argv[1]
    day = ROOT / "data" / "days" / f"{date}.js"
    if not day.exists():
        sys.exit(f"Pas d'édition {date} : fais l'édition complète, pas une mise à jour.")
    stories = parse_stories(day.read_text(encoding="utf-8"))
    used_urls = set().union(*(s["urls"] for s in stories)) if stories else set()

    seen = set()
    if SEEN.exists():
        lines = SEEN.read_text(encoding="utf-8").splitlines()
        if lines and lines[0] == date:   # mémoire remise à zéro chaque jour
            seen = set(lines[1:])

    candidates, extras = [], []
    for c in parse_clusters(NEWS.read_text(encoding="utf-8")):
        if any(u in used_urls for u in c["links"]):
            # info déjà publiée : d'autres rédactions en parlent-elles maintenant ? (sources à ajouter)
            i = next(k for k, s in enumerate(stories) if s["urls"] & set(c["links"]))
            new = [(src, t, u) for (src, t), u in zip(c["titles"], c["links"])
                   if u not in used_urls and u not in seen and media(src) not in stories[i]["medias"] and len(norm_tokens(t) & stories[i]["toks"]) >= 3]
            if new and len(extras) < 4:
                extras.append((i, new))
            continue
        if c["links"] and sum(u in seen for u in c["links"]) * 2 >= len(c["links"]):
            continue                                   # déjà proposé plus tôt dans la journée
        core = core_tokens(c)
        need = len(core) if len(core) < 3 else max(3, round(0.6 * len(core)))
        if any(len(core & s["toks"]) >= need for s in stories):
            continue                                   # même sujet qu'une info existante
        candidates.append(c)
        if len(candidates) >= MAX_CANDIDATES:
            break

    if not candidates and not extras:
        OUT.write_text("RIEN DE NOUVEAU\n", encoding="utf-8")
        signal_passage(date)
        print("RIEN DE NOUVEAU")
        return
    OUT.write_text(
        f"Sujets recoupés NOUVEAUX depuis l'édition {date} (pré-tri automatique : vérifie que les titres\n"
        "d'un groupe parlent bien du même fait, et écarte les faits divers sans portée générale).\n\n"
        + "\n\n".join(c["block"] for c in candidates) + "\n"
        + "".join(f"\n[SOURCES EN PLUS] info n° {i} (rang dans stories)\n" + "".join(f"    - ({src}) {t}\n        {u}\n" for src, t, u in new) for i, new in extras),
        encoding="utf-8")
    seen |= {u for c in candidates for u in c["links"]} | {u for _, new in extras for _, _, u in new}
    SEEN.write_text(date + "\n" + "\n".join(sorted(seen)) + "\n", encoding="utf-8")
    print(f"{len(candidates)} SUJET(S) CANDIDAT(S), {len(extras)} INFO(S) AVEC DE NOUVELLES SOURCES -> {OUT}")


if __name__ == "__main__":
    main()
