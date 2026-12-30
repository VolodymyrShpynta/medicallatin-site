# medicallatin.com

Website of **LinguaLatina**: medical Latin lessons with Halyna Shpynta, in Ukrainian
(`/`) and English (`/en/`). Live at <https://medicallatin.com>.

- Plain HTML and CSS with five small scripts; no build step and no dependencies.
- No analytics, trackers, cookies or third-party scripts. Fonts and images are
  self-hosted. The visitor's light/dark choice stays in their browser's local
  storage.
- Design decisions: [docs/design-plan.md](docs/design-plan.md). Font and image
  sources: [docs/credits.md](docs/credits.md). Booking forms (questions, limits and
  the script that creates them): [docs/google-form.md](docs/google-form.md).

## Preview locally

```bash
npx serve site
```

Open the printed address (usually <http://localhost:3000>). Root-relative links
(`/courses/`, `/assets/...`) need a server; opening the HTML files directly won't work.

To check the site exactly as Cloudflare will serve it, with `site/_headers` and the
404 page applied, run `npx wrangler pages dev site` and open <http://127.0.0.1:8788>.

## Structure

| Path | What it is |
|---|---|
| [`site/`](site/) | Everything that is published. |
| [`tools/create-google-forms.gs`](tools/create-google-forms.gs) | Google Apps Script that creates the two booking forms and their answers sheet in Halyna's Google account ([docs/google-form.md](docs/google-form.md)). Not published. |
| `site/index.html`, `courses/`, `about/`, `materialy/` | Ukrainian pages, with prices. `materialy/` is the free materials page: links to Halyna's LearningApps exercises, three PDFs, and reference tables (diagnoses, wounds and pulse, prescription abbreviations, capital letters, medicinal plants). |
| `site/en/…` | English pages, same structure (`en/materials/`), prices in US dollars. The English materials page has the same tables translated into English; only the exercises and PDFs it links to are in Ukrainian. |
| `site/assets/css/site.css` | All styles; colour tokens for the light and dark themes and each course's icon are at the top. The look follows Halyna's express-course landing ([design plan §16](docs/design-plan.md#16-redesign-in-the-landings-style-28-nov-2026)), reworked for selling ([§20](docs/design-plan.md#20-sales-redesign-30-dec-2026)); interactivity is at the end ([§17](docs/design-plan.md#17-course-colours-and-interactivity-28-nov-2026)). |
| `site/assets/js/term.js` | The «Розібрати інший термін» switcher in «Як проходять заняття» / "How lessons work" on the home pages. |
| `site/assets/js/ui.js` | Every page: hiding discount notes after their last day, the phone menu drawer, the dots under the swipeable reviews and the viewer for the review screenshots (previous / next, zoom). A link's `data-caption` names it in the viewer. |
| `site/assets/js/courses.js` | Courses pages: the express programme as tabs, the Basis / Medium / Maxi switch, the page index following the course being read, and the price calculator, whose button opens the booking form with the chosen course ticked. |
| `site/assets/js/express.js` | On the courses pages: the express course's 3-question quiz. Without JavaScript the answers stay readable. |
| `site/assets/js/theme.js` | The light/dark switch in the header. The site opens light for everyone; dark only when chosen. Loaded in `<head>` without `defer`, so a saved choice applies before the page paints. |
| `site/assets/img/deco/` | The Rome skyline (footer) and the library bookcase (Courses, About and Materials), drawn into the page faintly with CSS masks. |
| `site/assets/img/icons/` | The course icons (book, lightning, speech bubble, magnifier, person, target, temple), the calculator icon and the materials page's icons, drawn in bronze with CSS masks. |
| `site/assets/img/express/` | Express-course review screenshots from Halyna's Instagram stories and her survey charts, each as a full image and a 480 px thumbnail. |
| `site/assets/files/` | The free PDFs. Git treats them as binary (`.gitattributes`). |
| `site/_headers` | Cloudflare Pages headers: a self-only Content-Security-Policy, and a long cache for fonts only. |
| `site/404.html` | Bilingual "page not found". |
| `site/sitemap.xml`, `robots.txt` | For search engines. |
| [`docs/`](docs/) | Plan, credits and form draft; not published. |

## Editing content

Each page is a complete HTML file, so the header, footer and booking bar are repeated
in all eight pages. When you change one, change it everywhere.

- **Prices** appear in several places on each language's pages. Keep them all consistent:
  - `index.html`: the course finder in the hero, and the course cards, trial band and
    list under «Курси і ціни»;
  - `courses/index.html`: the page index, the price box at the top of each course, the
    details, and the price calculator's data at the end (the `calc__data` JSON block).

  The English `en/index.html` and `en/courses/index.html` (including its calculator
  data) show the same prices in US dollars at **$25 per 1000 грн**, rounded to whole
  dollars: when a UAH price changes, update its dollar price too ([design plan §15](docs/design-plan.md#15-halynas-express-course-landing-27-nov-2026)).
- **Dates** (the main course's 11.01.2027 start, the express groups on 8.02, 22.02 and
  9.03.2027, and the 30.01 booking deadline) appear in `index.html` (finder and course
  cards), `courses/index.html` (price boxes and details), `en/index.html` and
  `en/courses/index.html`.
- **Course icons:** each course block carries `data-course="main"`, `express`,
  `exam`, `pronunciation`, `trial`, `individual` or `viva`, which picks its icon. Use
  the same value in the finder, the home offers, the courses page index and the course
  section.
- **Prices on request:** the exam preparation and both VIVA LATINA courses show «за
  запитом» / "on request" until Halyna sets prices. VIVA LATINA's LATINUM course
  starts on 19.04.2027 (both courses pages).
- **Time-limited offers:** a discount is a `class="promo"` note with
  `data-until="YYYY-MM-DD"`, its last day. `ui.js` hides it from the next day, by the
  visitor's clock; without JavaScript it stays, so delete it from the HTML once the
  date has passed (`grep -rn "data-until" site`). Now: 10 % off one-to-one lessons
  for students until 10 January 2027, in six notes: on each language's home page in
  the finder's «Хочу розібратися за семестр» choice and on the one-to-one card, and in
  the one-to-one section of each courses page.
- **Free materials** (`materialy/index.html`) and its English twin
  (`en/materials/index.html`) have the same tables, the English one translated: when
  a table or link changes in one, change the other, keeping the Latin identical. New
  PDFs go in `site/assets/files/` with a Latin-letter file name.
- **Latin** is always wrapped in `<span lang="la">…</span>`; that sets it in italic
  Cormorant Garamond
  and tells screen readers to switch language.
- **Dissected terms** (the six examples in «Як проходять заняття» / "How lessons work")
  live in `<template>` elements inside `.term` on both home pages.
- **Contacts** (Instagram, Telegram, WhatsApp, `info@medicallatin.com`) are in the
  "Як записатися" / "How to sign up" section of both home pages. The Direct link
  also appears in every page's header and booking bar.
- **Booking forms:** «Записатися» / "Sign up" in the header and the booking bar, and
  every course's booking button, link to Halyna's Google Forms with a `?hl=uk` /
  `?hl=en` language hint. Google's own labels still follow the visitor's browser
  language ([docs/google-form.md](docs/google-form.md)). A course's button opens the
  form with that course already ticked: the link carries the option's exact text
  (Google's prefill links, design plan §20). When a course is added or renamed,
  change the forms' «Що вас цікавить?» question too and update the links that tick it
  (same doc, "Change the options of the live forms").

### Placeholders

Missing content is marked with `data-placeholder="NAME"` and drawn with a dashed red
outline so it can't ship unnoticed. List the remaining ones with:

```bash
grep -rn "data-placeholder" site
```

When you fill one in, remove the `data-placeholder` attribute. For links, replace the
`#todo-…` `href` as well.

None are left: the last one, her Google Scholar profile, was filled on 9 Dec 2026.

## Publishing (Cloudflare Pages)

The site is published by **Cloudflare Pages**, from the Cloudflare account that holds
`medicallatin.com`. Every push to `main` publishes it within a minute or two, and
other branches get preview links. The complete step-by-step guide, with the current
settings and every DNS record, is in [docs/deployment.md](docs/deployment.md).
Pages settings: framework preset **None**, build command **empty**, build output
directory **`site`**.

Email for `info@medicallatin.com` is forwarded to Halyna's mailbox by Cloudflare
Email Routing; setup and the mail DNS records (MX, SPF, DKIM, DMARC) are in
[step 9 of the guide](docs/deployment.md#9-set-up-infomedicallatincom).

Still to do on the live site:
- after 10 January 2027, delete the six discount notes (`grep -rn "data-until" site`);
- have Halyna confirm the stress marks and part meanings of the six dissected terms
  (*endocarditis*, *tachycardia*, *bradykinesia*, *chlorodontia*, *xanthodermia*,
  *hysterectomia*).
