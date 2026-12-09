/**
 * Creates the two sign-up forms for medicallatin.com (Ukrainian and English) in the
 * Google account that runs it, with one Google Sheet that collects both forms' answers.
 *
 * How to run it (signed in as Halyna, so the forms and answers are hers):
 *   1. Open https://script.google.com and click "New project".
 *   2. Replace everything in the editor with this file, then click Save.
 *   3. Pick "createForms" in the function list and click Run. Allow the permissions
 *      it asks for (Google Forms and Google Sheets in this account only).
 *   4. The execution log prints the two form links (https://forms.gle/…), which go on
 *      the site, plus the edit links and the answers sheet.
 * Run it once: every run creates new forms.
 *
 * To change the options of the live forms later (say, a new course), edit FORMS, paste
 * the file into the same project, fill in LIVE_FORM_IDS and run "updateChoices". It
 * rewrites every checkbox and multiple-choice question's options to match FORMS; answers
 * already received stay as they are.
 *
 * What it can't set (do it by hand in each form, see docs/google-form.md):
 *   - email notifications for new responses (Responses → ⋮);
 *   - the theme colour, if wanted.
 */

const USERNAME_PATTERN = '^\\s*@?[A-Za-z0-9._]{1,32}(\\s*[,/ ]\\s*@?[A-Za-z0-9._]{1,32})?\\s*$';

// For updateChoices: each live form's ID, the part between /forms/d/ and /edit in its edit link.
const LIVE_FORM_IDS = { UA: '', EN: '' };

const FORMS = [
  {
    key: 'UA',
    sheet: 'Анкети UA',
    title: 'Запис на навчання: медична латина',
    description: 'Кілька питань, щоб я підібрала формат і програму саме для вас. Займе 2 хвилини.',
    confirmation: 'Дякую! Я напишу вам в Instagram або Telegram.\n\nПовернутися на сайт: https://medicallatin.com/',
    closed: 'Анкета тимчасово закрита. Напишіть мені в Direct, будь ласка: https://ig.me/m/lingualatina_halyna',
    questions: [
      { type: 'text', title: 'Як до вас звертатися?', required: true, max: 60, error: 'Не більше 60 символів' },
      { type: 'text', title: 'Ваш нік в Instagram або Telegram (для зв’язку)', required: true, pattern: USERNAME_PATTERN,
        error: 'Нік латиницею, наприклад @your_nick (можна два через кому)' },
      { type: 'text', title: 'Де ви навчаєтеся? (заклад, факультет або спеціальність, курс)', required: true, max: 150,
        error: 'Не більше 150 символів' },
      { type: 'checkbox', title: 'Для чого вам латина?', required: true, other: true, choices: [
        'Підготуватися до ПК або іспиту', 'Підтягнути поточні оцінки', 'Зрозуміти предмет, а не зазубрити',
        'Вимова й наголос', 'Вступ або навчання в медичному ліцеї', 'Для роботи'] },
      { type: 'checkbox', title: 'Що зараз найскладніше?', required: false, choices: [
        'Вимова і наголос', 'Іменник, неузгоджене означення', 'Прикметник, узгоджене означення', 'Рецептура',
        'Клінічна термінологія', 'Лексика', 'Не знаю, з чого почати'] },
      { type: 'text', title: 'Коли у вас ПК або іспит?', required: false, max: 60, error: 'Не більше 60 символів' },
      { type: 'choice', title: 'За який час хочете досягти результату?', required: true, choices: [
        'До тижня', '2–4 тижні', '1–2 місяці', 'Протягом семестру або року'] },
      { type: 'checkbox', title: 'Що вас цікавить?', required: true, choices: [
        'Основний курс «Медична латина» за 2 місяці', 'Експрес-курс: 6 днів перед ПК',
        'Підготовка до ПК чи іспиту (індивідуально або в парі)', 'Інтенсив «Впевнена вимова»: 3 дні',
        'Пробне заняття з діагностикою рівня знань', 'Індивідуальні заняття (разові або абонемент)',
        'Підготовка до вступу (для школярів)', 'VIVA LATINA: курс «LATINUM: Past & Praesent»',
        'VIVA LATINA: курс «LATINA: Lingua, Historia, Culturae»', 'Ще не знаю'] },
      { type: 'checkbox', title: 'Який формат вам зручніший?', required: true, choices: [
        'Міні-група', 'Індивідуально', 'У записі (лише модуль «Іменник»)', 'Ще не знаю'] },
      { type: 'text', title: 'Коли вам зручно займатися? (дні, час, часовий пояс)', required: false, max: 150,
        error: 'Не більше 150 символів' },
      { type: 'checkbox', title: 'Згода', required: true, choices: [
        'Погоджуюся, щоб Галина Шпинта використала мої відповіді лише для зв’язку щодо навчання.'] },
    ],
  },
  {
    key: 'EN',
    sheet: 'Forms EN',
    title: 'Medical Latin lessons: sign-up',
    description: 'A few questions so I can suggest the right format and programme for you. It takes 2 minutes.',
    confirmation: 'Thank you! I’ll message you on Instagram or Telegram.\n\nBack to the site: https://medicallatin.com/en/',
    closed: 'The form is closed for now. Please message me in Direct: https://ig.me/m/lingualatina_halyna',
    questions: [
      { type: 'text', title: 'What should I call you?', required: true, max: 60, error: '60 characters at most' },
      { type: 'text', title: 'Your Instagram or Telegram username (so I can contact you)', required: true,
        pattern: USERNAME_PATTERN, error: 'Username in Latin letters, e.g. @your_nick (two are fine, separated by a comma)' },
      { type: 'text', title: 'Where do you study? (university, country, faculty, year)', required: true, max: 150,
        error: '150 characters at most' },
      { type: 'checkbox', title: 'Why do you need Latin?', required: true, other: true, choices: [
        'Pass a module test or exam', 'Improve my current grades', 'Understand the subject, not memorise it',
        'Pronunciation and stress', 'Starting medical studies', 'For work'] },
      { type: 'checkbox', title: 'What is hardest for you right now?', required: false, choices: [
        'Pronunciation and stress', 'Nouns and non-agreed attributes', 'Adjectives and agreed attributes', 'Prescriptions',
        'Clinical terminology', 'Vocabulary', 'I don’t know where to start'] },
      { type: 'text', title: 'When is your module test or exam?', required: false, max: 60, error: '60 characters at most' },
      { type: 'choice', title: 'How soon do you want results?', required: true, choices: [
        'Within a week', '2–4 weeks', '1–2 months', 'Over a semester or year'] },
      { type: 'checkbox', title: 'What are you interested in?', required: true, choices: [
        'Main course “Medical Latin” in 2 months', 'Express course: 6 days before your final module test',
        'Module test or exam preparation (one-to-one or in a pair)', '“Confident Pronunciation” intensive: 3 days',
        'Trial lesson with a level test', 'One-to-one lessons (single or a package)',
        'University entrance preparation (for schoolchildren)', 'VIVA LATINA: the “LATINUM: Past & Praesent” course',
        'VIVA LATINA: the “LATINA: Lingua, Historia, Culturae” course', 'Not sure yet'] },
      { type: 'checkbox', title: 'Which format suits you?', required: true, choices: [
        'Mini-group', 'One-to-one', 'Recorded (noun module only)', 'Not sure yet'] },
      { type: 'text', title: 'When can you study? (days, time, time zone)', required: false, max: 150,
        error: '150 characters at most' },
      { type: 'checkbox', title: 'Consent', required: true, choices: [
        'I agree that Halyna Shpynta may use my answers only to contact me about lessons.'] },
    ],
  },
];

function createForms() {
  const answers = SpreadsheetApp.create('LinguaLatina: анкети з сайту');
  const blank = answers.getSheets()[0];
  const named = [];
  const lines = [];

  FORMS.forEach((spec) => {
    const form = FormApp.create(spec.title)
      .setDescription(spec.description)
      .setConfirmationMessage(spec.confirmation)
      .setCustomClosedFormMessage(spec.closed)
      .setCollectEmail(false)
      .setLimitOneResponsePerUser(false)
      .setAllowResponseEdits(false)
      .setShowLinkToRespondAgain(false)
      .setPublishingSummary(false);

    spec.questions.forEach((q) => addQuestion(form, q));

    form.setDestination(FormApp.DestinationType.SPREADSHEET, answers.getId());
    // Since July 2026 forms made by a script start unpublished and take no answers.
    if (form.supportsAdvancedResponderPermissions()) form.setPublished(true);

    // Linking adds a tab for this form's answers: give it a clear name.
    SpreadsheetApp.flush();
    const tab = answers.getSheets().find((s) => s.getFormUrl() && !named.includes(s.getSheetId()));
    if (tab) {
      tab.setName(spec.sheet);
      named.push(tab.getSheetId());
    }

    const link = form.shortenFormUrl(form.getPublishedUrl());
    lines.push(`${spec.key} form, for the site: ${link}`, `${spec.key} form, to edit: ${form.getEditUrl()}`);
  });

  if (answers.getSheets().length > 1) answers.deleteSheet(blank);

  lines.push(`Answers sheet: ${answers.getUrl()}`);
  Logger.log(['', ...lines, '', 'Next: open each form and check it, turn on email notifications',
    '(Responses → ⋮ → Get email notifications for new responses), and open each',
    'forms.gle link in a private window to make sure anyone can answer.'].join('\n'));
}

function updateChoices() {
  FORMS.forEach((spec) => {
    const id = LIVE_FORM_IDS[spec.key];
    if (!id) throw new Error(`Fill in LIVE_FORM_IDS.${spec.key} first.`);
    const form = FormApp.openById(id);
    const items = form.getItems();
    spec.questions.filter((q) => q.choices).forEach((q) => {
      const found = items.find((i) => i.getTitle() === q.title);
      if (!found) throw new Error(`${spec.key} form: no question “${q.title}”.`);
      const item = q.type === 'checkbox' ? found.asCheckboxItem() : found.asMultipleChoiceItem();
      item.setChoiceValues(q.choices);
      if (q.other) item.showOtherOption(true);
    });
    Logger.log(`${spec.key} form: options updated.`);
  });
}

function addQuestion(form, q) {
  let item;
  if (q.type === 'text') {
    item = form.addTextItem();
    const rule = FormApp.createTextValidation().setHelpText(q.error);
    if (q.pattern) rule.requireTextMatchesPattern(q.pattern);
    else rule.requireTextLengthLessThanOrEqualTo(q.max);
    item.setValidation(rule.build());
  } else if (q.type === 'checkbox') {
    item = form.addCheckboxItem().setChoiceValues(q.choices);
    if (q.other) item.showOtherOption(true);
  } else if (q.type === 'choice') {
    item = form.addMultipleChoiceItem().setChoiceValues(q.choices);
  }
  item.setTitle(q.title).setRequired(q.required);
}
