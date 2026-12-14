#!/usr/bin/env python3
"""Assemble journey/index.html from the real site header/footer (extracted from
handover/template-inspiration.html) + the new article (_main.html).
Run from anywhere: python3 build.py"""
import os, re

HERE = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(HERE, p), encoding='utf-8').read()

header = rd('_header.html')
footer = rd('_footer.html')
main = rd('_main.html')

# UK market + empty basket on a first visit
header = header.replace('United States · EN', 'United Kingdom · EN').replace('United States &middot; EN', 'United Kingdom &middot; EN')
header = header.replace('>United States<', '>United Kingdom<')
header = re.sub(r'<span class="ufs-nav__badge">\d+</span>', '<span class="ufs-nav__badge" style="display:none">0</span>', header)


html = f'''<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Make Christmas pay — First-visit journey (simplified) — UFS Generative UI</title>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=JetBrains+Mono&display=swap" rel="stylesheet" />
  <link rel="stylesheet" href="../../../handover/tokens.css" />
  <link rel="stylesheet" href="site.css" />
  <link rel="stylesheet" href="journey.css" />
  <link rel="stylesheet" href="simplified.css" />
</head>
<body class="color-light" data-num="nudge">
  <div class="jx-progress" id="jx-progress"></div>
{header}
{main}
{footer}
  <div class="jx-sheet" id="jx-sheet" role="dialog" aria-label="Your kitchen"></div>
  <div class="jx-sheet-bg" id="jx-sheet-bg"></div>
  <div class="jx-toast" id="jx-toast" role="status"></div>
  <div class="jx-rx" id="jx-rx" role="dialog" aria-modal="true" aria-labelledby="jx-rx-title" aria-hidden="true"></div>
  <div class="jx-rx-bg" id="jx-rx-bg"></div>
  <script src="journey.js"></script>
</body>
</html>
'''
open(os.path.join(HERE, 'index.html'), 'w', encoding='utf-8').write(html)
print('built index.html', len(html) // 1024, 'KB')
