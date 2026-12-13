(() => {
  const groups = [{"label": "Строительство", "steps": [{"label": "Приёмка объекта", "copy": "Руководитель проекта принимает пакет документов. Прораб и снабжение получают согласованные условия.", "title": "Карточка объекта и приемка договорного пакета", "slug": "01-01"}, {"label": "Работы и поставки", "copy": "Прораб отмечает риск по сроку. Снабженец предлагает вариант поставки, руководитель принимает решение.", "title": "График этапов со связанными поставками", "slug": "01-02"}, {"label": "Передача актов", "copy": "Прораб исправляет ведомость. Руководитель проекта видит изменения и повторно передаёт акт заказчику.", "title": "Реестр актов и просмотр выбранной ведомости", "slug": "01-03"}]}, {"label": "Производство на заказ", "steps": [{"label": "Приём заказа", "copy": "Менеджер передаёт конструктору требования клиента, стоимость и открытый вопрос по креплению.", "title": "Карточка индивидуального заказа", "slug": "02-01"}, {"label": "Передача в цех", "copy": "Конструктор согласует узел и передаёт актуальную версию сборки. Мастер подтверждает приёмку, склад видит резерв материалов.", "title": "Рабочее место конструктора", "slug": "02-02"}, {"label": "Работа в цехе", "copy": "Мастер видит готовность партий по участкам и замечает перегрузку сварки. Служба контроля качества и склад фиксируют приёмку изделий.", "title": "Матрица операций по партиям заказа", "slug": "02-03"}]}, {"label": "Серийное производство", "steps": [{"label": "План партий", "copy": "Планировщик передаёт мастеру партии. Склад и продажи видят, какую потребность покрывает план.", "title": "План партий и очередь по участкам", "slug": "03-01"}, {"label": "Работа участков", "copy": "Мастера отмечают выполненные операции. Контролёр возвращает отклонения, планировщик видит потребность в замене.", "title": "Диспетчерская матрица партий", "slug": "03-02"}, {"label": "Контроль качества", "copy": "Контролёр передаёт складу данные о годных изделиях, а продажам становится виден доступный остаток.", "title": "Реестр проверок и акт контроля партии", "slug": "03-03"}]}, {"label": "Оптовая торговля", "steps": [{"label": "Заказ и остатки", "copy": "Менеджер проверяет, сколько товара есть на складе, и передаёт закупщику дефицит со сроком и ссылкой на заказ.", "title": "Заказ и обеспеченность складом", "slug": "04-01"}, {"label": "Согласование закупки", "copy": "Закупщик уточняет срок и отделяет потребность клиента от пополнения запаса. Директор согласует сумму.", "title": "Закупочная ведомость и согласование", "slug": "04-02"}, {"label": "Сборка и выдача", "copy": "Склад видит, что заказ собран. Финансы подтверждают оплату, после чего товар можно выдать.", "title": "Пик-лист и контроль выдачи", "slug": "04-03"}]}, {"label": "Розничная сеть", "steps": [{"label": "Остатки сети", "copy": "Руководитель видит, где товара не хватает, и согласует перемещение между магазинами.", "title": "Матрица запасов магазинов", "slug": "05-01"}, {"label": "Передача товара", "copy": "Кладовщик собирает товар по конкретному заданию. Магазин-получатель видит ожидаемое количество и документ.", "title": "Перемещение между магазинами", "slug": "05-02"}, {"label": "Приёмка товара", "copy": "Магазин сверяет количество и закрывает перемещение. Руководитель сети видит обновлённый остаток.", "title": "Приемка и движение остатка", "slug": "05-03"}]}, {"label": "Маркетплейсы", "steps": [{"label": "План пополнения", "copy": "Менеджер сравнивает экономику товаров и остатки. Склад получает состав будущей поставки.", "title": "Экономика товаров и пополнение", "slug": "06-01"}, {"label": "Сборка поставки", "copy": "Склад проверяет короба и документы. Менеджер отмечает передачу товара в назначенный слот.", "title": "Календарь поставок и сборка", "slug": "06-02"}, {"label": "Проверка возвратов", "copy": "Контролёр проверяет состояние возвратов. Товар возвращается в продажу только после решения.", "title": "Продажи, возвраты и карантин", "slug": "06-03"}]}, {"label": "Логистика: транспорт и склады", "steps": [{"label": "Готовность склада", "copy": "Кладовщик подтверждает количество коробок и передаёт диспетчеру время готовности к погрузке.", "title": "WMS-приемка- реестр рейса, детальный план склада и инспектор заказа", "slug": "07-01"}, {"label": "План рейса", "copy": "Диспетчер сверяет готовность склада и окна получателей. Согласованное время погрузки видно в карточке рейса.", "title": "TMS-диспетчерская с реальной картографической подложкой, рейсами и заказами", "slug": "07-02"}, {"label": "Закрытие доставки", "copy": "Диспетчер проверяет подтверждение приёмки и передаёт комплект документов для закрытия и сверки расходов.", "title": "Реестр POD с просмотром документа, расходами и инспектором проверки", "slug": "07-03"}]}, {"label": "Управление недвижимостью", "steps": [{"label": "Передача помещения", "copy": "Менеджер проверяет подписанный акт. Финансовый отдел видит основание для начисления аренды и показания счётчиков.", "title": "Карточка помещения, журнал приемки и просмотр акта", "slug": "08-01"}, {"label": "Работа с обращением", "copy": "Управляющий видит, когда выехал подрядчик, проверяет его заключение и принимает работу вместе с арендатором.", "title": "Журнал обращений и исполнение выбранной заявки", "slug": "08-02"}, {"label": "Сверка платежей", "copy": "Финансовый специалист сверяет платёж с начислениями и видит, какие услуги ещё предстоит оплатить.", "title": "Реестр начислений, платежная сверка и история", "slug": "08-03"}]}, {"label": "Проектное бюро", "steps": [{"label": "Исходные документы", "copy": "Главный инженер принимает комплект, а проектировщики видят действующую версию ТЗ, свои разделы и срок выпуска.", "title": "Дерево комплекта и просмотр технического задания", "slug": "09-01"}, {"label": "Проверка замечаний", "copy": "Главный инженер проверяет ответ конструктора. Инженер смежного раздела видит, когда сможет продолжить работу.", "title": "Реестр замечаний и BIM-просмотр с инспектором", "slug": "09-02"}, {"label": "Выпуск документации", "copy": "Координатор фиксирует передачу комплекта. Менеджер получает отдельную задачу на акт приёмки.", "title": "Реестр выпуска, проверки и журнал передачи", "slug": "09-03"}]}, {"label": "Маркетинговое агентство", "steps": [{"label": "Бриф и материалы", "copy": "Аккаунт проверяет задачи и запрашивает у клиента недостающие фото. Дизайнер видит, что нужно для продолжения.", "title": "Карточка проекта, задачи по брифу и комплект материалов", "slug": "10-01"}, {"label": "Загрузка команды", "copy": "Руководитель сравнивает план с фактом по часам. Команда видит срок выдачи и работы, которые нужно согласовать отдельно.", "title": "Ресурсный календарь, выбранная задача и учет времени", "slug": "10-02"}, {"label": "Правки клиента", "copy": "Аккаунт распределяет согласованные правки. Запрос на новый блок остаётся на отдельном согласовании.", "title": "Редактор содержимого и привязанные комментарии", "slug": "10-03"}]}, {"label": "Подбор персонала", "steps": [{"label": "Условия вакансии", "copy": "Рекрутер фиксирует требования руководителя и уточняет, кто встретит кандидата в первый день.", "title": "Редактируемый профиль вакансии с историей и инспектором договоренностей", "slug": "11-01"}, {"label": "Согласование кандидата", "copy": "Рекрутер видит этап, ответ и следующее действие. Работодатель получает договорённости о первом рабочем дне.", "title": "ATS-доска с фильтрами, карточками действий и выбранным профилем справа", "slug": "11-02"}, {"label": "Подтверждение выхода", "copy": "В календаре видно, кто вышел на работу. Рекрутер продолжает поиск на оставшиеся места.", "title": "Рабочий календарь выходов с подтверждениями в инспекторе", "slug": "11-03"}]}, {"label": "Автосервис", "steps": [{"label": "Осмотр автомобиля", "copy": "Мастер отмечает дополнительную работу в заказе. Приёмщик получает её на согласование до начала ремонта.", "title": "Заказ-наряд с 3D-осмотром, замечаниями и инспектором", "slug": "12-01"}, {"label": "Смета и запчасти", "copy": "Приёмщик фиксирует ответ клиента. Склад видит, что резервировать, мастер видит, какие работы согласованы.", "title": "Рабочая смета с обеспечением запчастями и диалогом в инспекторе", "slug": "12-02"}, {"label": "Контроль и выдача", "copy": "Мастер отмечает результат проверки. Приёмщик видит выполненные работы, документы и оплату перед выдачей.", "title": "Ремонтная карта с операциями, контролем и инспектором выдачи", "slug": "12-03"}]}];
  const root = document.getElementById('primeri');
  const picker = root.querySelector('select');
  const buttons = [...root.querySelectorAll('.crm-demo__steps button')];
  const thumbnail = root.querySelector('#crm-demo-thumbnail');
  const dialog = root.querySelector('dialog');
  const full = dialog.querySelector('img');
  const scroll = dialog.querySelector('.crm-demo__scroll');
  const zoom = dialog.querySelector('#crm-demo-zoom');
  let current = 0;

  function setZoom(on) {
    zoom.setAttribute('aria-pressed', String(on));
    zoom.textContent = on ? 'Уместить на экране' : 'Увеличить детали';
    scroll.classList.toggle('crm-demo__scroll--zoom', on);
    if (!on) scroll.scrollTo(0, 0);
  }

  function render() {
    const group = groups[Number(picker.value)];
    const step = group.steps[current];
    buttons.forEach((button, index) => {
      button.lastElementChild.textContent = group.steps[index].label;
      button.setAttribute('aria-pressed', String(index === current));
    });
    thumbnail.src = 'screens/' + step.slug + '.jpg';
    thumbnail.alt = step.title;
    root.querySelector('#crm-demo-step').textContent = step.label;
    root.querySelector('#crm-demo-handoff').textContent = step.copy;
    root.querySelector('#crm-demo-credit').hidden = step.slug !== '07-02';
  }

  picker.addEventListener('change', () => { current = 0; render(); });
  buttons.forEach((button, index) => button.addEventListener('click', () => { current = index; render(); }));
  for (const selector of ['.crm-demo__shot', '#crm-demo-enlarge']) {
    root.querySelector(selector).addEventListener('click', () => {
      const step = groups[Number(picker.value)].steps[current];
      full.src = 'screens/' + step.slug + '.png';
      full.alt = step.title;
      setZoom(false);
      dialog.showModal();
    });
  }
  zoom.addEventListener('click', () => setZoom(zoom.getAttribute('aria-pressed') !== 'true'));
  dialog.querySelector('#crm-demo-close').addEventListener('click', () => dialog.close());
  render();

  const quiz = document.querySelector('.crm-quiz');
  const get = selector => quiz.querySelector(selector);
  const form = get('form');
  const industry = get('#quiz-industry');
  const fieldsets = [...form.querySelectorAll('fieldset')];
  const result = get('.crm-quiz__result');
  const route = [...get('.crm-quiz__route').querySelectorAll('button')];
  const advance = get('#crm-quiz-advance');
  const roles = [
    ['Руководитель проекта', 'Снабженец и прораб', 'Руководитель проекта'],
    ['Менеджер продаж', 'Конструктор и мастер', 'Мастер цеха'],
    ['Планировщик', 'Мастер смены', 'Контролёр качества'],
    ['Менеджер продаж', 'Закупщик и директор', 'Кладовщик и финансист'],
    ['Руководитель сети', 'Кладовщик магазина', 'Управляющий магазина'],
    ['Менеджер площадки', 'Менеджер поставок и склад', 'Контролёр возвратов'],
    ['Кладовщик', 'Диспетчер', 'Специалист по документам'],
    ['Менеджер по аренде', 'Управляющий объектом', 'Финансовый специалист'],
    ['Руководитель проекта', 'Главный инженер', 'Координатор документации'],
    ['Аккаунт-менеджер', 'Руководитель агентства', 'Аккаунт-менеджер'],
    ['Рекрутер и руководитель склада', 'Рекрутер и работодатель', 'Рекрутер'],
    ['Мастер-приёмщик', 'Приёмщик и кладовщик', 'Мастер и приёмщик'],
    ['Менеджер', 'Исполнитель', 'Руководитель']
  ];
  const priorities = {
    handoff: [
      'Перед передачей система проверяет, заполнены ли обязательные поля карточки.',
      'Следующий сотрудник получает задачу с нужными документами. Подтверждение приёма остаётся в истории.',
      'Руководитель видит, кто принял предыдущий этап и кому передан результат.'
    ],
    deadline: [
      'В карточке указывают срок. Он виден всем, кто работает с задачей.',
      'Если срок подходит, система напоминает ответственному о задаче.',
      'В отчёте руководитель видит просрочки и этапы, на которых остановилась работа.'
    ],
    duplicate: [
      'Менеджер вводит исходные данные в карточку один раз.',
      'Следующий отдел открывает ту же карточку с документами и условиями. Копировать данные в отдельную таблицу не нужно.',
      'Отчёт собирается из статусов карточки. Отдельно заносить те же данные в сводку не нужно.'
    ]
  };
  const existingTools = {
    sheets: 'На проектировании стоит решить, какие поля из таблиц перенести в общую карточку и где хранить документы.',
    crm: 'На проектировании стоит определить, какие данные оставить в нынешней CRM и какие операции перенести в новый процесс.',
    accounting: 'На проектировании стоит проверить, какие данные можно передавать между CRM и учётной системой.',
    none: 'Для первой версии стоит согласовать обязательные поля карточки, ответственных и правила передачи между этапами.'
  };
  const general = {
    label: 'Другое направление',
    steps: [
      {label:'Приём задачи',copy:'Менеджер записывает требования, срок и контакт. Исполнитель получает карточку с исходными данными.'},
      {label:'Выполнение',copy:'Исполнитель ведёт задачу и прикладывает результат. Следующий сотрудник видит статус и условия.'},
      {label:'Проверка результата',copy:'Руководитель проверяет результат и фиксирует решение, а история остаётся в карточке.'}
    ]
  };
  const quizGroups = [...groups, general];
  quizGroups.forEach((group, index) => industry.add(new Option(group.label, String(index))));
  let question = 0;
  let stage = 0;
  let completed = 0;
  let answers;

  function showQuestion(index, focus = true) {
    question = index;
    result.hidden = true;
    form.hidden = false;
    fieldsets.forEach((fieldset, position) => {
      fieldset.hidden = position !== index;
      fieldset.disabled = position !== index;
    });
    get('.crm-quiz__progress').textContent = 'Вопрос ' + (index + 1) + ' из ' + fieldsets.length;
    get('#crm-quiz-back').hidden = index === 0;
    get('#crm-quiz-next').textContent = index === fieldsets.length - 1 ? 'Показать прототип' : 'Далее';
    if (focus) fieldsets[index].querySelector('select, input').focus();
  }

  function showStage(index) {
    stage = index;
    const steps = quizGroups[answers.industry].steps;
    route.forEach((button, pos) => {
      button.lastElementChild.textContent = steps[pos].label;
      button.setAttribute('aria-pressed', String(pos === index));
    });
    get('#crm-quiz-stage').textContent = steps[index].label;
    get('#crm-quiz-owner').textContent = 'Ответственный: ' + roles[answers.industry][index];
    get('#crm-quiz-handoff').textContent = steps[index].copy;
    get('#crm-quiz-feature').textContent = priorities[answers.priority][index];
    advance.hidden = index !== completed;
    advance.textContent = index === steps.length - 1 ? 'Завершить процесс' : 'Передать дальше';
    get('.crm-quiz__status').textContent = completed === steps.length
      ? 'Демонстрационный процесс завершён.'
      : (index < completed ? 'Этап завершён.' : index === completed ? 'Текущий этап.' : 'Будущий этап. Сначала завершите предыдущий.');
  }

  document.querySelectorAll('[data-open-quiz]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      if (!answers) industry.value = picker.value;
      if (!answers) showQuestion(0, false);
      quiz.showModal();
      (result.hidden ? fieldsets[question].querySelector('select, input') : get('#crm-quiz-result-title')).focus();
    });
  });
  get('#crm-quiz-close').addEventListener('click', () => quiz.close());
  get('#crm-quiz-back').addEventListener('click', () => showQuestion(question - 1));
  get('#crm-quiz-edit').addEventListener('click', () => showQuestion(0));
  form.addEventListener('submit', event => {
    event.preventDefault();
    if (question < fieldsets.length - 1) {
      showQuestion(question + 1);
      return;
    }
    answers = {
      industry: Number(industry.value),
      priority: form.elements.priority.value,
      tools: form.elements.tools.value
    };
    completed = 0;
    form.hidden = true;
    result.hidden = false;
    get('#crm-quiz-result-title').textContent = quizGroups[answers.industry].label + ': пример процесса';
    get('.crm-quiz__source').textContent = existingTools[answers.tools];
    showStage(0);
    get('#crm-quiz-result-title').focus();
  });
  route.forEach((button, index) => button.addEventListener('click', () => showStage(index)));
  advance.addEventListener('click', () => {
    completed += 1;
    showStage(Math.min(completed, route.length - 1));
    route[stage].focus();
  });
})();
