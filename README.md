# StudyGuide

Study guide material for the AtomisticIntelligence group.
原子智能实验室的学习资料库。

## Contents

- [`index.html`](index.html) — **AI for Science 学习指南 / AI for Science study guide**（首页）
  - Overview for students coming from materials or chemistry with no AI background: five study
    areas, one recommended course per area, plus notes on scope, study order and selection criteria.
  - 面向材料／化学背景、AI 零基础学生的总览页：五个学习方向各推荐一门课，并说明范围、学习次序与选课标准。
- [`courses.html`](courses.html) — **课程目录 / Course catalogue**
  - The complete course and textbook list with links, in learning order: prerequisites, materials
    science foundations, density functional theory, machine learning, deep learning, LLMs, agents, graph neural networks,
    reinforcement learning, optimisation, databases, and the dependency route between them.
  - 完整课程与教材清单（含链接），按学习顺序排列：前置基础、材料科学基础、密度泛函理论、机器学习、深度学习、
    大语言模型、智能体、图神经网络、强化学习、优化、数据库，以及课程之间的依赖路线。
- `assets/css/site.css` — shared styles for both pages（两页共用的样式）
- `assets/js/site.js` — shared behaviour: language switch, mobile menu（共用脚本：语言切换、移动端菜单）
- `assets/img/logo/` — lab logos used in the header and footer
- `notes/`, `problems/`, `refs/` — reserved for topic notes, problem sets and references

## Viewing the guide

There is no build step and no external dependency (no CDN, no webfont requests; both pages work
offline). Serve the folder locally and open the entry page:

```bash
python3 -m http.server 8000   # then open http://127.0.0.1:8000/
```

## Live site / 线上地址

Published from this repository with GitHub Pages:

- Overview — <https://atomistics.ai/StudyGuide/>
- Course catalogue — <https://atomistics.ai/StudyGuide/courses.html>

`atomistics.ai` is the custom domain of the lab site
([AtomisticIntelligence.github.io](https://github.com/AtomisticIntelligence/AtomisticIntelligence.github.io)),
and GitHub serves project pages under it as `https://atomistics.ai/<repository>/`, so no `CNAME`
file is needed here. The lab site links to the guide from its
[Resources](https://atomistics.ai/resources.html) page. Pushing to `main` publishes within a minute;
`.nojekyll` keeps the `assets/` folder from being processed by Jekyll.

## Page structure

| Page | Role | Contents |
| --- | --- | --- |
| `index.html` | Overview | Hero, five `.area` blocks, `.notes` (other topics / study order / selection criteria), footer |
| `courses.html` | Catalogue | Hero with a back link, `#toc` chips, twelve `.section` blocks, `.steps` route |

Both pages share `assets/css/site.css` and `assets/js/site.js`; page titles come from
`data-title-zh` / `data-title-en` on `<body>`, so the language switch also swaps the browser title.
Sections alternate `class="section"` and `class="section section--tint"` for the banded background.

## Language switching

The pages follow the lab site's own convention (plain HTML + local assets):

- A `中 | EN` switch in the top-right corner, remembered in `localStorage` (`ail-lang`).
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

The five homepage recommendations are edited in `index.html`: each `.area` block holds an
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

The course guide is in place (overview + catalogue); `notes/`, `problems/` and `refs/` are still
empty.
