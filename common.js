var LANG = "ru";
try {
  var savedLang = localStorage.getItem("lang");
  if (savedLang === "kk" || savedLang === "ru") LANG = savedLang;
} catch (e) {}

function L(ru, kk) { return { ru: ru, kk: kk }; }

function tr(x) {
  if (x && typeof x === "object" && !Array.isArray(x) && "ru" in x) {
    return x[LANG] !== undefined ? x[LANG] : x.ru;
  }
  return x;
}

var UI = {
  ru: {
    site_name: "Математика подготовка",
    nav_videos: "Видеоуроки",
    nav_tasks: "Задачи",
    nav_exams: "Экзамены",
    footer: "Математика для 5–6 классов",

    title_home: "Математика подготовка",
    title_videos: "Видеоуроки",
    title_tasks: "Задачи",
    title_exams: "Экзамены",

    hero_alt: "Математика подготовка",
    hero_ph: "Здесь будет ваше изображение.<br>Положите файл <b>hero.jpg</b> в папку <b>images</b>.",
    about_h: "Для чего создан этот сайт",
    about_p: "Этот сайт помогает ученикам 5–6 классов лучше понимать математику и уверенно решать задачи. Здесь собраны понятные видеоуроки, задачи с подробными решениями и экзамены, на которых можно проверить свои знания. Занимайтесь в своём темпе, возвращайтесь к сложным темам и смотрите, как растут ваши результаты.",
    how_h: "Как пользоваться сайтом",
    step1_h: "Смотри видеоуроки",
    step1_p: "Открой вкладку «Видеоуроки», выбери блок и тему, а затем нажми на ссылку с видео.",
    step2_h: "Решай задачи",
    step2_p: "В разделе «Задачи» выбери тему, попробуй решить задачу сам и только потом нажми «Решение».",
    step3_h: "Проверь себя",
    step3_p: "В разделе «Экзамены» выбери экзамен, прочитай условия и нажми «Начать». Следи за временем!",

    videos_h: "Видеоуроки",
    videos_p: "Выбери тему, чтобы увидеть ссылки на видео.",

    tasks_h: "Задачи",
    tasks_p: "Выбери тему и решай задачи. Решение можно посмотреть по кнопке.",
    tasks_meta: function (desc, n) { return desc + " · задач: " + n; },
    back_topics: "← Все темы",
    task_n: "Задача",
    solution: "Решение",
    hide_solution: "Скрыть решение",
    topic_nf: "Тема не найдена",
    topic_nf_p: 'Вернитесь к <a href="tasks.html">списку тем</a>.',

    exams_h: "Экзамены",
    exams_p: "Выбери экзамен. Перед началом ты увидишь время и количество вопросов.",
    back_exams: "← Все экзамены",
    min: "мин",
    time_label: "время на экзамен",
    q_word: function (n) {
      var a = n % 10, b = n % 100;
      if (a === 1 && b !== 11) return "вопрос";
      if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return "вопроса";
      return "вопросов";
    },
    exam_rules: "Как проходит экзамен: на каждый вопрос нужно выбрать один из четырёх вариантов. Между вопросами можно переключаться. Когда время закончится, экзамен завершится сам.",
    exam_timer_note: "<b>Таймер запустится сразу после нажатия на кнопку «Начать экзамен».</b>",
    start_btn: "Я готов(а), начать экзамен",
    back_btn: "Назад",
    question_of: function (i, n) { return "вопрос " + i + " из " + n; },
    prev: "← Назад",
    next: "Дальше →",
    finish: "Завершить экзамен",
    confirm_left: function (n) { return "Без ответа осталось вопросов: " + n + ". Завершить экзамен?"; },
    confirm_plain: "Завершить экзамен?",
    result_h: "Результат: ",
    timeout_note: "Время вышло, экзамен завершён автоматически.",
    score_text: function (s, n, p) { return s + " из " + n + " (" + p + "%)"; },
    perfect: "Отлично! Все ответы правильные 🎉",
    review_h: "Разбор ошибок",
    q_n: "Вопрос",
    your_answer: "Твой ответ: ",
    no_answer: "нет ответа",
    correct_answer: "Правильный ответ: ",
    retry: "Пройти ещё раз",
    all_exams: "Все экзамены",
    exam_nf: "Экзамен не найден",
    exam_nf_back: "Вернуться к списку экзаменов"
  },
  kk: {
    site_name: "Математика дайындық",
    nav_videos: "Видеосабақтар",
    nav_tasks: "Есептер",
    nav_exams: "Емтихандар",
    footer: "5–6 сыныпқа арналған математика",

    title_home: "Математика дайындық",
    title_videos: "Видеосабақтар",
    title_tasks: "Есептер",
    title_exams: "Емтихандар",

    hero_alt: "Математика дайындық",
    hero_ph: "Мұнда сіздің суретіңіз болады.<br><b>hero.jpg</b> файлын <b>images</b> қалтасына салыңыз.",
    about_h: "Бұл сайт не үшін жасалды",
    about_p: "Бұл сайт 5–6 сынып оқушыларына математиканы жақсы түсінуге және есептерді сенімді шығаруға көмектеседі. Мұнда түсінікті видеосабақтар, толық шешімі бар есептер және білімді тексеруге болатын емтихандар жиналған. Өз қарқыныңызбен оқып, қиын тақырыптарға қайта оралып, нәтижелеріңіздің өсіп жатқанын қадағалаңыз.",
    how_h: "Сайтты қалай пайдалану керек",
    step1_h: "Видеосабақтарды қара",
    step1_p: "«Видеосабақтар» бетін аш, блок пен тақырыпты таңда, содан кейін видеоға сілтемені бас.",
    step2_h: "Есептер шығар",
    step2_p: "«Есептер» бөлімінде тақырыпты таңда, есепті өзің шығарып көр, содан кейін ғана «Шешімі» батырмасын бас.",
    step3_h: "Өзіңді тексер",
    step3_p: "«Емтихандар» бөлімінде емтиханды таңда, шарттарын оқы да, «Бастау» батырмасын бас. Уақытты қадағала!",

    videos_h: "Видеосабақтар",
    videos_p: "Видеоға сілтемелерді көру үшін тақырыпты таңда.",

    tasks_h: "Есептер",
    tasks_p: "Тақырыпты таңда да, есептер шығар. Шешімін батырма арқылы көруге болады.",
    tasks_meta: function (desc, n) { return desc + " · есеп: " + n; },
    back_topics: "← Барлық тақырыптар",
    task_n: "Есеп",
    solution: "Шешімі",
    hide_solution: "Шешімін жасыру",
    topic_nf: "Тақырып табылмады",
    topic_nf_p: '<a href="tasks.html">Тақырыптар тізіміне</a> оралыңыз.',

    exams_h: "Емтихандар",
    exams_p: "Емтиханды таңда. Бастамас бұрын уақытын және сұрақ санын көресің.",
    back_exams: "← Барлық емтихандар",
    min: "мин",
    time_label: "емтихан уақыты",
    q_word: function () { return "сұрақ"; },
    exam_rules: "Емтихан қалай өтеді: әр сұраққа төрт жауаптың біреуін таңдау керек. Сұрақтар арасында ауысуға болады. Уақыт біткенде емтихан өздігінен аяқталады.",
    exam_timer_note: "<b>Таймер «Емтиханды бастау» батырмасын басқаннан кейін бірден қосылады.</b>",
    start_btn: "Дайынмын, емтиханды бастаймын",
    back_btn: "Артқа",
    question_of: function (i, n) { return "сұрақ " + i + " / " + n; },
    prev: "← Артқа",
    next: "Әрі қарай →",
    finish: "Емтиханды аяқтау",
    confirm_left: function (n) { return "Жауапсыз қалған сұрақтар: " + n + ". Емтиханды аяқтайсыз ба?"; },
    confirm_plain: "Емтиханды аяқтайсыз ба?",
    result_h: "Нәтиже: ",
    timeout_note: "Уақыт бітті, емтихан автоматты түрде аяқталды.",
    score_text: function (s, n, p) { return "Дұрыс жауап: " + s + " / " + n + " (" + p + "%)"; },
    perfect: "Өте жақсы! Барлық жауаптар дұрыс 🎉",
    review_h: "Қателер талдауы",
    q_n: "Сұрақ",
    your_answer: "Сенің жауабың: ",
    no_answer: "жауап жоқ",
    correct_answer: "Дұрыс жауап: ",
    retry: "Қайта тапсыру",
    all_exams: "Барлық емтихандар",
    exam_nf: "Емтихан табылмады",
    exam_nf_back: "Емтихандар тізіміне оралу"
  }
};

function t(key) {
  var v = UI[LANG][key];
  if (typeof v === "function") return v.apply(null, Array.prototype.slice.call(arguments, 1));
  return v;
}

function renderChrome() {
  var page = document.body.getAttribute("data-page");
  var links = [
    { id: "videos", href: "videos.html", key: "nav_videos" },
    { id: "tasks", href: "tasks.html", key: "nav_tasks" },
    { id: "exams", href: "exams.html", key: "nav_exams" }
  ];
  var nav = links.map(function (l) {
    return '<a href="' + l.href + '"' + (l.id === page ? ' class="active"' : "") + ">" + t(l.key) + "</a>";
  }).join("");

  var langs =
    '<div class="lang" role="group" aria-label="Language">' +
    '<button type="button" data-lang="ru" class="lang-btn' + (LANG === "ru" ? " active" : "") + '">РУС</button>' +
    '<button type="button" data-lang="kk" class="lang-btn' + (LANG === "kk" ? " active" : "") + '">ҚАЗ</button>' +
    "</div>";

  var header = document.getElementById("site-header");
  if (header) {
    header.className = "site-header";
    header.innerHTML =
      '<div class="container">' +
      '<a class="logo" href="index.html">' + t("site_name") + "</a>" +
      '<nav class="nav">' + nav + "</nav>" +
      langs +
      "</div>";
    var btns = header.querySelectorAll(".lang-btn");
    for (var i = 0; i < btns.length; i++) {
      btns[i].addEventListener("click", function () { setLang(this.getAttribute("data-lang")); });
    }
  }

  var footer = document.getElementById("site-footer");
  if (footer) footer.innerHTML = "<footer>" + t("footer") + "</footer>";
}

function applyI18n() {
  document.documentElement.lang = LANG;
  var items = document.querySelectorAll("[data-i18n]");
  for (var i = 0; i < items.length; i++) items[i].innerHTML = t(items[i].getAttribute("data-i18n"));
  var alts = document.querySelectorAll("[data-i18n-alt]");
  for (var j = 0; j < alts.length; j++) alts[j].setAttribute("alt", t(alts[j].getAttribute("data-i18n-alt")));
  var titleKey = document.body.getAttribute("data-title");
  if (titleKey) document.title = t(titleKey);
}

function setLang(l) {
  if (l !== "ru" && l !== "kk") return;
  if (l === LANG) return;
  LANG = l;
  try { localStorage.setItem("lang", l); } catch (e) {}
  applyI18n();
  renderChrome();
  if (typeof window.onLangChange === "function") window.onLangChange();
}

renderChrome();
applyI18n();
