const ACTIONS = {
  consult: {
    id: "consult",
    title: "Проинформировать УК",
    hint: "Профилактика: напомнить об обязательных требованиях",
  },
  warn: {
    id: "warn",
    title: "Объявить предостережение",
    hint: "Мягкая мера, если нарушение ещё можно остановить",
  },
  visit: {
    id: "visit",
    title: "Выехать на адрес",
    hint: "Осмотреть дом и зафиксировать факты",
  },
  order: {
    id: "order",
    title: "Выдать предписание",
    hint: "Обязать устранить нарушение в срок",
  },
  protocol: {
    id: "protocol",
    title: "Составить протокол",
    hint: "Административная ответственность",
  },
};

const CASES = [
  {
    id: "icicle",
    number: "01",
    time: "09:10",
    title: "Сосулька над проспектом",
    address: "Воронеж, пр. Революции, 48",
    channel: "Сообщение горожан",
    complaint:
      "На чётной стороне проспекта над входами в магазин и кафе висит огромная наледь. Люди ходят прямо под ней.",
    scene: "icicle",
    visitText:
      "На карнизе и фасаде — опасная наледь. Угроза для пешеходов есть, но управляющая организация ещё не получала от инспекции прямого требования по этому адресу.",
    real:
      "В открытой публикации ГЖИ по этому сюжету провела профилактику: УК «Лавина» сняла наледь, угрозу для прохожих убрали.",
    outcomes: {
      consult: { grade: "best", houses: 1, tact: 2, title: "Наледь сняли в тот же день", text: "После информирования специалисты УК убрали большую сосульку и мелкую наледь. Для первого сигнала и живой угрозы профилактика сработала быстро." },
      warn: { grade: "good", houses: 1, tact: 1, title: "Предостережение тоже сработало", text: "УК очистила фасад. Мера законная, хотя для такого случая часто хватает оперативного информирования." },
      order: { grade: "harsh", houses: 1, tact: 0, title: "Предписание исполнили, но мера жёстче нужного", text: "Крышу очистили. При этом закон о контроле сначала просит профилактику, если нарушение ещё можно снять без давления." },
      protocol: { grade: "harsh", houses: 1, tact: 0, title: "Сосульки нет, зато сразу штрафной контур", text: "Угроза снята, но начинать с протокола здесь рано: сначала нужно добиться устранения опасности." },
    },
  },
  {
    id: "snow",
    number: "02",
    time: "10:05",
    title: "Двор, в который не проехать",
    address: "Воронеж, ул. Кривошеина, 13/11",
    channel: "Жалоба жителя",
    complaint:
      "Во дворе новостройки не убран снег. Внутридворовый проезд завален, к подъезду трудно пройти.",
    scene: "snow",
    needsVisit: true,
    visitText:
      "Проезд покрыт рыхлым снегом. Управляющая организация не обеспечила зимнее содержание территории. Нужна фиксация и срок на устранение.",
    real:
      "По открытому делу инспектор выехал, выдал предписание УК «Зафира», во двор направили трактор. Устранение нарушения не отменяет возможной административной ответственности.",
    outcomes: {
      consult: { grade: "weak", houses: 0, tact: 0, title: "Напоминание двор не расчистило", text: "Жалоба уже есть, снег лежит. Без выезда и обязательного требования двор так и остаётся закрытым." },
      warn: { grade: "weak", houses: 0, tact: 1, title: "Предостережение ушло, трактор не приехал", text: "Иногда профилактика помогает. Здесь житель уже не может нормально пройти, и фактов для предписания достаточно после осмотра." },
      order: { grade: "best", houses: 1, tact: 2, title: "Во двор вышел трактор", text: "После предписания УК очистила проезд и тротуары. Снег убран, а вопрос об ответственности можно решать отдельно." },
      protocol: { grade: "good", houses: 1, tact: 1, title: "Протокол составлен, двор расчистили", text: "Ответственность важна, но жителю сначала нужен проезд. Предписание быстрее возвращает двор в порядок." },
    },
  },
  {
    id: "trash",
    number: "03",
    time: "11:20",
    title: "Гора мусора у контейнеров",
    address: "Воронеж, ул. Ростовская, 68 и 70",
    channel: "Платформа обратной связи",
    complaint:
      "У контейнерной площадки долго копится строительный и крупногабаритный мусор. Жители соседних домов просят навести порядок.",
    scene: "trash",
    visitText:
      "Площадка захламлена, но угрозы обрушения нет. Управляющая организация ещё может убрать мусор после профилактики, без немедленного предписания.",
    real:
      "По открытому сюжету ГЖИ провела информирование УК «Стабильность». После этого площадку полностью очистили.",
    outcomes: {
      consult: { grade: "best", houses: 1, tact: 2, title: "Площадку очистили после профилактики", text: "УК вывезла крупногабарит и привела контейнерную площадку в порядок. Для такого сигнала информирования хватило." },
      warn: { grade: "good", houses: 1, tact: 1, title: "Предостережение тоже сработало", text: "Мусор убрали. Мера допустимая, хотя сначала часто достаточно спокойного требования соблюдать правила содержания." },
      order: { grade: "harsh", houses: 1, tact: 0, title: "Площадка чистая, мера тяжелее нужного", text: "Порядок навели, но для первого сигнала о мусоре профилактика обычно идёт раньше предписания." },
      protocol: { grade: "harsh", houses: 1, tact: 0, title: "Мусор вывезли, сразу начался штрафной контур", text: "Площадка стала чище, но начинать с протокола здесь рано." },
    },
  },
  {
    id: "lift",
    number: "04",
    time: "12:40",
    title: "Лифт, который молчит восемь месяцев",
    address: "Воронеж, ул. Маршала Одинцова, 25Б/4",
    channel: "ГИС ЖКХ",
    complaint:
      "Грузовой лифт в первом подъезде не работает с весны. Пожилым людям и семьям с колясками подниматься пешком.",
    scene: "lift",
    needsVisit: true,
    visitText:
      "Лифт стоит давно. УК не приняла своевременных мер к ремонту, безопасная эксплуатация невозможна. Это уже не история про одно напоминание.",
    real:
      "По открытым данным директора УК оштрафовали на 98 тысяч рублей. Областной суд оставил постановление ГЖИ в силе.",
    outcomes: {
      consult: { grade: "weak", houses: 0, tact: 0, title: "Консультация здесь опоздала на месяцы", text: "Лифт стоит слишком долго. Мягкое информирование не возвращает людям кабину." },
      warn: { grade: "weak", houses: 0, tact: 0, title: "Предостережение не поднимает кабину", text: "Нарушение длительное и уже причинило неудобства. Нужна проверка и ответственность." },
      order: { grade: "good", houses: 1, tact: 1, title: "Предписание обязывает ремонтировать", text: "Это правильный шаг к запуску лифта. При восьмимесячном простое к нему обычно добавляется ответственность должностного лица." },
      protocol: { grade: "best", houses: 1, tact: 2, title: "Простой лифта получил правовую оценку", text: "Инспекция фиксирует бездействие, назначает ответственность и добивается, чтобы оборудование вернули в работу." },
    },
  },
  {
    id: "tariff",
    number: "05",
    time: "14:05",
    title: "Квитанция выросла сама",
    address: "Воронеж, пр. Патриотов, 38а",
    channel: "Жалоба собственника",
    complaint:
      "В платёжке снова выросла плата за содержание жилья. На собрании новый тариф не утверждали.",
    scene: "bill",
    needsDocs: true,
    visitText:
      "По документам собственники утвердили 20,30 ₽. УК несколько раз индексировала плату без механизма в договоре и без решения собрания.",
    real:
      "После предостережения УК скорректировала плату. В квитанциях появился перерасчёт на 1 278 316 рублей.",
    outcomes: {
      consult: { grade: "best", houses: 1, tact: 2, title: "В квитанциях появился перерасчёт", text: "Профилактика сработала: УК вернулась к тарифу собрания и вернула людям деньги." },
      warn: { grade: "best", houses: 1, tact: 2, title: "Предостережение вернуло тариф", text: "УК не стала ждать более жёстких санкций и пересчитала плату." },
      order: { grade: "good", houses: 1, tact: 1, title: "Предписание тоже вернуло бы деньги", text: "Мера рабочая, хотя по таким делам инспекция часто сначала даёт УК шанс исправить начисления самой." },
      protocol: { grade: "harsh", houses: 1, tact: 0, title: "Штраф возможен, но людям сначала нужен перерасчёт", text: "Ответственность не отменяется, если нарушение подтвердится. Первый результат для дома — правильная квитанция." },
    },
  },
  {
    id: "index",
    number: "06",
    time: "15:15",
    title: "Плюс десять процентов в июле",
    address: "Воронеж, Московский пр., 132",
    channel: "Обращение жителя",
    complaint:
      "УК подняла плату за содержание жилья сильнее, чем позволяет индекс. Жители хотят понять, законно ли выросли квитанции.",
    scene: "recalc",
    needsDocs: true,
    visitText:
      "В июле плату увеличили на 10,45%. Допустимый уровень по индексу был 9,52%. Нарушение видно по расчёту, дом при этом не аварийный.",
    real:
      "После проверки и информирования УК сделала перерасчёт. Жильцам вернули 250 824 рубля, в квитанциях это отразили позже.",
    outcomes: {
      consult: { grade: "best", houses: 1, tact: 2, title: "Перерасчёт появился в квитанциях", text: "УК исправила начисления сама. Люди получили деньги назад, а инспекции не пришлось сразу идти в штрафной контур." },
      warn: { grade: "good", houses: 1, tact: 1, title: "Предостережение вернуло разницу", text: "Перерасчёт сделали. Для такого документарного нарушения часто хватает и обычного информирования." },
      order: { grade: "good", houses: 1, tact: 1, title: "Предписание обязало пересчитать плату", text: "Деньги вернули. Мера рабочая, хотя УК ещё могла исправить ошибку после профилактики." },
      protocol: { grade: "harsh", houses: 1, tact: 0, title: "Штраф есть, людям сначала нужен возврат", text: "Ответственность возможна, но первый понятный результат для дома — правильная квитанция." },
    },
  },
  {
    id: "glass",
    number: "07",
    time: "16:20",
    title: "Выбитые окна на лестнице",
    address: "Воронеж, ул. Театральная, 19",
    channel: "Жалоба жителя",
    complaint:
      "В доме разбиты окна, на чердаке нет остекления, на фасаде трещина. После ремонта и содержания остаются вопросы.",
    scene: "glass",
    needsVisit: true,
    visitText:
      "Над 2-м и 3-м подъездами нет остекления слуховых окон, на лестнице 7-го подъезда разбито стекло. На цоколе облупилась гидроизоляция, за трещиной фасада никто не наблюдает.",
    real:
      "По открытому делу провели внеплановую проверку, составили протокол и выдали предписание. УК восстановила остекление, повторная проверка подтвердила исполнение.",
    outcomes: {
      consult: { grade: "weak", houses: 0, tact: 0, title: "Разговор окна не вставил", text: "Повреждения уже есть. Нужны осмотр и обязательное требование восстановить содержание дома." },
      warn: { grade: "weak", houses: 0, tact: 1, title: "Предостережения мало для разбитого контура", text: "Дом открыт холоду и осадкам. Здесь нужна фиксация и срок на ремонт." },
      order: { grade: "best", houses: 1, tact: 2, title: "Остекление восстановили", text: "Предписание исполнено: окна на лестнице и чердаке закрыли. Повторный осмотр может подтвердить результат." },
      protocol: { grade: "good", houses: 1, tact: 1, title: "Протокол есть, ремонт тоже сделали", text: "Ответственность важна, но жильцам сначала нужны целые окна. Предписание здесь главный инструмент." },
    },
  },
  {
    id: "roof",
    number: "08",
    time: "17:25",
    title: "Кирпичи на крыше соседнего дома",
    address: "Воронеж, ул. Фридриха Энгельса, 18",
    channel: "Сообщение о повреждении",
    complaint:
      "С административного здания осыпалась кладка и пробила кровлю многоэтажки. Крыша больше не держит воду и тепло.",
    scene: "roof",
    needsVisit: true,
    visitText:
      "Обломки повредили металлическую кровлю. Дому нужно восстановление герметичности, особенно до холодов. Соседнему зданию тоже нужны меры, чтобы кладка больше не падала.",
    real:
      "Инспектор проверил дом, УК «Борей» получила предписание и к середине октября восстановила кровлю. С собственниками административного здания провели отдельное совещание.",
    outcomes: {
      consult: { grade: "weak", houses: 0, tact: 0, title: "Разговор крышу не закрыл", text: "Повреждение уже есть. Нужны осмотр и обязательное требование восстановить кровлю." },
      warn: { grade: "weak", houses: 0, tact: 1, title: "Предостережения мало для пробитой крыши", text: "Дом открыт осадкам. Здесь нужна фиксация ущерба и срок на ремонт." },
      order: { grade: "best", houses: 1, tact: 2, title: "Кровлю восстановили", text: "Предписание исполнено, крыша снова целая. Теплопотери меньше, дом готов к холодам." },
      protocol: { grade: "good", houses: 1, tact: 1, title: "Ответственность есть, ремонт тоже нужен сразу", text: "Протокол оценивает нарушение. Жильцам в первую очередь нужна закрытая кровля, поэтому предписание здесь главный инструмент." },
    },
  },
];

const INTERLUDES = {
  2: {
    kicker: "Горячая линия",
    title: "Пока едешь на следующий адрес",
    text: "На линии снова снег и наледь. Оператор записывает обращения, где есть угроза людям: сугробы во дворе, сосульки, аварийные балконы. Такие сигналы нельзя оставлять до конца недели.",
  },
  4: {
    kicker: "Архив",
    title: "В инспекцию принесли протоколы собраний",
    text: "За неделю в архив приходят десятки протоколов: выбор УК, капремонт, совет дома. Если собственники сомневаются в собрании, они могут попросить ознакомиться с протоколом.",
  },
  6: {
    kicker: "Лицензии",
    title: "Дома меняют управляющую компанию",
    text: "В реестр лицензий снова поступили заявления: жители выбрали другую УК. Пока новая организация не зашла в дом, старая обязана продолжать управление.",
  },
};

const state = {
  screen: "title",
  index: 0,
  visited: false,
  docs: false,
  chosen: null,
  houses: 0,
  tact: 0,
  history: [],
};

const stage = document.getElementById("stage");
const meters = document.getElementById("meters");

function currentCase() {
  return CASES[state.index];
}

function sceneSvg(kind, fixed) {
  const snow = fixed ? "#dfe8ef" : "#f4f7fa";
  if (kind === "icicle") {
    return `<svg viewBox="0 0 420 260" role="img" aria-label="Фасад дома с наледью">
      <rect width="420" height="260" fill="#243442"/>
      <rect x="0" y="190" width="420" height="70" fill="#1a242d"/>
      <rect x="70" y="40" width="280" height="160" fill="#8d6a4f"/>
      <rect x="90" y="62" width="46" height="58" fill="#f0d48a"/>
      <rect x="156" y="62" width="46" height="58" fill="#d7e7f2"/>
      <rect x="222" y="62" width="46" height="58" fill="#f0d48a"/>
      <rect x="288" y="62" width="40" height="58" fill="#d7e7f2"/>
      <rect x="168" y="140" width="84" height="60" fill="#5c4030"/>
      ${fixed ? "" : `<path d="M112 42 L128 148 L146 42 Z" fill="#e8f7ff" stroke="#9ec9de" stroke-width="2"/><path d="M246 42 L256 108 L268 42 Z" fill="#e8f7ff" stroke="#9ec9de" stroke-width="2"/>`}
      <rect x="70" y="36" width="280" height="10" fill="${snow}"/>
    </svg>`;
  }
  if (kind === "snow") {
    return `<svg viewBox="0 0 420 260" role="img" aria-label="Заснеженный двор">
      <rect width="420" height="260" fill="#2a3c4c"/>
      <rect x="0" y="150" width="420" height="110" fill="${fixed ? "#6d7c86" : "#dfe8ef"}"/>
      <rect x="40" y="48" width="120" height="120" fill="#7b5a45"/>
      <rect x="250" y="36" width="130" height="132" fill="#6d513f"/>
      <rect x="58" y="68" width="28" height="34" fill="#f0d48a"/>
      <rect x="104" y="68" width="28" height="34" fill="#d7e7f2"/>
      <rect x="272" y="58" width="30" height="36" fill="#f0d48a"/>
      <rect x="318" y="58" width="30" height="36" fill="#d7e7f2"/>
      ${fixed ? `<rect x="150" y="188" width="120" height="18" rx="8" fill="#4d5b64"/>` : `<ellipse cx="210" cy="196" rx="90" ry="22" fill="#f7fbff"/>`}
    </svg>`;
  }
  if (kind === "lift") {
    return `<svg viewBox="0 0 420 260" role="img" aria-label="Неработающий лифт">
      <rect width="420" height="260" fill="#1d2730"/>
      <rect x="130" y="24" width="160" height="212" fill="#3b4650"/>
      <rect x="146" y="40" width="60" height="180" fill="${fixed ? "#8aa0ad" : "#2a333b"}"/>
      <rect x="214" y="40" width="60" height="180" fill="${fixed ? "#8aa0ad" : "#2a333b"}"/>
      <circle cx="210" cy="28" r="6" fill="${fixed ? "#7dcea0" : "#c4544a"}"/>
      <text x="210" y="248" text-anchor="middle" fill="#d7e0e6" font-size="14">${fixed ? "кабина в работе" : "лифт не работает"}</text>
    </svg>`;
  }
  if (kind === "bill" || kind === "recalc") {
    const line = kind === "recalc"
      ? (fixed ? "перерасчёт сделан" : "плата +10,45%")
      : (fixed ? "содержание  20,30" : "содержание  выросло");
    return `<svg viewBox="0 0 420 260" role="img" aria-label="Квитанция за жильё">
      <rect width="420" height="260" fill="#2b261f"/>
      <rect x="110" y="18" width="200" height="224" rx="8" fill="#f7f1e4"/>
      <rect x="128" y="40" width="120" height="10" fill="#cbb892"/>
      <rect x="128" y="64" width="164" height="8" fill="#e0d3b6"/>
      <rect x="128" y="84" width="164" height="8" fill="#e0d3b6"/>
      <rect x="128" y="118" width="164" height="28" fill="${fixed ? "#dcead8" : "#f0d0c8"}"/>
      <text x="136" y="137" fill="#1b2430" font-size="12">${line}</text>
      <rect x="128" y="164" width="164" height="8" fill="#e0d3b6"/>
      <rect x="128" y="184" width="90" height="8" fill="#e0d3b6"/>
    </svg>`;
  }
  if (kind === "trash") {
    return `<svg viewBox="0 0 420 260" role="img" aria-label="Контейнерная площадка">
      <rect width="420" height="260" fill="#2a3c4c"/>
      <rect x="0" y="180" width="420" height="80" fill="#3d4a42"/>
      <rect x="70" y="120" width="70" height="70" fill="#4d6b58"/>
      <rect x="160" y="120" width="70" height="70" fill="#4d6b58"/>
      ${fixed ? "" : `<ellipse cx="290" cy="168" rx="70" ry="28" fill="#6b5344"/><rect x="250" y="128" width="36" height="28" fill="#8a6a4a"/><rect x="292" y="118" width="48" height="22" fill="#7a5a40"/>`}
    </svg>`;
  }
  if (kind === "glass") {
    return `<svg viewBox="0 0 420 260" role="img" aria-label="Подъезд с разбитыми окнами">
      <rect width="420" height="260" fill="#243442"/>
      <rect x="120" y="28" width="180" height="210" fill="#6d513f"/>
      <rect x="148" y="52" width="50" height="64" fill="${fixed ? "#d7e7f2" : "#1b2833"}"/>
      <rect x="222" y="52" width="50" height="64" fill="${fixed ? "#f0d48a" : "#1b2833"}"/>
      ${fixed ? "" : `<path d="M156 60 L190 108" stroke="#d7e7f2" stroke-width="3"/><path d="M230 58 L262 104" stroke="#d7e7f2" stroke-width="3"/>`}
      <rect x="186" y="150" width="48" height="88" fill="#3b2a22"/>
    </svg>`;
  }
  return `<svg viewBox="0 0 420 260" role="img" aria-label="Повреждённая кровля">
    <rect width="420" height="260" fill="#243442"/>
    <rect x="50" y="120" width="320" height="100" fill="#7a5844"/>
    <path d="M40 128 L210 48 L380 128 Z" fill="${fixed ? "#8b97a1" : "#6d7882"}"/>
    ${fixed ? "" : `<path d="M188 78 L230 118 L176 112 Z" fill="#3a2a22"/><rect x="246" y="96" width="18" height="12" fill="#8a4b3a"/>`}
    <rect x="90" y="148" width="40" height="48" fill="#f0d48a"/>
    <rect x="190" y="148" width="40" height="48" fill="#d7e7f2"/>
    <rect x="290" y="148" width="40" height="48" fill="#f0d48a"/>
  </svg>`;
}

function renderMeters() {
  meters.hidden = state.screen === "title";
  document.getElementById("score-houses").textContent = String(state.houses);
  document.getElementById("score-tact").textContent = String(state.tact);
  const clock = document.getElementById("score-time");
  if (clock) {
    const item = CASES[Math.min(state.index, CASES.length - 1)];
    clock.textContent = state.screen === "finale" ? "18:00" : item.time;
  }
}

function progressHtml() {
  return `<div class="progress">${CASES.map((item, i) => {
    const cls = i < state.index ? "done" : i === state.index ? "on" : "";
    return `<span class="dot ${cls}"></span>`;
  }).join("")}</div>`;
}

function rankText() {
  const best = state.history.filter((x) => x.grade === "best").length;
  if (state.houses === CASES.length && best >= 6) return "Смена закрыта чисто: дома в порядке, меры соразмерные.";
  if (state.houses >= 6) return "Большая часть домов пришла в порядок. Несколько решений можно было выбрать точнее.";
  return "Смена была тяжёлой: часть домов так и не дождалась нужной меры.";
}

function renderTitle() {
  stage.innerHTML = `
    <section class="hero">
      <div class="kicker">Интерактивная смена</div>
      <h1>Сегодня ты жилищный инспектор</h1>
      <p class="lead">На столе восемь обращений из воронежских домов: наледь, снег, мусор, лифт, квитанции, окна и крыша. Нужно выбрать меру так, чтобы дом стал безопаснее, а решение осталось соразмерным.</p>
      <div class="hero-grid">
        <div>
          <div class="actions">
            <button class="btn btn-primary" data-go="brief">Начать смену</button>
          </div>
        </div>
        <aside class="note">
          <p><strong>Правило смены.</strong> Сначала профилактика, если нарушение ещё можно остановить. Если есть угроза людям или бездействие длится месяцами — действуй жёстче.</p>
          <p>Если первая мера не помогла, можно выбрать другую. Сюжеты собраны по открытым публикациям ГЖИ Воронежской области.</p>
        </aside>
      </div>
    </section>
  `;
}

function renderBrief() {
  stage.innerHTML = `
    <section class="panel">
      <div class="kicker">Перед выездом · 09:00</div>
      <h2>Что лежит в портфеле инспектора</h2>
      <p class="lead">Закон о государственном контроле ставит профилактику вперёд. Предписание и протокол нужны, когда дом уже страдает или УК не слышит предупреждений.</p>
      <div class="tools">
        ${Object.values(ACTIONS).map((action) => `
          <div class="tool"><strong>${action.title}</strong><span>${action.hint}</span></div>
        `).join("")}
      </div>
      <div class="queue">
        ${CASES.map((item) => `<span>${item.time} · ${item.title}</span>`).join("")}
      </div>
      <div class="actions">
        <button class="btn btn-primary" data-go="case">Взять первое дело</button>
      </div>
    </section>
  `;
}

function factsReady(item) {
  if (item.needsDocs) return state.docs;
  if (item.needsVisit) return state.visited;
  return true;
}

function availableActions(item) {
  const list = ["consult", "warn"];
  if (factsReady(item)) list.push("order", "protocol");
  return list;
}

function lookLabel(item, looked) {
  if (looked) return "Факты уже собраны";
  if (item.needsDocs) return "Открыть договор и протокол собрания";
  return "Выехать на адрес";
}

function renderCase() {
  const item = currentCase();
  const looked = item.needsDocs ? state.docs : state.visited;
  stage.innerHTML = `
    ${progressHtml()}
    <section class="case">
      <div class="case-main">
        <div class="kicker">Дело ${item.number} из ${CASES.length} · ${item.time}</div>
        <h2>${item.title}</h2>
        <div class="meta">
          <span class="chip">${item.address}</span>
          <span class="chip">${item.channel}</span>
        </div>
        <p class="complaint">${item.complaint}</p>
        <div class="actions">
          <button class="btn btn-ghost" data-look ${looked ? "disabled" : ""}>${lookLabel(item, looked)}</button>
        </div>
        <div class="findings" ${looked ? "" : "hidden"}>${item.visitText}</div>
        <div class="choice-list">
          ${availableActions(item).map((id) => `
            <button class="choice" data-choose="${id}">
              ${ACTIONS[id].title}
              <small>${ACTIONS[id].hint}</small>
            </button>
          `).join("")}
        </div>
      </div>
      <aside class="case-side">
        <div class="scene">${sceneSvg(item.scene, false)}</div>
        <div class="note">
          <p>${item.needsVisit || item.needsDocs
            ? "Сначала собери факты, потом выбирай меру. Предписание и протокол открываются после осмотра или проверки документов."
            : "Сигнал уже понятен. Можно ответить профилактикой или выбрать более жёсткую меру."}</p>
        </div>
      </aside>
    </section>
  `;
}

function nextStepAfterOutcome() {
  if (INTERLUDES[state.index]) return "interlude";
  if (state.index === CASES.length - 1) return "finale";
  return "next";
}

function renderOutcome() {
  const item = currentCase();
  const result = item.outcomes[state.chosen];
  const gradeClass = result.grade === "best" || result.grade === "good" ? "" : result.grade;
  const next = nextStepAfterOutcome();
  const nextLabel = next === "finale" ? "Закрыть смену" : next === "interlude" ? "Дальше по смене" : "Следующее дело";
  stage.innerHTML = `
    ${progressHtml()}
    <section class="case">
      <div class="case-main">
        <div class="kicker">Результат по делу ${item.number}</div>
        <h2>${result.title}</h2>
        <div class="outcome ${gradeClass}">
          <p>${result.text}</p>
          <div class="stamp">${result.houses ? "дом стал лучше" : "нужна другая мера"}</div>
        </div>
        <p class="lead" style="margin-top:16px">${item.real}</p>
        <div class="actions">
          ${result.houses ? "" : `<button class="btn btn-ghost" data-go="retry">Выбрать другую меру</button>`}
          <button class="btn btn-primary" data-go="${next}">${nextLabel}</button>
        </div>
      </div>
      <aside class="case-side">
        <div class="scene">${sceneSvg(item.scene, Boolean(result.houses))}</div>
      </aside>
    </section>
  `;
}

function renderInterlude() {
  const note = INTERLUDES[state.index];
  const last = state.index === CASES.length - 1;
  stage.innerHTML = `
    ${progressHtml()}
    <section class="panel">
      <div class="kicker">${note.kicker}</div>
      <h2>${note.title}</h2>
      <p class="lead">${note.text}</p>
      <div class="actions">
        <button class="btn btn-primary" data-go="${last ? "finale" : "next"}">${last ? "Закрыть смену" : "Следующее дело"}</button>
      </div>
    </section>
  `;
}

function renderFinale() {
  const maxHouses = CASES.length;
  const maxTact = CASES.length * 2;
  stage.innerHTML = `
    <section class="finale">
      <div class="kicker">Смена закрыта · 18:00</div>
      <h2>Город стал чуть спокойнее</h2>
      <p class="lead">${rankText()}</p>
      <div class="stats">
        <div class="stat"><strong>${state.houses}/${maxHouses}</strong>дома приведены в порядок</div>
        <div class="stat"><strong>${state.tact}/${maxTact}</strong>мера совпала с делом</div>
        <div class="stat"><strong>${state.history.filter((x) => x.grade === "best").length}</strong>точных решений</div>
      </div>
      <div class="history">
        ${state.history.map((row) => `<div><strong>${row.title}.</strong> ${row.choice}</div>`).join("")}
      </div>
      <div class="actions">
        <button class="btn btn-primary" data-go="restart">Пройти смену ещё раз</button>
      </div>
    </section>
  `;
}

function render() {
  renderMeters();
  if (state.screen === "title") renderTitle();
  if (state.screen === "brief") renderBrief();
  if (state.screen === "case") renderCase();
  if (state.screen === "outcome") renderOutcome();
  if (state.screen === "interlude") renderInterlude();
  if (state.screen === "finale") renderFinale();
}

function look() {
  const item = currentCase();
  if (item.needsDocs) state.docs = true;
  else state.visited = true;
  render();
}

function choose(id) {
  const item = currentCase();
  if ((id === "order" || id === "protocol") && !factsReady(item)) return;
  const result = item.outcomes[id];
  state.chosen = id;
  state.houses += result.houses;
  state.tact += result.tact;
  state.history.push({
    title: item.title,
    choice: `${ACTIONS[id].title}: ${result.title}`,
    grade: result.grade,
  });
  state.screen = "outcome";
  render();
}

function retry() {
  const item = currentCase();
  const prev = item.outcomes[state.chosen];
  state.houses -= prev.houses;
  state.tact -= prev.tact;
  state.history.pop();
  state.chosen = null;
  state.screen = "case";
  render();
}

function nextCase() {
  state.index += 1;
  state.visited = false;
  state.docs = false;
  state.chosen = null;
  state.screen = "case";
  render();
}

function restart() {
  state.screen = "title";
  state.index = 0;
  state.visited = false;
  state.docs = false;
  state.chosen = null;
  state.houses = 0;
  state.tact = 0;
  state.history = [];
  render();
}

stage.addEventListener("click", (event) => {
  const go = event.target.closest("[data-go]");
  const lookBtn = event.target.closest("[data-look]");
  const choice = event.target.closest("[data-choose]");
  if (go) {
    const dest = go.getAttribute("data-go");
    if (dest === "brief") state.screen = "brief";
    if (dest === "case") state.screen = "case";
    if (dest === "retry") return retry();
    if (dest === "next") return nextCase();
    if (dest === "interlude") state.screen = "interlude";
    if (dest === "finale") state.screen = "finale";
    if (dest === "restart") return restart();
    render();
  }
  if (lookBtn) look();
  if (choice) choose(choice.getAttribute("data-choose"));
});

render();
