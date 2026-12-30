# Design plan: medicallatin.com

Status: **approved** (21 Nov 2026). The answers to the open questions are in §12.
**Revised** on 23 Nov 2026 after Halyna's feedback: a warm palette, light by default,
faint Rome and library silhouettes, a shade per course, and new offers and prices.
What changed and why is in §14.
**Redesigned** on 28 Nov 2026 in the style of Halyna's express-course landing: its
colours, fonts and components. §16 is the current visual system and overrides the
colour and type sections (§4, §5) where they differ.
**Reworked for selling** on 30 Dec 2026: the site leads with what can be bought, the
booking form is the main action, one bronze replaces the colour per course, and only
motion that answers a click is left. §20 overrides §16 and §17 where they differ.

## 1. The brief, restated

- **Subject.** Галина Шпинта (Halyna Shpynta), brand **LinguaLatina**. She is a
  кандидат філологічних наук (PhD equivalent; diploma from KNU) and
  доцент (associate professor). She taught Latin at Bogomolets National Medical
  University (НМУ) for 17 years (2007–2024) and has examined there since 2011. She is
  co-author of Latin workbooks and author of a monograph on Latin entomological
  nomenclature. She now teaches online (Zoom + Telegram) from Czechia.
- **Audience.**
  1. Ukrainian-speaking students of medical, dental and pharmacy faculties, plus
     medical-lyceum pupils, applicants and interns. Most arrive from Instagram on a
     phone, often anxious before the ПК (final module test).
  2. English-speaking students of any medical school. They get the same courses in
     English, priced in US dollars (since 27 Nov 2026; see §15).
- **Main job.** Turn a worried student into a booking request: a message in
  Instagram Direct or the Google Form. The page earns that by showing her method,
  her credentials, the offers and real student results.

## 2. Decisions already made

| Topic | Decision |
|---|---|
| Hosting | Cloudflare Pages, connected to this GitHub repo; domain `medicallatin.com` is in Cloudflare (the Pages project must live in the same Cloudflare account). |
| Stack | Plain HTML + CSS, three small JS files: the hero term switcher, the light/dark switch, and the express course's quiz and Direct-message helper. No build step, no framework. |
| Languages | Ukrainian at `/`, English at `/en/`. Every text is translated. |
| Prices | Ukrainian site in UAH: course prices, the trial lesson (600 грн), one-to-one lessons (schoolchildren 700 грн, students from 1000 грн) and packages (students' packages cost less from June to November). English site in US dollars, derived from the UAH prices (§15). |
| Dates | Show the next group start (11.01.2027) and the express-course groups (8.02, 22.02 and 9.03.2027); updated by hand via Git. |
| Offers | Main course «Медична латина» in 2 months (Basis / Medium / Maxi), Express course (6 days), Pronunciation intensive (3 days), Trial lesson with a level test (50–55 min), one-to-one lessons. |
| Contacts | Instagram Direct, Telegram, WhatsApp / phone, email (`info@medicallatin.com`, forwarded to Halyna's mailbox by Cloudflare Email Routing). |
| Booking form | Google Form, one per language, created by Halyna in her Google account; questions drafted in [google-form.md](google-form.md). |
| Students | Consent given: names, photos and review screenshots may be used. |
| Images | Her own photos and screenshots from the supplied materials, used as they are (cropped only to remove phone UI). |
| Editing | Volodymyr edits via Git. |
| Privacy | No analytics, trackers, cookies or third-party scripts. Contacts and the form are plain links. The theme choice stays in local storage on the visitor's device. |

## 3. Concept: «Розбір терміна» (a term, taken apart)

Her whole pitch is one moment: a frightening term turns out to be a few small parts
with plain meanings, and the student says «Аааа… тепер я зрозумів!». The site opens
with exactly that moment, so the first screen *demonstrates* the method instead of
claiming it.

The hero shows one real term from her level test, set large, split into its parts.
Thin red leader lines run from each part to its meaning, like labels in an anatomy
atlas, and the whole term's meaning sits below:

```
  endo   card   ítis
  └─┬┘   └─┬┘   └─┬┘
    │      │      │
всередині серце запалення

= запалення внутрішніх шарів серця
```

A button, «Розібрати інший термін», swaps in the next term. The same part,
*card-*, reappears in the second one, which shows the logic without saying it.
It started as a plain text link, which proved easy to miss, so since 23 Nov 2026 it
is a pill in the annotation colour (rust outline, faint rust fill, a turn icon), with
three small dots beside it showing which term is on screen. It stays in the
correction-pen colour, not maroon, so it reads as part of the dissected term and
never competes with the booking buttons:

1. **endocarditis**: endo- (всередині) + card- (серце) + -itis (запалення):
   «запалення внутрішніх шарів серця».
2. **tachycardia**: tachy- (швидкий) + card- (серце) + -ia (стан):
   «пришвидшене серцебиття».
3. **chlorodontia**: chlor- (зелений) + odont- (зуб) + -ia (стан):
   «поява зеленого відтінку у кольорі молочних зубів».

The whole-term meanings are her own wording from the level test. The part glosses
and stress marks are for Halyna to confirm before launch (see §11).

## 4. Colour

*Superseded on 28 Nov 2026 by the landing's palette (§16). Kept for the history of
decisions.*

Warm autumn pastels, chosen by Halyna in her feedback (23 Nov 2026). They replace the
first, cool palette (ward white, atlas grey, blue-black ink); see §14.

| Name | Hex | Role |
|---|---|---|
| Linen | `#F7F0E6` | Page background: a warm, light paper. |
| Sand | `#EFE2D1` | Secondary surfaces: price table, case blocks, review quotes. |
| Espresso | `#2E221C` | Text and headings: a warm brown-black. |
| Warm taupe | `#65544A` | Secondary text: captions, glosses, meta lines. |
| Praktikum maroon | `#7A2432` | The brand colour, taken from her workbook covers and diplomas. Buttons, links, the booking bar. |
| Rust | `#A13F1F` | The teacher's red pen. Only for annotations: leader lines, stress marks, the focus ring. |
| Silhouette | `#E7D6C2` | Only for the faint Rome and library silhouettes (see "Decoration" below). Never for text. |

Contrast (WCAG 2.x, measured):

| Pair | Ratio |
|---|---|
| Espresso on linen / on sand / on the palest course shade | 13.6 / 12.1 / 11.6 |
| Warm taupe on linen / on sand / on the course shades | 6.4 / 5.6 / 5.4 or more |
| Maroon on linen (links) / on the course shades | 8.7 / 7.4 or more |
| Text on maroon buttons (`#FFF8F0`) | 9.4 |
| Rust on linen / on sand / on the course shades | 5.7 / 5.1 / 4.9 or more |

**Light for everyone, dark on request.** Every visitor first sees the warm light theme,
whatever their device setting. A moon/sun switch in the header (added 22 Nov 2026)
turns on the dark theme. The choice is kept in the browser's local storage: not a
cookie, and never sent anywhere. Without JavaScript the switch is hidden and the site
stays light. (Until 23 Nov 2026 the first visit followed the device's dark setting;
Halyna asked for light by default.)

| Light token | Dark value | Check |
|---|---|---|
| Linen | `#1E1815` | |
| Sand | `#2B231F` | |
| Espresso | `#F2E8DD` | 14.5 on background |
| Warm taupe | `#C5B4A5` | 8.7 on background |
| Praktikum maroon | `#EAA99C` | Links and button fill. Button text uses the dark background colour (8.9). |
| Rust | `#F29A76` | 8.1 on background |
| Silhouette | `#2E2520` | Just above the background, so the silhouettes stay faint. |

**A shade per course.** Each offer has its own pastel shade (the panel behind it on
`/courses/`) and a stronger accent (the panel's top edge, the left edge in the home
offers list, the swatch in the page index). Text on the shades uses the same tokens
and passes AA, as measured above.

| Course | Shade | Accent | Dark shade | Dark accent |
|---|---|---|---|---|
| Main course | `#F5DFC9` apricot | `#D49E6A` | `#33271E` | `#9C7148` |
| Express course | `#F2DAD4` dusty rose | `#C98E82` | `#352527` | `#94635A` |
| Confident Pronunciation | `#E2E7D2` sage | `#9DAD7C` | `#282E22` | `#6F7D55` |
| Trial lesson | `#F4E6C4` wheat | `#CFAF57` | `#342D1C` | `#9A8240` |
| One-to-one lessons | `#EADDE4` heather | `#B08FA4` | `#2F2630` | `#7E6476` |

**Decoration.** Two silhouettes, drawn for this site as simple flat shapes, filled with
the silhouette colour through a CSS mask. They are CSS backgrounds, so screen readers
skip them.

- **Rome skyline** (`assets/img/deco/rome-skyline.svg`): temple columns, an arch,
  umbrella pines, the Colosseum and ruins. It runs along the bottom of the home hero,
  under the dissected term, and appears small above the footer motto.
- **Library bookcase** (`assets/img/deco/library.svg`): an arched bookcase beside the
  page title on `/courses/` and `/about/`.

```
Hero (home)                                     Page head (courses, about)
┌──────────────────────────────────────────┐    ┌────────────────────────────────┐
│ H1 …          endo  card  ítis           │    │ Курси і ціни          ╭────╮   │
│ lede …        └┬─┘  └┬─┘  └┬─┘           │    │ lede …                │▥▥▥▥│   │
│ credentials   glosses                    │    │                       │▥▥▥▥│   │
│                                          │    │                       └────┘   │
│ ░ columns ░ arch ░ Colosseum ░ pines ░   │    │                                │
└──────────────────────────────────────────┘    └────────────────────────────────┘
```

## 5. Type

*Superseded on 28 Nov 2026: Cormorant Garamond for headings and Latin, Inter for text (§16). Kept for the history of decisions.*

Two families, with one rule that carries meaning: **Latin is set in the serif;
Ukrainian and English are set in the sans.** Throughout the site the reader can spot
the Latin at a glance, just as in her lessons. Every Latin span also gets `lang="la"`,
so screen readers switch pronunciation.

| Typeface | Licence | Role |
|---|---|---|
| **EB Garamond** (Georg Duffner, Octavio Pardo) | SIL OFL 1.1 | Latin only: the hero term, the wordmark *LinguaLatina*, course names (*Grammatica*, *Receptum*, *Clinica*), inline terms in lesson titles, the motto *Repetitio est mater studiorum*. Roman for the hero, italic inline. It descends from Garamond's 16th-century romans, the age when anatomical Latin was first printed. |
| **Fixel** (MacPaw, Kyiv) | SIL OFL 1.1 | Everything else. *Fixel Display* (width 87.5) at weight 600 for headings, *Fixel Text* (width 100) at weight 400 for body. It is a Ukrainian-made grotesque drawn for Ukrainian Cyrillic. |

Both are self-hosted and subset to Latin, Latin Extended-A and Cyrillic. Glyph
coverage was checked against her materials, including the stress marks and vowel
marks (*á é í ó ú ý*, *ä ë ö*, *ā ē ī ō ū*, *ĭ*) and Ukrainian *ґ є і ї*. EB Garamond
covers them all. Fixel lacks only *ȳ* and the modifier apostrophe *ʼ*: Latin never uses
Fixel, and Ukrainian copy uses the typographic apostrophe *’*.

Scale (following *The Elements of Typographic Style*; rem at a 16px root):

| Step | Mobile | Desktop | Use |
|---|---|---|---|
| Hero term | 3.75rem (60px) | 8rem (128px) | EB Garamond 400 |
| H1 | 2.25rem (36px) | 3rem (48px) | Fixel Display 600, line-height 1.1 |
| H2 | 1.75rem (28px) | 2.25rem (36px) | Fixel Display 600 |
| H3 | 1.3125rem (21px) | 1.5rem (24px) | Fixel Display 600 |
| Body | 1.0625rem (17px) | 1.125rem (18px) | Fixel Text 400, line-height 1.55, measure ≤ 68ch |
| Small | 0.875rem (14px) | 0.875rem (14px) | Glosses, captions |

Rules:
- Inline Latin in EB Garamond italic is set at 1.12em, so its smaller x-height matches Fixel's.
- Sentence case everywhere: no all-caps labels and no eyebrow labels above headings.
- Headings are a single colour, with no highlighted words.

## 6. Layout

**Alignment:** left-aligned, ragged right, never justified. Ukrainian words are long,
and justified text would open rivers.

**Grid:**
- **Mobile:** one column with 1.25rem side padding (320px of content at 360px).
- **Desktop:** a 12-column grid inside a 72rem container. Text blocks never exceed
  68ch.
- **Spacing:** only the layout wrappers carry vertical spacing between sections;
  components have no outer margins. This keeps CSS specificity from fighting over
  padding.

**Booking actions are always one tap away, never a popup.** On mobile, a fixed bottom
bar holds two buttons: «Написати в Direct» and «Заповнити анкету». On desktop the
same two sit in the sticky header. Their names never change across the site.

**Pages (same structure in both languages):**

| Ukrainian | English | Content |
|---|---|---|
| `/` | `/en/` | Home: term hero, who I am, how lessons work, offers overview, student results, teaching in English (UA only), how to sign up |
| `/courses/` | `/en/courses/` | Each offer in full: programme, format, prices (UA only), FAQ |
| `/about/` | `/en/about/` | Her story, diplomas, publications, Google Scholar |
| `/404.html` | | One bilingual "page not found" with links to both home pages |

### Home: mobile (390px)

```
┌────────────────────────────────┐
│ LinguaLatina               EN  │ header: wordmark in EB Garamond
│ Курси і ціни  Про мене  Відгуки│ nav row; no hamburger, no JS
├────────────────────────────────┤
│ Медична латина —               │ H1
│ просто і зрозуміло             │
│                                │
│ Пояснюю логіку термінів,       │ lede
│ щоб ви розуміли, а не зубрили. │
│                                │
│ endo  card  ítis               │ hero term, 60px
│ └┬─┘  └┬─┘  └┬─┘               │ red leader lines
│ все-  серце запа-              │ glosses, 14px
│ редині      лення              │
│ = запалення внутрішніх шарів   │
│   серця                        │
│ (↻ Розібрати інший термін) ━•• │ pill button + term dots
│                                │
│ Галина Шпинта — кандидат       │ credentials in one sentence
│ філологічних наук, доцент,     │
│ 17 років у НМУ ім. Богомольця. │
├────────────────────────────────┤
│ Хто я                          │ H2
│ ┌────────────────────────────┐ │
│ │ her photo, 4:5             │ │
│ └────────────────────────────┘ │
│ 2–3 short paragraphs           │
│ Моя історія                    │ link to /about/
├────────────────────────────────┤
│ Як проходять заняття           │ plain list, no cards:
│ 80% практики …                 │ practice, exercises made for you,
│ Інтерактивні вправи …          │ Zoom recordings for the year,
│ Підтримка в Telegram 24/6 …    │ Telegram support, PDFs and screenshots
├────────────────────────────────┤
│ Курси і ціни                   │ list rows: name / what for / length / from
│ Основний курс      від 899 грн │
│ Експрес-курс       від 2222 грн│
│ Впевнена вимова    від 499 грн │
│ Пробне з діагностикою  600 грн │
│ Індивідуально      від 700 грн │
│ Усі деталі курсів              │ link to /courses/
├────────────────────────────────┤
│ Результати студентів           │ id="vidhuky"
│ ┌ photo ┐ Настя, «Медицина»    │ case: request, then what we did,
│ └───────┘ 14 занять → 164 бали │ then result
│ … 2 more cases + the honest one│
│ “quote text” — Валерія         │ transcribed review quotes,
│ [screenshot]                   │ screenshot as evidence
├────────────────────────────────┤
│ Навчаю й англійською           │ UA only: one paragraph and a
│ English version of the site    │ link to /en/
├────────────────────────────────┤
│ Як записатися                  │ a real sequence, so numbered:
│ 1 Напишіть у Direct або        │
│   заповніть анкету             │
│ 2 Пробне заняття з діагностикою│
│ 3 Обираємо формат і графік     │
│ Instagram                      │ contact links, one per line
│ Telegram                       │
│ WhatsApp                       │
│ Email                          │
├────────────────────────────────┤
│ Repetitio est mater studiorum. │ footer motto in EB Garamond italic
│ © LinguaLatina   УКР / EN      │
╞════════════════════════════════╡
│ [Написати в Direct][Анкета]    │ fixed bottom bar, maroon
└────────────────────────────────┘
```

On the mobile bar the second button is shortened to «Анкета». The full label
«Заповнити анкету» is its accessible name.

\* In the desktop wireframe below, «Анкета*» stands for the full label «Заповнити
анкету», which fits at 1440px.

### Home: desktop (1440px)

```
┌──────────────────────────────────────────────────────────────────────────────────────┐
│ LinguaLatina  Курси і ціни  Про мене  Відгуки  EN   [Написати в Direct] [Анкета*]    │ sticky
├──────────────────────────────────────────────────────────────────────────────────────┤
│  cols 1–5                              cols 6–12                                     │
│  Медична латина —                                                                    │
│  просто і зрозуміло                     endo    card    ítis                         │ 128px
│                                         └─┬─┘   └─┬─┘   └─┬─┘                        │
│  Пояснюю логіку термінів, щоб             │       │       │                          │
│  ви розуміли, а не зубрили.           всередині  серце  запалення                    │
│                                                                                      │
│  Галина Шпинта — кандидат філоло-     = запалення внутрішніх шарів серця             │
│  гічних наук, доцент, 17 років у      Розібрати інший термін                         │
│  НМУ імені О. О. Богомольця.                                                         │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  Хто я        ┌ photo ──────┐   bio, 2–3 paragraphs (cols 6–11)                      │
│  (cols 1–2)   │ cols 3–5    │   Моя історія                                          │
│               └─────────────┘                                                        │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  Як проходять заняття   two columns of plain items, hairline between rows            │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  Курси і ціни   table: Курс | Для кого / для чого | Тривалість | Ціна від            │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  Результати студентів   4 cases in 2 columns; quotes in a 3-column text grid         │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  Навчаю й англійською (UA)   │   Як записатися 1–2–3 + contacts                      │
├──────────────────────────────────────────────────────────────────────────────────────┤
│  Repetitio est mater studiorum.                          © LinguaLatina   УКР / EN   │
└──────────────────────────────────────────────────────────────────────────────────────┘
```

### Courses and prices (`/courses/`)

The main course has nested levels (Basis ⊂ Medium ⊂ Maxi), and its 16 lessons are a
real sequence. The page shows both at once: a numbered lesson list with a coverage
bar for each level beside it. Structure is used here because the content *is*
nested.

Each course sits on its own tinted panel in its course shade (§4), with the accent as
a top edge. The page index shows the same accent as a small swatch, so a course is
recognisable by its colour on the home page, in the index and on its panel.

```
Desktop
┌──────────────────┬───────────────────────────────────────────────────────────────────┐
│ On this page     │ Основний курс «Медична латина» за 2 місяці                        │
│ (sticky, cols    │ Старт групи: 11.01.2027                                           │
│  1–3)            │                                                                   │
│ Основний курс    │  Lesson                                         Basis Medium Maxi │
│ Експрес-курс     │  1  Вимова літер і буквосполучень. Наголос        ┃     ┃     ┃   │
│ Впевнена вимова  │  2  Nomen substantivum. Неузгоджене озн.          ┃     ┃     ┃   │
│ Пробне заняття   │  …                                                ┃     ┃     ┃   │
│ Індивідуально    │  8  Ступені порівняння прикметників               ┃     ┃     ┃   │
│                  │  9  Рецептура. Хімічна номенклатура                     ┃     ┃   │
│                  │  …                                                      ┃     ┃   │
│                  │  12 Рецепти на м’які та рідкі форми                     ┃     ┃   │
│                  │  13 Клінічна термінологія. Словотвір                          ┃   │
│                  │  …                                                            ┃   │
│                  │  16 50 найчастотніших діагнозів. Репетиція ПК                 ┃   │
│                  │                                                                   │
│                  │  Prices          Basis      Medium     Maxi                       │
│                  │                  8 занять   12 занять  16 занять                  │
│                  │  У записі        899 грн    —          —                          │
│                  │  Міні-група 3–5  4400 грн   6600 грн   9000 грн                   │
│                  │  Індивідуально   8000 грн   11000 грн  16000 грн                  │
│                  │  Telegram 24/6   1 міс.     1,5 міс.   2 міс.                     │
│                  │                                                                   │
│                  │ Експрес-курс: 6 днів перед ПК                                     │
│                  │  Дні 1–2 / 3–4 / 5–6, format, prices, FAQ (<details>)             │
│                  │ Інтенсив «Впевнена вимова»: 3 дні                                 │
│                  │  День 1 / 2 / 3, for whom, mini-groups 5–10, prices               │
│                  │ Пробне заняття з діагностикою; Індивідуально (школярі, студенти)  │
└──────────────────┴───────────────────────────────────────────────────────────────────┘

Mobile: the page index becomes a short link list at the top. The lesson list is
grouped into three blocks with a maroon left rule: "Basis: заняття 1–8",
"+ Medium: 9–12", "+ Maxi: 13–16". The price table turns into one block per level.
```

### About (`/about/`)

```
┌──────────────────────────────────────────────────────────────────────────────┐
│ Моя історія                                                                  │
│ cols 1–7: her story in her voice, condensed from the slides; dated where     │
│ dates exist:                                                                 │
│   2003–2008  класична філологія, КНУ імені Тараса Шевченка                   │
│   2007       перші заняття зі студентами НМУ                                 │
│   2011       екзаменатор                                                     │
│   2012–2013  дисертація, монографія, диплом кандидата наук                   │
│   …          декрет, блог, онлайн-навчання; 2024 переїзд до Чехії            │
│ cols 8–12: her photo                                                         │
├──────────────────────────────────────────────────────────────────────────────┤
│ Дипломи: candidate-of-sciences diploma, associate-professor certificate      │
│ Праці: 6 covers (Medical Latin Terminology Workbook, workbooks, monograph),  │
│ each with title and co-authors as on the cover; Google Scholar profile link  │
└──────────────────────────────────────────────────────────────────────────────┘
```

The timeline is a real sequence, so it uses dates as markers. Nowhere else does.

### English pages

- Same layout and components as the Ukrainian pages.
- Prices are in US dollars, derived from the UAH prices (§15). Until 27 Nov 2026 the
  English pages showed no prices.
- No "teaching in English" block, since the whole site is the English offer.
- *ПК* is translated as "final module test (ПК)".
- Review quotes are translated and marked "Translated from Ukrainian".
- The About page also stresses what matters most to international students: her
  work in the НМУ dean's office for foreign students, and the English-language
  *Medical Latin Terminology Workbook*.

## 7. Motion

*Extended on 28 Nov 2026 at Volodymyr's request: more interactivity and motion (§17). The rules below still hold for the hero term; reduced motion still turns all motion off.*

- **One orchestrated moment.** On load, the hero term's parts move slightly apart and
  the red leader lines draw down to their meanings (about 600ms); as it ends, the
  switch button's turn icon spins once, to draw the eye to it. The same motion runs
  when the visitor taps «Розібрати інший термін».
- **Nothing else moves on its own:** no scroll reveals, no hover lifts on cards. Hover
  and focus change colour only.
- **`prefers-reduced-motion: reduce`:** the term appears already split and switches
  instantly; the icon doesn't turn.
- **Without JavaScript:** the first term shows, fully annotated, and the switch button
  and its dots are hidden.

## 8. Principles

1. **Show the method, don't claim it.** The first screen teaches one term.
2. **Typography teaches.** Serif means Latin; sans is everything else.
3. **Her words, her numbers.** Every claim comes from her materials. No invented stats,
   no stock photos, no anonymous praise.
4. **One bold thing.** The dissected term is the memorable element. Everything around
   it stays quiet: no shadows, gradients, card grids or decorative icons. The only
   ornaments are the faint Rome and library silhouettes, a tone away from the paper.
   The one icon, the turn arrow on the term switch, is there to say what it does.
5. **Structure only when content has structure.** Brackets and bars appear where
   levels nest or lessons follow in order; numbers appear only for real sequences.
6. **Booking is never more than one tap away, and never interrupts.**

## 9. Review against the brief: what I changed and why

I wrote a first pass, then checked it against the five traits that generated designs
cluster around, and against what I'd produce for any "tutor landing page" prompt.

| Axis | First pass | Why it read as a default | Revision |
|---|---|---|---|
| Palette | Warm cream paper `#F6F1E7`, maroon, gold foil | Cream with a serif display and a warm accent is the most common generated look. Gold foil reads as "premium" and fails contrast as text. | Cool *ward white* and *atlas grey*. Gold removed. The red is now a correction-pen colour with one job: annotation. **Reversed on 23 Nov 2026 at Halyna's request:** warm autumn pastels (§4, §14). Gold stays out, and the serif is still kept for Latin, so the warm paper doesn't pull the site back to the default look. |
| Type | EB Garamond for every heading, Fixel for body | A high-contrast serif display on a light page is the same default. Garamond on Ukrainian headings would also blur the Latin/Ukrainian rule. | Serif is reserved for Latin; headings use Fixel Display. |
| Hero | Her portrait on the right, headline on the left, three stat tiles (17 років / з 2011 / 172 бали) | "Big number, small label" is the default hero. | The dissected term. Credentials become one plain sentence; the portrait moves to «Хто я». |
| Offers | Five equal rounded cards with shadows and «Детальніше →» | The SaaS card kit, plus the trailing-arrow tell | A plain list and table, and a lesson list with level bars that shows Basis ⊂ Medium ⊂ Maxi. |
| Headings | A small all-caps eyebrow over every H2 (e.g. «КУРСИ») | Template chrome | Removed. Headings stand alone. |
| Motion | Fade-and-slide-up on every section | Generic, and it slows reading | One moment, tied to the core idea, which respects reduced motion. |
| Reviews | A carousel of chat screenshots | Hides content, needs JS, unreadable to screen readers | Transcribed quotes as real text, with the screenshot beside each as evidence. |
| Hero CTA | Two buttons under the headline | They duplicate the always-visible bar and header buttons. | Removed from the hero. The bar and header carry booking everywhere. |

**Similar-prompt check:** for "a website for a Latin tutor" I would have reached for
parchment, Roman columns and Trajan capitals. None of that is used. The plan is built
from *this* tutor's world: medical-term morphology, anatomy-atlas labels, a
correction pen, her maroon workbooks and her exam-prep vocabulary (ПК, 164 бали).
*Update, 23 Nov 2026:* Halyna asked for Roman and library imagery. It is kept faint
and secondary: flat silhouettes a tone away from the paper, never behind text, with
no parchment textures and no Trajan capitals. The dissected term stays the one bold
element.

## 10. Content sources

| Site section | Source in the materials |
|---|---|
| Bio, credentials | «Медична латина 2026–2027» slides (p. 2, «Хто я»), story slides, diploma screenshots |
| Story (About) | «Як я взагалі опинилася в медичній латині» slides |
| Main course (formerly the year course), programme, formats, prices | «Медична латина 2026–2027» slides (p. 4–7) and the course carousel; name, length and the recorded format from Halyna's feedback (23 Nov 2026) |
| Express course, FAQ, prices | «Експрес курс» slides; format list, groups and prices from Halyna's feedback; the fuller programme, audience, format details, quiz and mock test from her express-course landing (27 Nov 2026, §15) |
| Pronunciation intensive | «Впевнена латинська вимова» slides |
| Trial lesson with a level test | «Кейси», last slide, and «Діагностика рівня знань з латини» slides (blocks 1–5); merged, 50–55 min and 600 грн per Halyna's feedback |
| One-to-one lessons | Halyna's feedback: prices for schoolchildren and students, packages, payment terms |
| Cases | «Сторітейл КЕЙСИ» slides (Валерія, Настя, Настя, Юля) |
| Reviews | Review slides in the course, story and express decks (transcribed); Aleksandra's from the same screenshot as Dasha's; Nora's from Halyna's express-course landing |
| Publications | Screenshot of the six book covers |
| Hero terms | Level test, block 5; *bradykinesia*, *xanthodermia* and *hysterectomia* from her express-course landing |
| Free materials, exam preparation, VIVA LATINA, express-course reviews | Her Google Drive folder «Medicallatin» (Dec 2026, §18) |

Stock photos inside the Canva slides (libraries, statues, doctors) are **not** used:
their licence covers use inside Canva designs, not on their own. Only photos of
Halyna, her students, her documents and her books are used.

## 11. Placeholders waiting for your content

Each appears on the site with a dashed red outline and a `data-placeholder="NAME"`
attribute; `grep -rn "data-placeholder" site` lists them all.

| # | Placeholder | Where |
|---|---|---|
| 1 | ~~`EMAIL`: her email address~~ Filled: `info@medicallatin.com`, forwarded by Cloudflare Email Routing ([deployment.md §9](deployment.md#9-set-up-infomedicallatincom)) | Sign-up section, home pages (both languages) |
| 2 | ~~`GOOGLE_SCHOLAR_URL`~~ Filled: <https://scholar.google.com/citations?user=CSoCYNIAAAAJ> (9 Dec 2026) | About (both languages) |
| 3 | ~~`GOOGLE_FORM_UA_URL`, `GOOGLE_FORM_EN_URL`~~ Filled: Halyna's Google Forms (UA `forms.gle/nL2JLSmKrwMjaPT86`, EN `forms.gle/P2dxk6WHrSncGZrB7`), linked by their full addresses with `?hl=uk` / `?hl=en` ([google-form.md](google-form.md)) | Header, mobile booking bar, sign-up and course call-to-action buttons |
| 4 | ~~`LEVEL_TEST_PRICE`~~ Removed: the level test is now part of the trial lesson (600 грн) | |
| 5 | ~~`LEVEL_TEST_FORMAT`~~ Removed: the trial lesson with a level test is 50–55 min | |
| 6 | ~~`EXPRESS_NEXT_DATES`~~ Filled: 8.02, 22.02 and 9.03.2027 | |
| 7 | Stress marks and part glosses for the six hero terms: Halyna to confirm (not marked on the page) | Hero (both languages) |
| 8 | ~~`SCHOOL_PACKAGES`~~ Filled: 5 lessons 3400, 8 lessons 5300, 10 lessons 6700 грн (§14) | |

## 12. Open questions: answered

| Question | Answer |
|---|---|
| Do the 1:1 package prices (about 1000 грн per lesson) match "$18–22 per lesson"? | Yes. Show both. *Superseded on 23 Nov 2026: prices are now in UAH only (§14).* |
| "Half the regular rate" for the trial lesson on the English site? | Yes, acceptable. *Superseded on 23 Nov 2026: the English site said "On request"; since 27 Nov 2026 it shows $15 (§15).* |
| Google Forms | One form per language. |
| Titles in Ukrainian | «кандидат філологічних наук, доцент», as on the diplomas. |
| English proofreading | None planned; the English text ships as written. |
| Main-course levels | Basis = lessons 1–8, Medium = 1–12, Maxi = 1–16. |

## 13. Build notes (after approval)

- Layout:
  ```
  site/        published folder (Cloudflare Pages output directory)
    index.html, courses/, about/, en/…, 404.html
    assets/css/site.css, assets/js/term.js, assets/js/theme.js, assets/js/express.js
    assets/fonts/*.woff2 + OFL.txt
    assets/img/…   (deco/: the Rome skyline and library silhouettes)
    _headers   security and cache headers (strict CSP: self only)
    robots.txt, sitemap.xml, favicon.svg, og images
  docs/        design-plan.md, credits.md, google-form.md (not published)
  ```
- Cloudflare Pages settings: framework preset *None*, no build command, output
  directory `site`.
- Local preview, one command: `npx serve site`.
- Images are extracted once from the PDFs and screenshots and converted to WebP at 1x
  and 2x, with width and height set. Images below the fold are lazy-loaded.
- Each page has a canonical URL on `https://medicallatin.com`, `hreflang` links
  (uk, en, x-default) and Open Graph tags. The preview image is set in the site's own
  type.
- Quality floor:
  - Works down to 360px.
  - Visible focus: a 3px rust (correction-pen) outline with a 2px offset.
  - Reduced motion respected.
  - WCAG AA contrast (§4).
  - Semantic landmarks and real alt text: reviews are transcribed, not only shown as images.
  - Checked with screenshots at 390px and 1440px, in light and dark mode.

## 14. Revision after Halyna's feedback (23 Nov 2026)

Halyna reviewed the live site and sent her comments in Telegram. Each one, and what
changed:

| Her comment | What changed |
|---|---|
| Warmer, pastel, autumn colours instead of the cool clinical look | New warm palette in both themes (§4). Favicon and link-preview images redrawn in it. |
| Open in the light theme | Light is now the default for everyone; dark only via the switch (§4). |
| Something of Rome and of libraries in the background | Faint, flat silhouettes: a Rome skyline under the hero and above the footer motto, and a bookcase beside the page titles on Courses and About (§4, "Decoration"). |
| Each course in its own shade | A pastel shade and an accent per course, used on the course panels, in the page index and in the home offers list (§4). |
| «Річний курс» is now «Основний курс «Медична латина» за 2 місяці» | Renamed on the Ukrainian and English pages. Levels, prices and the 11.01.2027 start are unchanged. |
| The 899 грн recorded format is only the «Іменник» module | The table and the recorded-format note say so: stem, general characteristics, declensions, non-agreed attributes; lessons recorded in Telegram, questions in the Telegram chat. |
| Express course: groups every week in February 2027, her own format list, new prices | Start line, the seven-point format list and booking terms replaced. Group: 2222 грн when booking by 30.01, then +300 грн each week. One-to-one: 6000 грн by 30.01, then 7000 грн. Booking in advance with prepayment. The English site gives no numbers. |
| Trial lesson and level test are one offer | Merged into «Пробне заняття з діагностикою рівня знань»: 50–55 min, 600 грн, with the five test blocks. The separate level test and its placeholders are gone. English: "Trial lesson with a level test", price on request. |
| One-to-one prices and terms | Prepayment for at least 3 lessons. Schoolchildren 700 грн per lesson; students 1000 грн per lesson, packages of 5 / 10 / 16 lessons for 4350 / 8500 / 13300 грн, shown without percentages. 10 % off when students come 5–6 months before the ПК (July to November). |

Still open (asked of Halyna; nothing invented in the meantime):

- **Recorded «Іменник» module extras.** The old text promised a pronunciation bonus,
  10 interactive exercises and 2 weeks of Telegram support. Her new description
  doesn't mention them, so they were removed. Put them back if they still apply.

### Her follow-up answers (24 Nov 2026)

| Her answer | What changed |
|---|---|
| Express groups start on 8.02.2027, 22.02.2027 and 9.03.2027 | Replaces "every week in February 2027" on both languages' home and courses pages. Booking prices unchanged. |
| Schoolchildren's packages: 5 lessons 5400, 8 lessons 5300, 10 lessons 6700 грн | The 5-lesson price was a slip: it cost more than the 8-lesson package. Volodymyr confirmed 3400 грн. Shown as 3400 / 5300 / 6700 грн; the `SCHOOL_PACKAGES` placeholder is gone. |
| Specialised preparation for university entrance is priced individually, by request and time | A line under the schoolchildren's prices. |
| Students: from 1000 грн per lesson | "від 1000 грн" on the home and courses pages. |
| Students' packages: 10 % off from July to November; June–November 4350 / 8500 / 13300 грн (2 / 5 / 8 % off), December–May 4650 / 9000 / 13770 грн, for 5 / 10 / 16 lessons | A small table with the two seasons, without percentages. The June–November prices already include the seasonal 10 % (1000 грн × lessons, less 10 %, less 2 / 5 / 8 % is about 4410 / 8550 / 13250 грн), so the separate «Вчасне звернення: знижка 10 %» line was removed: it suggested an extra discount on top. Decided by Volodymyr. |

## 15. Halyna's express-course landing (27 Nov 2026)

Halyna made a one-page landing for the express course in Gemini Canvas. Its content
was merged into this site rather than published separately, so prices and dates live
in one place. Volodymyr made the calls below.

| From the landing | On the site |
|---|---|
| Programme as three blocks of two lessons, with the topics of each | Express section, both languages: «Заняття 1–2 / 3–4 / 5–6», replacing the plain list of six lessons. |
| A mock ПК on day 6; for one-to-one, a personal simulation of the oral ПК | In the programme and the format details. Confirmed by Volodymyr. |
| "Знайома ситуація?" (three typical problems) and who the course is for | Two short lists before the programme. |
| What each format includes; one-to-one = 6 individual lessons | Two side-by-side format cards with prices and what's included. |
| A 3-question quiz (anatomy, prescription, clinic) | "Перевірте себе за 60 секунд" in the express section. The Latin was checked: all three answers are correct. Each question shows its answer in a `<details>` without JavaScript. |
| A booking form that composes a message for Direct | "Записатися на експрес-курс": the visitor picks a group and format, adds a name and handle, and copies a ready message. Instagram can't pre-fill a message, so nothing is sent anywhere; the composer is hidden without JavaScript. |
| "100 % of students in a poll recommended the course" | Under "Після курсу ви". No poll screenshot was supplied; used at Volodymyr's request. |
| Reviews by Aleksandra and Nora | Home page reviews. Aleksandra's is quoted exactly as in her Telegram screenshot (the landing added a sentence she didn't write). Nora's has no screenshot; used at Volodymyr's request. |
| "Погляд екзаменатора", "Концентрат без зайвого" and her quote «Моя мета — …» | Home page, "Хто я". The quote has no other source; used at Volodymyr's request. |
| Her maiden name, «Галина Шпинта (Воскобойник)» | Home page, "Хто я", so former НМУ students recognise her. |
| *bradykinesia*, *xanthodermia*, *hysterectomia* | Three more hero terms (six in all). The part glosses are standard; Halyna should still confirm them (§11, item 7). |

Left out:

- **Access for 1 academic year.** Her 23 Nov list says half a year, which stays.
- **"Slide examples"** such as *tuberositas palatina nasalis anterior*, *Rp.: Supp.
  pulv. fol. Digitalis*, or *depuratus* for oil components. They couldn't be checked
  against her materials, and some look wrong.
- **The landing's own design** (Cormorant Garamond and Inter from Google Fonts,
  Tailwind from a CDN): third-party resources the site doesn't load.

**English prices.** The English pages now show prices too, in US dollars. The rule is
Halyna's English rate for a student's one-to-one lesson ($25, from her brief: "25–30
$") against the Ukrainian one (1000 грн): **$25 per 1000 грн**, applied to every
UAH price and rounded to whole dollars (halves up). So 600 грн → $15, 2222 грн → $56,
4400 грн → $110, 13300 грн → $333. To change the English level, scale every
dollar price by the same factor. The express group's weekly rise is described in
words ("the price goes up each week, $63 from 31 January") because $7.50 steps
don't round cleanly.

## 16. Redesign in the landing's style (28 Nov 2026)

Volodymyr asked for the whole site in the style of Halyna's express-course landing
(§15): the light theme exactly as the landing, the dark theme in matching dark colours.
This is now the site's visual system; §4 and §5 are kept only as history.

**Colour.** The light values are the landing's own Tailwind colours.

| Token | Light (landing) | Dark | Role |
|---|---|---|---|
| Parchment | `#FAF7F2` | `#1B1817` | Page background |
| Parchment band | `#F5F0E8` | `#211D1B` | Alternate sections (the landing's `parchmentDark` at 60 %) |
| Parchment dark | `#F2ECE1` | `#2A2522` | Hover and nested surfaces |
| Card | `#FFFFFF` | `#262120` | Cards |
| Espresso | `#231F20` | `#F2ECE1` | Text, primary buttons |
| Espresso muted | `#57514E` | `#B9AFA5` | Secondary text |
| Bronze | `#8C6D46` | `#C9A574` | Lines, brackets, markers, large figures, italic accents in headings |
| Bronze (small text) | `#7F623C` | `#D2B083` | Eyebrow labels and links |
| Bronze hover | `#735735` | `#DDBF92` | Button hover |
| Sage / sage ink | `#E9ECE6` / `#5A6650` | `#2B3027` / `#B7C6A6` | Status pills (next start), correct quiz answers |
| Warm border | `#E6DFD5` | `#3A332F` | Card borders and rules |
| Espresso card | `#231F20` | `#2E2825` | The advice card, the About call to action and the footer |

One deliberate deviation: the landing uses bronze `#8C6D46` for its small uppercase
labels too, which is 4.2–4.5:1 on its backgrounds and fails WCAG AA for small text. Small
bronze text here uses `#7F623C` (5.0:1 or more); bronze `#8C6D46` stays for lines and
large text, where 3:1 is enough. Contrast, lowest across background, band and card:

| Pair | Light | Dark |
|---|---|---|
| Text | 14.4 | 13.5 |
| Secondary text | 6.9 | 7.4 |
| Bronze small text and links | 5.0 | 7.8 |
| Bronze large text | 4.2 | 6.9 |
| Sage pill text | 5.1 | 7.5 |
| Primary button text | 15.3 | 15.0 |
| Footer text / secondary | 15.3 / 9.7 | 12.3 / 7.6 |

**Type.** The landing's fonts, self-hosted (`docs/credits.md`): **Cormorant Garamond**
(weight 600–700) for headings, the logo, prices and figures, and, in italic, for Latin;
**Inter** for everything else. Figures are lining (Cormorant's default is old-style).
The rule "serif means Latin" (§5) gives way to the landing's serif headings; Latin
stays recognisable because it is always italic.

**Components** (all from the landing):

- Sticky translucent header with the logo: the landing's sprig in an espresso circle,
  «LINGUALATINA» in spaced capitals, «Медична латина» / "Medical Latin" under it. The
  favicon is the same mark.
- Small uppercase bronze labels ("eyebrows") over section headings; centred section
  heads; alternate sections on the parchment band.
- White cards with 24 px corners, a warm border and a soft shadow; 16 px corners for
  buttons, fields, FAQ items and nested boxes; pills for status and tags.
- Buttons: espresso with a bronze hover (primary), white with a border (secondary).
- Hero: a pulsing sage status pill, a serif headline with an italic bronze phrase,
  two buttons and a row of four metrics (17 years, examiner since 2011, 80 % practice,
  24/6 support: all from her materials), and a white card holding the dissected term.
- The landing's dark espresso card for the advice under the student cases and for the
  About call to action; the footer is an espresso band.
- FAQ as separate rounded boxes with + / −; quiz options as rounded buttons that turn
  sage or rust; the express-course formats as the landing's price cards, the group one
  framed in bronze.

**What stays from earlier decisions** (Volodymyr's choices for this redesign):

- **Decoration:** the landing's sprig in a dashed circle sits behind the hero; the
  Rome skyline stays, faint, above the footer motto; the library bookcase stays beside
  the titles on Courses and About.
- **A colour per course:** cards are white as on the landing, and each course keeps its
  colour (§4 table) as a 5–6 px cap on its card and as its swatch in the page index.
- The dissected term, its switcher and dots, the light/dark switch (light by default),
  the mobile booking bar, and every quality rule in §13.

## 17. Course colours and interactivity (28 Nov 2026)

Volodymyr found the white course cards of §16 hard to tell apart and asked for a more
interactive, "fancier" site. His choices: a tint and an icon per course, and all ten
interactive touches offered.

**Each course in its own colour.** Every course card (home offers and Courses page) is
in its course's pastel tint, with its accent as a cap and a line icon in a white circle.
The page index shows the same icons. Inside a course card, nested boxes turn white and
small labels use the course's dark "ink", so everything keeps AA contrast.

| Course | Icon | Tint (light / dark) | Accent | Ink (light / dark) |
|---|---|---|---|---|
| Main course | Book | `#F7E4CF` / `#3A2A1C` | `#D49E6A` / `#9C7148` | `#7A4A1C` / `#EDBE8C` |
| Express course | Lightning | `#F6DFD9` / `#3D2826` | `#C98E82` / `#94635A` | `#843A2E` / `#EDAA9C` |
| Confident Pronunciation | Speech bubble | `#E3EBD8` / `#28331F` | `#9DAD7C` / `#6F7D55` | `#46572C` / `#BCD29A` |
| Trial lesson | Magnifier | `#F5EAC6` / `#3A321A` | `#CFAF57` / `#9A8240` | `#6A5212` / `#E8CF7C` |
| One-to-one lessons | Person | `#EEE0EA` / `#36283A` | `#B08FA4` / `#7E6476` | `#6E4062` / `#DDB5D2` |

Contrast on the tints (lowest of the five): text 12.8, secondary text 6.1, course ink
6.0 (light); 10.8, 5.9 and 7.1 (dark).

**Interactivity.** Every piece is an enhancement: without JavaScript the content is all
there, and with "reduce motion" nothing moves.

| Feature | How | Without JS / with reduced motion |
|---|---|---|
| Cards and headings rise into place as they scroll in | CSS scroll-driven animation (`animation-timeline: view()`) | Shown at once; browsers without support also show them at once |
| Parallax: the hero sprig drifts and turns, the bookcase lifts, the footer skyline slides in | CSS view timelines | Still |
| Cards lift on hover; whole offer cards are links; button arrows nudge | CSS, hover-capable screens only | No lift |
| Phone menu drawer behind ☰ (Esc closes) | `ui.js` | The links stay as a row |
| Hero figures count up (17 років, 80 %) | `ui.js`; screen readers get the final text | Final values |
| Reviews swipe sideways on phones, with dots | CSS scroll snap + `ui.js` dots | A swipeable row without dots |
| Review screenshots open in a viewer: previous / next (buttons, ← →, swipe), zoom (− % +, + and − keys, pinch, Ctrl+wheel, double-click), pan by scroll or drag | `ui.js`, a modal `<dialog>`, dark in both themes | The link opens the image |
| Express programme as tabs (Lessons 1–2 / 3–4 / 5–6) | `courses.js`, ARIA tabs with arrow keys | Three stacked blocks |
| Main course: Basis / Medium / Maxi switch lights up the level's lessons and price row, with a price summary | `courses.js` | Levels shown as before |
| Page index highlights the course being read | `courses.js` | Plain index |
| Price calculator | `courses.js`, prices in a JSON block on each courses page (UAH / USD) | A note pointing to the prices on the page |

Smooth scrolling for in-page links is on only without reduced motion.

**Level switch.** The pressed level button, its lessons, its price row and the summary
share one soft fill: the course accent mixed into its tint (45 % light, 30 % dark, so
secondary text keeps AA). The pressed button adds a course-ink border. Lessons of
several levels join into one rounded panel. On wide screens the ladder and the main
price table hang 0.75 rem into the card's margin, so the fill has room around the text
and nothing moves when a level is chosen. On phones the "Показати рівень" label sits on
its own line and the three levels share one even row.

**Screenshot viewer.** The review screenshots are small (335–652 px wide), so the viewer
fits each one to the screen but enlarges it at most 1.5 times, and zooms up to 400 % of
its real size. A screenshot linked twice (a case and its review) appears once, captioned
with both names.

**Calculator data.** The calculator's prices live in the `<script type="application/json"
class="calc__data">` block at the end of `courses/index.html` and `en/courses/index.html`.
They are the same prices as the tables on the page: when a price changes, change it
there too (README, "Prices").

## 18. Halyna's Drive materials (9 Dec 2026)

Halyna shared a Google Drive folder with four subfolders, each with a short brief and
its resources. Volodymyr's choices: the English site gets everything too, with the
tables translated into English (at first they stayed in Ukrainian; translated on the
same day at his request); exercises are linked, not embedded; the
two guides she sent as screenshots are typed out as page text; the homeopathy lines
stay, with a note; prices of the new courses are «за запитом» / "on request"; VIVA
LATINA's LATINUM course starts on 19 April 2027; both sign-up forms list the new
courses.

**Free materials page** (`/materialy/`, `/en/materials/`; «Безкоштовні матеріали» /
"Free materials" in the menu). The courses page's layout: a page index with icons on
wide screens, then one card per section:
- four LearningApps exercises, as link cards that open in a new tab;
- three PDFs to download, with their page count and size;
- 60 frequent diagnoses (Latin with a Ukrainian or English translation);
- wounds, habitus, pulse and face, in columns that balance on wide screens;
- prescription abbreviations, as a table;
- what is written with a capital letter (typed from her screenshots);
- 25 medicinal plants: Latin name, the story behind it, use in homeopathy, under a
  note that this isn't medical advice;
- a closing call to sign up.

On the English page everything is in English except the Latin. The English is my
translation of Halyna's Ukrainian, with the usual English medical terms (for
example *pulsus filiformis*, thready pulse; *pneumonia non nosocomialis*,
community-acquired pneumonia) and British spelling, as on the rest of the site. A
few lines follow her Ukrainian closely rather than the usual English term:
*tussis convulsiva chronica* is "chronic convulsive cough", not whooping cough, and
*pulsus celer* / *tardus* are "quick" / "slow", kept apart from *frequens* / *rarus*
("frequent" / "infrequent", the rate). The exercises and PDFs it links to stay in
Ukrainian and say so.

**Header.** A fifth menu item no longer fits beside the buttons between 1024 and
1280 px, so the full menu now shows from 80em (1280 px); below that, the ☰ drawer
takes over at every width.

**Two new courses on the Courses page**, each with its own colour and icon (contrast
on the tint, light / dark: text 13.2 / 12.2 and 12.8 / 12.5; secondary text 6.3 / 6.7
and 6.1 / 6.8; course ink 6.8 / 8.2 and 7.1 / 8.4):

| Course | Icon | Tint (light / dark) | Accent (light / dark) | Ink (light / dark) |
|---|---|---|---|---|
| Exam preparation | Target | `#E1E8EF` / `#222B34` | `#8EA4B8` / `#5D7187` | `#36506A` / `#AFC6DC` |
| VIVA LATINA | Temple | `#E7E2F0` / `#2A2636` | `#9D8FBF` / `#6D6394` | `#4E3F7A` / `#C9BEEB` |

- **Preparation for the final module test or exam** follows the express course: it
  is built on that programme, adjusted after the trial (diagnostic) lesson.
- **VIVA LATINA** comes after the one-to-one lessons: Latin beyond medicine, with
  two courses, «LATINUM: Past & Praesent» and «LATINA: Lingua, Historia, Culturae».
  Each is shown in a white sub-card.
- Both have home-page cards too.

**Express-course reviews.** Under the express course's results: seven review
screenshots from her Instagram stories, then the post-course survey (an average of
5.00 from 6 answers) and five survey screenshots. The thumbnails sit in a masonry of
two columns (three from 48em) and open in the screenshot viewer, which takes each
caption from the link's `data-caption`.

**Flagged to Halyna, published as she wrote them:**
- the origins given for some plant names (Arnica, Thuja, Tilia, Ginkgo, chamomile
  "in Egypt") are doubtful;
- the wound list joins her document and her PDF (12 types);
- VIVA LATINA's «Паралелі з латинською, українською та німецькою граматикою» is
  kept word for word;
- «діагностичне заняття» links to the trial lesson, which includes the level test;
- her Canva presentation link opens the design for editing by anyone with it. It
  isn't used on the site, but she may want to share it as view-only.

## 19. New-year discount and the Scholar link on the home page (30 Dec 2026)

Halyna asked for «знижка до 10.01 на індивідуальний формат». Volodymyr confirmed it is
10 %, for students only, on both language versions, and that it should disappear by
itself after the date.

- **The note:** «−10 % для студентів до 10 січня» / "10% off for students until 10
  January" on the one-to-one card of both home pages, and a fuller line at the top of
  the one-to-one section of both courses pages. It is a small box in the one-to-one
  lessons' colours: a white (dark: surface) fill, the course accent as border, course
  ink for the text, the figure in Cormorant. The figure stays on the left and only the
  text wraps on narrow cards. The listed prices don't change: the discount isn't
  worked into them.
- **Expiry:** `data-until="2027-01-10"`; `ui.js` hides the note from 11 January by the
  visitor's clock (tested with a fixed clock: shown at 10 January 23:59, gone at
  11 January 00:00). Without JavaScript it stays, so it must also be deleted from the
  HTML (README, "Time-limited offers").
- **Scholar:** besides the About pages, the home page's «Хто я» / "About me" paragraph
  now links her Google Scholar profile, right after the dissertation, monograph and
  workbooks. The link has no `hl` parameter, so Google uses the visitor's language
  (`hl=ua` in her message isn't a language code; Ukrainian is `uk`).

## 20. Sales redesign (30 Dec 2026)

Volodymyr asked for a more commercial, professional site, focused on selling the
courses and one-to-one lessons. Before it, the first screen sold a teaching method (the
headline and the dissected term), every button came as an equal pair («Написати в
Direct» / «Заповнити анкету»), seven offers had equal weight in seven pastel colours,
the first price was about 5000 px down on a phone, and the courses page was 24,700 px
long on a phone, with the express prices below its reviews and survey.

**His decisions:**
- **Main action:** the booking form, opened with the course already ticked; Direct stays
  as the second choice.
- **Look:** keep Halyna's fonts, parchment and bronze; drop the pastel colour per course;
  calmer and more structured.
- **Scope:** every page, in both languages.
- **Focus:** left to me. The main course, the express course and one-to-one lessons,
  with the trial lesson as the low-risk first step. Exam preparation, Confident
  Pronunciation and VIVA LATINA stay, with less weight.
- **Removed:** the express course's Direct-message composer, and the ambient motion.
- **Main course price:** «від 4400 грн», with the 899 грн recorded module on its own line.
- **No payment FAQ** until Halyna gives the facts.
- **One-to-one lesson rules:** a lesson can be cancelled once a month, and moved with
  more than 6 hours' notice.

**Audience and job.** Most visitors are Ukrainian medical, dental and pharmacy students
who come from Instagram on a phone, worried about the ПК and short on time; some are
schoolchildren or their parents; foreign students read /en/. The first screen should
match the visitor's situation to one offer, show its price and start, and open the form
with that course ticked. Trust (results, her examiner background) comes next, then the
detail.

### The course finder (home pages)

The hero's card asks «Яка у вас ситуація?» / "What's your situation?". Five choices,
each showing one offer, with its start, price and a button to the form with that course
ticked. Each match comes from Halyna's own descriptions of the courses.

| Choice | Offer shown | Ticked in the form |
|---|---|---|
| «ПК уже скоро» / "My final test is soon" | Express course | Express course |
| «До ПК 1–2 місяці» / "1–2 months until my test" | Main course (start 11.01.2027) | Main course |
| «Хочу розібратися за семестр» / "I want to understand it this semester" | One-to-one lessons, students | One-to-one lessons + one-to-one format |
| «Я школяр» / "I'm still at school" | One-to-one lessons, schoolchildren | One-to-one lessons + one-to-one format |
| «Не знаю, з чого почати» / "I don't know where to start" | Trial lesson | Trial lesson |

The choices are native radio buttons drawn as chips, in a labelled radio group. The
offers are shown with `:has()`: only the chosen one appears. Without `:has()` all five are
listed and the chips are hidden. It needs no JavaScript. The first choice, the express
course, is selected on load.

### Pages

- **Home:**
  1. The hero: a plain headline (her line «через логіку, а не зубріння», no longer
     accented), what is taught and to whom, the finder, her credentials beside a small
     photo (`halyna-face-96/192.webp`, cropped from her portrait), and the real
     results (159, 164 and 172 points).
  2. Courses and prices: the main course, the express course and one-to-one lessons as
     cards, each with its price first and its button at the foot. The trial lesson is
     the page's one espresso band. The other three courses are a list.
  3. Results.
  4. «Хто я» / About me.
  5. How lessons work, with the dissected term beside the lesson notes: it shows the
     method rather than opening the page.
  6. How to sign up: the steps in the wider column, teaching in English beside them.
- **Courses:**
  - The sections run in sales order: main, express, one-to-one, trial, exam
    preparation, pronunciation, VIVA LATINA, calculator.
  - The page index is also a price list.
  - Every course opens with a box: its price, its next start, «Записатися на …» and
    «Запитати в Direct». The express course instead goes from its start dates straight
    to its two formats, each with its own button.
  - The calculator's button opens the form with the chosen course and format ticked.
- **About and Materials:** her name is the About page's title. The closing card books
  the trial lesson.
- **Everywhere:** «Записатися» / "Sign up" (the form) is the first button in the header
  and the booking bar, with Direct beside it.

### Prefilled booking links

Google Forms ticks a choice when the link carries `usp=pp_url&entry.<question>=<option
text>`. The question IDs are public, in each form's page:

| Form | «Що вас цікавить?» / "What are you interested in?" | «Який формат вам зручніший?» / "Which format suits you?" |
|---|---|---|
| UA | `entry.1867952222` | `entry.978172498` |
| EN | `entry.1585744576` | `entry.931536650` |

Checked in a signed-out browser: the links tick the course and the format in both
forms. An option text in a link must match the form exactly. If an option is renamed
(`updateChoices`), its links still open the form but tick nothing until they're updated
([google-form.md](google-form.md)).

### Visual system

What stays from §16: Cormorant Garamond and Inter, parchment, espresso and bronze, the
white cards, light by default, the logo, the footer skyline and the page-head bookcase.

| Changed | Now |
|---|---|
| A pastel tint, accent and ink per course (§17) | One bronze for all; each course keeps its icon, in bronze |
| Tracked uppercase labels over headings | Gone; section heads are left-aligned |
| An italic bronze phrase in the headline | A plain headline |
| Hero figures (17 років, з 2011, 80 %, 24/6), counting up | Her credentials as one sentence beside her photo |
| The sprig line art behind the hero | Gone (the file too); the sprig stays in the logo |
| The same soft shadow under every card | A border only; the finder keeps its shadow |
| The advice under the cases on an espresso card | A note with a bronze rule; espresso marks the trial lesson |
| Cards rising in, lifting on hover; parallax; a pulsing dot | Nothing moves on its own; menu, tabs, levels, viewer and finder still answer a click |
| The discount note in the course's colours | Rust, the colour kept for deadlines (also the express price rise) |

New colour pairs, light / dark (AA needs 4.5, or 3 for icons):

| Pair | Light | Dark |
|---|---|---|
| Rust note text on its fill | 5.7 | 6.5 |
| Rust deadline on a card | 6.5 | 7.3 |
| Chosen chip | 15.3 | 15.0 |
| Trial band text / secondary text | 15.3 / 9.7 | 12.3 / 7.6 |
| Trial band button | 4.8 | 7.7 |
| Muted text in the price box | 7.3 | 8.2 |
| Muted text on the level fill | 6.4 | 5.0 |
| Bronze icon on a card | 5.7 | 7.8 |

### Review against the brief

Several of the site's traits were defaults that appear whatever the subject: uppercase
labels over every heading, an accented headline phrase, a "big number, small label"
row, identical cards with the same shadow, and fade-ups and hover lifts on everything.
They are gone. The palette itself (warm parchment, a serif display, a bronze accent) is
also a common default, but here it is the brief: Halyna chose it, and Volodymyr kept
it. So the change is spent on structure rather than colour. The one bold element is the
finder, because the offers really do map onto how much time a student has before the
ПК. Numbered markers stay only where the content is a sequence: the sign-up steps and
the express lessons.

**Checked:**
- axe (WCAG 2.2 A and AA, best practices) on all nine pages, light and dark, at 390
  and 1440 px: no violations;
- no horizontal overflow from 320 to 1440 px;
- no console errors or CSP reports under `wrangler pages dev`;
- the HTML passes html-validate;
- screenshots at 390 and 1440 px, light and dark.
