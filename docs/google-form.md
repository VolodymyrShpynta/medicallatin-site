# Booking forms

Halyna's **own Google account** owns the forms, so the answers go to her. There's one
form per language: each site links to its own form, and the questions stay short.

## The live forms (created 29 Nov 2026)

| | Short link | Title |
|---|---|---|
| UA | <https://forms.gle/nL2JLSmKrwMjaPT86> | «Запис на навчання: медична латина» |
| EN | <https://forms.gle/P2dxk6WHrSncGZrB7> | "Medical Latin lessons: sign-up" |

The site's buttons use the full addresses with a language hint (`hl`) for Google's own
labels ("Your answer", "Submit", "Clear form", "This is a required question"):
- UA: `https://docs.google.com/forms/d/e/1FAIpQLSdc-5gryQdECAscooPXOJWJ86hRHnCQi1w2IDstTpJMHwz3EA/viewform?hl=uk`;
- EN: `https://docs.google.com/forms/d/e/1FAIpQLSeb7xTJE3DWVosx-4O6E1X3mXUDowodpXy49RL-2h_mQMIC_Q/viewform?hl=en`.

**Google's labels follow the visitor's language, not the form's.** Google Forms has no
language setting, and the visitor's browser language overrides the hint. Tested on 29
Nov 2026 on the English form with `?hl=en`, signed out:

| Visitor's browser language | Google's labels |
|---|---|
| English | English |
| Ukrainian | Ukrainian ("Надіслати") |
| Czech, German, Hindi | Czech, German, Hindi |

The hint still matters in one case: without it, an English browser in Czechia got
Czech labels. So a student with an English browser always sees the English form fully
in English. Anyone else sees our questions in English and Google's buttons in their
own language, as on every Google Form. Only a form on the site itself could fix every
label (see "If the form ever moves onto the site").

- **Theme** (set in each form's **Customise theme** panel): colour `#8C6D46`, the
  site's bronze, on the light background Google derives from it (`#F4F0ED`, close to
  the site's parchment). The title is in EB Garamond, the nearest Google Forms offers
  to the site's Cormorant Garamond. Questions and text stay in Roboto, because Inter
  isn't offered.
- **Owner:** Halyna's Google account. To edit a form, open it from
  [Google Forms](https://docs.google.com/forms) in that account. The edit links aren't
  kept here.
- **Answers:** the Google Sheet «LinguaLatina: анкети з сайту», with tabs
  «Анкети UA» and «Forms EN». It isn't shared with anyone. Email notifications for new
  answers are on for both forms.
- **The script** that built them is saved in her Apps Script as «LinguaLatina:
  створення анкет для сайту». Don't run `createForms` again: every run creates new
  forms. To change the options later, see "Change the options of the live forms".
- **Checked from a signed-out browser:**
  - both forms open without signing in;
  - all 11 questions show, 8 of them required;
  - the username and length rules reject bad answers with their messages.
- **Tested end to end (29 Nov 2026):** a test answer through each form showed the
  thank-you page with its link back to the site, and the notification email arrived.
- **Updated 9 Dec 2026:** «Що вас цікавить?» / "What are you interested in?" gained
  the exam preparation and the two VIVA LATINA courses. Checked signed out: every
  question's options match the script.
- **On the site:** 33 links per language open these forms (since 30 Dec 2026). 23 of
  them tick a course, and sometimes a format, as the form opens (see "Prefilled links"
  below). A changed form keeps its address, so the site needs editing only if a form is
  replaced by a new one, or if an option the links tick is renamed.

## Prefilled links

Each course's booking button opens the form with that course ticked in «Що вас
цікавить?» / "What are you interested in?" (and for one-to-one lessons and the express
formats, «Який формат вам зручніший?» / "Which format suits you?"). Google Forms does
this when the link carries `&usp=pp_url&entry.<question ID>=<option text>`. The
question IDs come from each form's public page:

| Form | Course question | Format question |
|---|---|---|
| UA | `entry.1867952222` | `entry.978172498` |
| EN | `entry.1585744576` | `entry.931536650` |

- **The option text must match the form exactly,** quotes and dashes included,
  percent-encoded in the link (and with `&` written `&amp;` in the HTML). A link
  whose text no longer matches still opens the form, but ticks nothing.
- **They live in:** the buttons on the home pages (finder and course cards), the
  courses pages (each course's box, the express formats and the section ends), the
  About and Materials pages (the trial lesson), and the calculator's data on both
  courses pages (`"form"` in the `calc__data` block: the question IDs and the option
  texts its button uses).
- **When an option is renamed** with `updateChoices`, update its text in those places:
  find them with `grep -rn "entry.1867952222\|entry.1585744576" site` and
  `grep -rn '"form"' site`. A new course needs its own links too.
- Checked on 30 Dec 2026 in a signed-out browser: the links tick the course and the
  format in both forms.

## Change the options of the live forms

When a course is added or renamed, change the options in the script and run
`updateChoices` rather than editing each form by hand:
1. In [`tools/create-google-forms.gs`](../tools/create-google-forms.gs), edit the
   choices in `FORMS` (both languages) and the tables under "The questions" below.
2. Signed in to Halyna's account, open her Apps Script project «LinguaLatina:
   створення анкет для сайту» and replace the code with the script.
3. Fill in `LIVE_FORM_IDS`: each form's ID is the part of its edit link between
   `/forms/d/` and `/edit`. They aren't kept in this repo.
4. **Save**, choose `updateChoices` and click **Run**. The log says "options updated"
   for each form.
5. On the site, update the links that tick a renamed option, and add links for a new
   course ("Prefilled links" above). Question IDs don't change when options do.

It rewrites the options of every checkbox and multiple-choice question to match the
script, so a change made by hand in a form is lost unless it's in the script too.
Answers already received don't change.

## Create them with the script (about 5 minutes)

Already done (above). These steps are kept in case the forms ever need re-creating,
for example in another account.

[`tools/create-google-forms.gs`](../tools/create-google-forms.gs) builds both forms
exactly as described below:
- all questions, answer limits and settings;
- one Google Sheet that collects both forms' answers, in two tabs.

It also **publishes** the forms: since July 2026, forms created by a script start
unpublished and take no answers.

1. Sign in to **Halyna's** Google account and open <https://script.google.com>, then
   **New project**.
2. Replace everything in the editor with the script, then **Save**.
3. Choose `createForms` in the function list and click **Run**. Google asks for
   permission to manage forms and spreadsheets in this account: allow it. Google may
   warn that the app isn't verified. That's expected for your own script: **Advanced →
   Go to … (unsafe)**.
4. The **Execution log** prints:
   - the two `https://forms.gle/…` links for the site;
   - the forms' edit links;
   - the answers sheet.

   Run it only once, because every run creates new forms.
5. By hand, in each form:
   - **Responses → ⋮ → Get email notifications for new responses**: no script can set
     this;
   - **Customise theme**: paste `#8C6D46` into the custom colour's hex box in one go
     (typed key by key, Google can save a half-typed short code such as `#8C6`), keep
     the light background, and set the title font to EB Garamond. Reload to check it
     was saved.
6. Open each `forms.gle` link in a **private window** and check that it opens without
   signing in.
7. Put the forms' full addresses, with `?hl=uk` / `?hl=en`, on the site's form buttons
   in place of the old ones (`grep -rn "docs.google.com/forms" site`), and update the
   table above.

Making a form by hand instead works too: follow the settings, questions and limits
below.

## Form settings

- **Collect email addresses:** off. Students are contacted through the Instagram or
  Telegram username they give, so the form collects less personal data.
- **Limit to 1 response:** off. It would force students to sign in to Google.
- **Edit after submit, "Submit another response" link, response summary:** all off.
- **Responses:** link to a Google Sheet, and turn on email notifications for new
  responses.
- **Confirmation message,** with a link back to the site. Google Forms can't redirect
  after submitting, but it makes a full `https://` address in this message clickable.
  Each message has a blank line before its last line:
  - UA: «Дякую! Я напишу вам в Instagram або Telegram.» Last line: «Повернутися на
    сайт: https://medicallatin.com/»
  - EN: "Thank you! I'll message you on Instagram or Telegram." Last line: "Back to the
    site: https://medicallatin.com/en/"
- **Closed-form message** (shown if the form is paused, see "If spam arrives"):
  - UA: «Анкета тимчасово закрита. Напишіть мені в Direct, будь ласка:
    https://ig.me/m/lingualatina_halyna»
  - EN: "The form is closed for now. Please message me in Direct:
    https://ig.me/m/lingualatina_halyna"
- **Halyna's Google account has 2-Step Verification on.** The answers are students'
  personal data. Share the responses sheet with nobody else, and never publish its link.

## Answer limits

The form runs on Google's servers, so a flood of submissions lands on Google, not on
the site. What Halyna can still control is how much each answer may hold. On each
question below: **⋮ → Response validation**, pick the rule, and paste the error text.
Every other question is a choice, so it can't hold long text. The only exception is the
**Other…** option in question 4, which Google doesn't let you limit.

| # | Question | Rule | Error text (UA / EN) |
|---|---|---|---|
| 1 | Name | Length → Maximum character count → 60 | «Не більше 60 символів» / "60 characters at most" |
| 2 | Instagram or Telegram username | Regular expression → Matches → `^\s*@?[A-Za-z0-9._]{1,32}(\s*[,/ ]\s*@?[A-Za-z0-9._]{1,32})?\s*$` | «Нік латиницею, наприклад @your_nick (можна два через кому)» / "Username in Latin letters, e.g. @your_nick (two are fine, separated by a comma)" |
| 3 | Where do you study | Length → Maximum character count → 150 | «Не більше 150 символів» / "150 characters at most" |
| 6 | Exam date | Length → Maximum character count → 60 | «Не більше 60 символів» / "60 characters at most" |
| 10 | When can you study | Length → Maximum character count → 150 | «Не більше 150 символів» / "150 characters at most" |

The username rule accepts one or two usernames (Latin letters, digits, `.` and `_`,
with or without `@`). It rejects web links, phone numbers and long text, which is what
spam bots usually send.

## If spam arrives

Google Forms has no CAPTCHA setting, so Halyna has these switches instead, mildest
first:

1. **Delete the spam:** in the **Responses** tab, or as rows in the linked sheet.
2. **Pause the form:** **Responses → Accepting responses** off. The closed-form
   message above sends students to Direct, and the site's Direct button keeps working.
3. **Mute the notifications** while it lasts: **Responses → ⋮ → Get email
   notifications for new responses** off, so her inbox isn't flooded.
4. **Require a Google sign-in**, as a last resort: **Settings → Responses → Limit to
   1 response** on. Bots are stopped, but every student then has to sign in to Google,
   so turn it off again once the spam stops.

## If the form ever moves onto the site

Decided on 28 Nov 2026: stay with Google Forms. If a form in the site's own design is
wanted later, the plan is a Cloudflare Pages Function that emails each answer to
Halyna. Cloudflare Email Sending to a verified address is free. The function would:

- reject submissions over about 8 KB, answers over their length limits and unknown
  options;
- limit each IP address (Cloudflare's free rate-limiting rule, plus a limit in the
  function) and cap the number of emails per day;
- use a hidden trap field, a minimum time to fill in the form and an Origin check
  against bots. Cloudflare Turnstile is approved as an extra bot check: it needs
  `challenges.cloudflare.com` in the security policy;
- send a plain-text email with a fixed subject, and store neither the answers nor IP
  addresses.

On the free plan this can't produce a bill. Past 100,000 function calls a day it
returns errors until midnight UTC, and the static pages keep working.

## The questions

11 questions, 8 of them required. The script creates exactly these. Question 8
originally mixed courses and formats, and it predated the main course. It's now two
questions:
- **8**, the courses, named as on the site;
- **9**, the format: every course comes as a mini-group or one-to-one.

If Halyna wants 10 questions, drop question 5 (optional).

## Ukrainian form: «Запис на навчання: медична латина»

Description: «Кілька питань, щоб я підібрала формат і програму саме для вас.
Займе 2 хвилини.»

| # | Question | Type | Required | Options |
|---|---|---|---|---|
| 1 | Як до вас звертатися? | Short answer | Yes | |
| 2 | Ваш нік в Instagram або Telegram (для зв’язку) | Short answer | Yes | |
| 3 | Де ви навчаєтеся? (заклад, факультет або спеціальність, курс) | Short answer | Yes | |
| 4 | Для чого вам латина? | Checkboxes | Yes | Підготуватися до ПК або іспиту / Підтягнути поточні оцінки / Зрозуміти предмет, а не зазубрити / Вимова й наголос / Вступ або навчання в медичному ліцеї / Для роботи / Інше… |
| 5 | Що зараз найскладніше? | Checkboxes | No | Вимова і наголос / Іменник, неузгоджене означення / Прикметник, узгоджене означення / Рецептура / Клінічна термінологія / Лексика / Не знаю, з чого почати |
| 6 | Коли у вас ПК або іспит? | Short answer | No | |
| 7 | За який час хочете досягти результату? | Multiple choice | Yes | До тижня / 2–4 тижні / 1–2 місяці / Протягом семестру або року |
| 8 | Що вас цікавить? | Checkboxes | Yes | Основний курс «Медична латина» за 2 місяці / Експрес-курс: 6 днів перед ПК / Підготовка до ПК чи іспиту (індивідуально або в парі) / Інтенсив «Впевнена вимова»: 3 дні / Пробне заняття з діагностикою рівня знань / Індивідуальні заняття (разові або абонемент) / Підготовка до вступу (для школярів) / VIVA LATINA: курс «LATINUM: Past & Praesent» / VIVA LATINA: курс «LATINA: Lingua, Historia, Culturae» / Ще не знаю |
| 9 | Який формат вам зручніший? | Checkboxes | Yes | Міні-група / Індивідуально / У записі (лише модуль «Іменник») / Ще не знаю |
| 10 | Коли вам зручно займатися? (дні, час, часовий пояс) | Short answer | No | |
| 11 | Згода | Checkbox | Yes | Погоджуюся, щоб Галина Шпинта використала мої відповіді лише для зв’язку щодо навчання. |

## English form: "Medical Latin lessons: sign-up"

Description: "A few questions so I can suggest the right format and programme for you.
It takes 2 minutes."

| # | Question | Type | Required | Options |
|---|---|---|---|---|
| 1 | What should I call you? | Short answer | Yes | |
| 2 | Your Instagram or Telegram username (so I can contact you) | Short answer | Yes | |
| 3 | Where do you study? (university, country, faculty, year) | Short answer | Yes | |
| 4 | Why do you need Latin? | Checkboxes | Yes | Pass a module test or exam / Improve my current grades / Understand the subject, not memorise it / Pronunciation and stress / Starting medical studies / For work / Other… |
| 5 | What is hardest for you right now? | Checkboxes | No | Pronunciation and stress / Nouns and non-agreed attributes / Adjectives and agreed attributes / Prescriptions / Clinical terminology / Vocabulary / I don't know where to start |
| 6 | When is your module test or exam? | Short answer | No | |
| 7 | How soon do you want results? | Multiple choice | Yes | Within a week / 2–4 weeks / 1–2 months / Over a semester or year |
| 8 | What are you interested in? | Checkboxes | Yes | Main course “Medical Latin” in 2 months / Express course: 6 days before your final module test / Module test or exam preparation (one-to-one or in a pair) / “Confident Pronunciation” intensive: 3 days / Trial lesson with a level test / One-to-one lessons (single or a package) / University entrance preparation (for schoolchildren) / VIVA LATINA: the “LATINUM: Past & Praesent” course / VIVA LATINA: the “LATINA: Lingua, Historia, Culturae” course / Not sure yet |
| 9 | Which format suits you? | Checkboxes | Yes | Mini-group / One-to-one / Recorded (noun module only) / Not sure yet |
| 10 | When can you study? (days, time, time zone) | Short answer | No | |
| 11 | Consent | Checkbox | Yes | I agree that Halyna Shpynta may use my answers only to contact me about lessons. |
