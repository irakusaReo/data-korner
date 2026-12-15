#!/usr/bin/env python3
"""Builds every Data Kona page from src/ into the repo root.

Each page is src/<slug>.html (the <main> content) plus an optional src/<slug>.js.
The first line of src/<slug>.html is a comment with the page settings:
<!-- title: Products | nav: Products | search: one-line description -->
Run: python3 tools/build.py
"""
import pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent.parent
SRC = ROOT / "src"

NAV = [
    ("Home", "index.html"),
    ("Products", "products.html"),
    ("Find a solution", "find-a-solution.html"),
    ("Incidents", "incidents.html"),
    ("System links", "system-links.html"),
    ("TL schedule", "tl-schedule.html"),
    ("Documents", "documents.html"),
    ("Feedback", "feedback.html"),
]
PAGES = {"home": "index.html", "products": "products.html", "find-a-solution": "find-a-solution.html",
         "incidents": "incidents.html", "system-links": "system-links.html", "tl-schedule": "tl-schedule.html",
         "documents": "documents.html", "feedback": "feedback.html"}

SPRITE = (SRC / "_sprite.svg").read_text()

COMMON_JS = """
  // Pressed-state groups: buttons inside [data-group] act as a single-choice set
  document.querySelectorAll('[data-group]').forEach(function(g){
    g.addEventListener('click',function(e){var b=e.target.closest('button');if(!b||!g.contains(b))return;
      g.querySelectorAll('button').forEach(function(x){x.setAttribute('aria-pressed',x===b?'true':'false')});});
  });
"""

def shell(title, active, search, main, js, extra_css):
    cur = ' aria-current="page"'
    nav = "\n".join('      <a href="%s"%s>%s</a>' % (href, cur if label == active else "", label) for label, href in NAV)
    css = '<link rel="stylesheet" href="css/dira-kona.css">' + ('\n<link rel="stylesheet" href="css/pages.css">' if extra_css else "")
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<meta name="claude:search" content="{search}">
{css}
</head>
<body>

{SPRITE}

<!-- SharePoint suite bar: not part of the redesign, kept so the page reads in context -->
<div class="suite" aria-label="SharePoint suite bar">
  <div class="suite__waffle" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div>
  <div class="suite__logo">S</div>
  <div class="suite__search"><svg class="i"><use href="#i-search"/></svg>Search this site</div>
  <div class="suite__right"><svg class="i"><use href="#i-gear"/></svg><svg class="i"><use href="#i-help"/></svg><div class="avatar">AO</div></div>
</div>

<div class="page">

<header class="site-head">
  <div class="container site-head__row">
    <a class="dk-logo" href="index.html" aria-label="Data Kona home">DK</a>
    <div>
      <div class="site-head__name">Data Kona</div>
      <div class="site-head__sub">Your data support hub</div>
    </div>
    <a class="site-head__fav" href="#"><svg class="i"><use href="#i-star"/></svg><span>Add to favourites</span></a>
  </div>
</header>
<nav class="site-nav" aria-label="Data Kona">
  <div class="container site-nav__row">
    <div class="site-nav__label">DATA KONA</div>
    <div class="site-nav__links">
{nav}
    </div>
  </div>
</nav>

<main>
{main}
</main>

<footer class="foot">
  <div class="foot__strip"></div>
  <div class="container foot__row">
    <div style="display:flex;align-items:center;gap:12px"><div class="dk-logo" style="width:36px;height:36px;font-size:14px">DK</div><span style="font-weight:600;color:#fff">Data Kona</span></div>
    <nav class="foot__links" aria-label="Footer"><a href="#">Our leadership</a><a href="#">Our teams</a><a href="#">Vision and priorities</a><a href="#">Culture</a></nav>
  </div>
</footer>
</div>

<a class="fab" href="feedback.html"><svg class="i"><use href="#i-chat"/></svg><span>Ask Data Kona</span></a>

<script>
{{
{COMMON_JS}
{js}
}}
</script>
</body>
</html>
"""

def main():
    for slug, out in PAGES.items():
        src = (SRC / f"{slug}.html").read_text()
        first, body = src.split("\n", 1)
        meta = dict(re.findall(r"(\w+): ([^|]+?)\s*(?:\||-->)", first))
        jsf = SRC / f"{slug}.js"
        js = jsf.read_text() if jsf.exists() else ""
        html = shell(meta["title"], meta["nav"], meta["search"], body.rstrip(), js, slug != "home")
        (ROOT / out).write_text(html)
        print("built", out, len(html))

if __name__ == "__main__":
    main()
