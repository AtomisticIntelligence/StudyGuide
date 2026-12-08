# StudyGuide

Study materials for the Atomistic Intelligence Lab, for students moving from materials science or
chemistry into AI for Science.

Published at <https://atomistics.ai/StudyGuide/>.

## Contents

- [`index.html`](index.html) — **study guide overview** (entry page)
  - Four study areas, one recommended course per area (machine learning and deep learning are
    combined into one area), plus notes on scope, study order and selection criteria.
- [`courses.html`](courses.html) — **course catalogue**
  - The complete course and textbook list with links, in learning order: prerequisites, materials
    science foundations, density functional theory, machine learning, deep learning, LLMs, agents,
    graph neural networks, reinforcement learning, optimisation, databases, and the dependency
    route between them.
- `assets/css/site.css` — shared styles for both pages
- `assets/js/site.js` — shared behaviour: language switch, mobile menu
- `assets/img/logo/` — lab logos used in the header and footer
- `notes/`, `problems/`, `refs/` — reserved for topic notes, problem sets and references

## Live site

Published from this repository with GitHub Pages:

- Overview — <https://atomistics.ai/StudyGuide/>
- Course catalogue — <https://atomistics.ai/StudyGuide/courses.html>

`atomistics.ai` is the custom domain of the lab site
([AtomisticIntelligence.github.io](https://github.com/AtomisticIntelligence/AtomisticIntelligence.github.io)),
and GitHub serves project pages under it as `https://atomistics.ai/<repository>/`, so no `CNAME`
file is needed here. The lab site links to the guide from its
[Resources](https://atomistics.ai/resources.html) page. Pushing to `main` publishes within a minute;
`.nojekyll` keeps the `assets/` folder from being processed by Jekyll.

## Viewing the guide locally

There is no build step and no external dependency (no CDN, no webfont requests; both pages work
offline). Serve the folder and open the entry page:

```bash
python3 -m http.server 8000   # then open http://127.0.0.1:8000/
```

## Page structure

| Page | Role | Contents |
| --- | --- | --- |
| `index.html` | Overview | Hero, four `.area` blocks, `.notes` (other topics / study order / selection criteria), footer |
| `courses.html` | Catalogue | Hero with a back link, `#toc` chips, twelve `.section` blocks, `.steps` route |

Both pages share `assets/css/site.css` and `assets/js/site.js`; page titles come from
`data-title-zh` / `data-title-en` on `<body>`, so the language switch also swaps the browser title.
Sections alternate `class="section"` and `class="section section--tint"` for the banded background.

## Language switching

Every page is bilingual (Chinese and English) and follows the convention of the lab site. The
markup stays bilingual; only the prose in this README is English.

- A language switch in the top-right corner (`ZH | EN`), remembered in `localStorage` (`ail-lang`).
- `?lang=en` / `?lang=zh` in the URL overrides the saved choice, for sharing a link.
- With no saved choice it follows the browser language: Chinese browsers get Chinese,
  everything else gets English.
- The choice is applied before first paint, so the page never flashes the wrong language.

Both languages live in the same file. Each translatable element carries a `.l-en` and a `.l-zh`
span, and CSS hides whichever one is inactive:

```html
<h2><span class="l-en">Prerequisites</span><span class="l-zh">前置基础</span></h2>
```

## Adding or changing a course

Cards live in `courses.html`. Copy an existing `<article class="course">` block and keep **both**
language spans — if you add only one, the other language shows a blank line:

```html
<article class="course">
  <h3><span class="l-en">Course name</span><span class="l-zh">课程名称</span></h3>
  <p class="course__meta"><span class="l-en">Video · Free</span><span class="l-zh">视频 · 免费</span></p>
  <p class="course__desc">
    <span class="l-en">One or two sentences on what the course covers and why it is worth the time.</span>
    <span class="l-zh">一两句话说明课程内容与选择理由。</span>
  </p>
  <div class="course__links">
    <a class="pill pill--primary" href="https://…" target="_blank" rel="noopener">Link ↗</a>
  </div>
</article>
```

To add a whole section, copy a `<section class="section" id="…">` block (heading, `.lead`,
`.courses` grid) and add the matching chip to the `#toc` list at the top of the page.

The four homepage recommendations are edited in `index.html`: each `.area` block holds an
`.area__intro` (number, title, scope), an `.area__rec` (recommended course and links), an
`.area__more` note (supplementary courses) and an `.area__cat` link into the catalogue.

## Link checks

Every outbound link on both pages returned HTTP 200 when last checked (2026-12). Course pages move
often — re-check before each term and update the date in the footer. Links that had already moved
and were fixed:

| Course | Broken link | Current |
| --- | --- | --- |
| Hung-yi Lee, ML | `…/ml/2024-spring.php` | `…/ml/2026-spring.php` |
| Geometric Deep Learning | `www.geometricdeeplearning.com` | `geometricdeeplearning.com` |
| ASE database | `wiki.fysik.dtu.dk/ase/ase/db/db.html` | `docs.ase-lib.org/ase/db/db.html` |
| Materials Project workshop | `workshop.materialsproject.org` | `github.com/materialsproject/workshop` |
| MACE documentation | `docs.mace.im` | `mace-docs.readthedocs.io` |

## Status

The course guide is in place: an overview page, a catalogue of 37 courses in twelve sections, and a
suggested route. `notes/`, `problems/` and `refs/` are still empty.
