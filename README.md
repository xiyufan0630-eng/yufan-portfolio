# yufan-portfolio

Static portfolio for Yufan Xi, published with GitHub Pages at
https://xiyufan0630-eng.github.io/yufan-portfolio/

## Structure

- `index.html`: homepage (introduction, Work gallery, About)
- `assets/site.css`: shared styles
- `projects/<slug>/index.html`: one page per published project

All links are relative, so the site works under `/yufan-portfolio/`.

## Adding a project page

1. Copy `projects/college-town-home-sales/index.html` to `projects/<slug>/index.html`.
2. Update the title, summary, facts, and live link. Use only verified claims.
3. Replace the typographic cover with an image only when a verified screenshot or chart is supplied.
4. Add a card to the Work grid in `index.html`. Each card needs a title, one sentence, and a link to the project page.
5. Keep the relative paths: `../../assets/site.css` and `../../` for links back to the homepage.
6. Do not add a separate credits section. Put attribution next to the work it describes: in the project background, in the contribution, or in the chart caption.
