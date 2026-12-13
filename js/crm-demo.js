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
  const boardView = get('.crm-board-view');
  const board = get('.crm-board');
  const filters = get('.crm-board__filters');
  const orderView = get('.crm-order');
  const orderStage = get('#crm-order-stage');
  const orderOwner = get('#crm-order-owner');
  const orderNext = get('#crm-order-next');
  const checks = [...get('.crm-order__checklist').querySelectorAll('input')];
  const stageList = get('.crm-quiz__stage-list');
  const roleList = get('.crm-quiz__role-list');
  const addStage = get('.crm-quiz__add-stage');
  const progress = get('.crm-quiz__progress');
  const back = get('#crm-quiz-back');
  const next = get('#crm-quiz-next');
  const title = get('#crm-quiz-result-title');
  const defaults = [
    ['Руководитель проекта', 'Снабженец', 'Прораб'],
    ['Менеджер продаж', 'Конструктор', 'Мастер цеха'],
    ['Планировщик', 'Мастер смены', 'Контролёр качества'],
    ['Менеджер продаж', 'Закупщик', 'Кладовщик'],
    ['Руководитель сети', 'Кладовщик магазина', 'Управляющий магазина'],
    ['Менеджер площадки', 'Менеджер поставок', 'Контролёр возвратов'],
    ['Кладовщик', 'Диспетчер', 'Специалист по документам'],
    ['Менеджер по аренде', 'Управляющий объектом', 'Финансовый специалист'],
    ['Руководитель проекта', 'Главный инженер', 'Координатор документации'],
    ['Аккаунт-менеджер', 'Руководитель агентства', 'Редактор'],
    ['Рекрутер', 'Руководитель отдела', 'Координатор выхода'],
    ['Мастер-приёмщик', 'Кладовщик', 'Мастер сервиса'],
    ['Менеджер', 'Исполнитель', 'Руководитель']
  ];
  const sampleOrders = [
    'Ремонт офиса', 'Стеллажи по размерам', 'Партия мебельных деталей', 'Поставка кабеля',
    'Перемещение товара', 'Пополнение партии товара', 'Доставка оборудования', 'Обслуживание помещения',
    'Проект инженерных сетей', 'Подготовка рекламной кампании', 'Подбор сотрудника склада', 'Ремонт подвески',
    'Заказ на услуги'
  ];
  const priorities = {
    handoff: 'При смене этапа заказ получает ответственного из ваших настроек. Передача видна в истории карточки.',
    deadline: 'Срок виден на доске и в карточке. Из истории можно узнать, когда заказ передали следующему сотруднику.',
    duplicate: 'После смены этапа данные клиента и отметки по задаче остаются в той же карточке.'
  };
  const existingTools = {
    sheets: 'На проектировании определим, какие поля из таблиц перенести в общую карточку.',
    crm: 'На проектировании определим, какие данные оставить в нынешней CRM и какие операции перенести в новый процесс.',
    accounting: 'На проектировании проверим, какие данные можно передавать между CRM и учётной системой.',
    none: 'Для первой версии можно начать с этой доски, карточки и правил передачи между ролями.'
  };
  const general = {
    label: 'Другое направление',
    steps: [{label:'Приём заказа'}, {label:'Выполнение'}, {label:'Проверка результата'}]
  };
  const quizGroups = [...groups, general];
  quizGroups.forEach((group, index) => industry.add(new Option(group.label, String(index))));

  let question = 0;
  let quizStarted = false;
  let configuredIndustry;
  let draftStages = [];
  let activeStage = 0;
  let shownOrder;
  let orders = [];
  let answers;

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function field(label, value, id) {
    const wrapper = element('label', label);
    const input = document.createElement('input');
    input.type = 'text';
    input.id = id;
    input.required = true;
    input.maxLength = 42;
    input.autocomplete = 'off';
    input.value = value;
    wrapper.append(input);
    return {wrapper, input};
  }

  function loadStageDefaults() {
    configuredIndustry = industry.value;
    draftStages = quizGroups[Number(industry.value)].steps.map((step, index) => ({
      name: step.label, role: defaults[Number(industry.value)][index]
    }));
  }

  function renderStageFields() {
    stageList.replaceChildren(...draftStages.map((stage, index) => {
      const row = element('div', '', 'crm-quiz__stage-row');
      const {wrapper, input} = field('Этап ' + (index + 1), stage.name, 'crm-stage-' + index);
      input.addEventListener('input', () => {
        stage.name = input.value;
        stageList.querySelectorAll('input').forEach(field => field.setCustomValidity(''));
      });
      const remove = element('button', 'Убрать', 'btn btn--outline');
      remove.type = 'button';
      remove.disabled = draftStages.length <= 2;
      remove.setAttribute('aria-label', 'Убрать этап ' + (index + 1));
      remove.addEventListener('click', () => {
        draftStages.splice(index, 1);
        renderStageFields();
        const focusIndex = Math.min(index, draftStages.length - 1);
        get('#crm-stage-' + focusIndex).focus();
      });
      row.append(wrapper, remove);
      return row;
    }));
    addStage.disabled = draftStages.length >= 5;
  }

  function renderRoleFields() {
    roleList.replaceChildren(...draftStages.map((stage, index) => {
      const {wrapper, input} = field(stage.name, stage.role, 'crm-role-' + index);
      input.addEventListener('input', () => { stage.role = input.value; input.setCustomValidity(''); });
      return wrapper;
    }));
  }

  function showQuestion(index, focus = true) {
    question = index;
    result.hidden = true;
    form.hidden = false;
    quiz.classList.remove('crm-quiz--wide');
    if (index === 3) {
      if (configuredIndustry !== industry.value) loadStageDefaults();
      renderStageFields();
    } else if (index === 4) {
      renderRoleFields();
    }
    fieldsets.forEach((fieldset, position) => {
      fieldset.hidden = position !== index;
      fieldset.disabled = position !== index;
    });
    progress.textContent = 'Вопрос ' + (index + 1) + ' из ' + fieldsets.length;
    back.hidden = index === 0;
    next.textContent = index === fieldsets.length - 1 ? 'Открыть доску задач' : 'Далее';
    if (focus) fieldsets[index].querySelector('select, input').focus();
  }

  function historyEntry(message) {
    return {message, date: new Date()};
  }

  function newOrders(config) {
    const taskNames = ['Уточнить условия', 'Проверить комплект', 'Согласовать объём', 'Проверить сроки', 'Подтвердить результат'];
    return taskNames.map((task, i) => {
      const initialStage = Math.max(0, i - 1) % config.stages.length;
      return {
        number: 'З-' + String(i + 1).padStart(3, '0'),
        title: sampleOrders[config.industry],
        task,
        client: 'Компания ' + String.fromCharCode(1040 + i),
        due: ['Сегодня', 'Завтра', 'Через 2 дня', 'Через 3 дня', 'Через 5 дней'][i],
        stage: initialStage,
        owner: config.stages[initialStage].role,
        checked: [false, false],
        history: [historyEntry('Заказ создан на этапе «' + config.stages[initialStage].name + '».')]
      };
    });
  }

  function renderBoard() {
    const columns = answers.stages.map((stage, index) => {
      const items = orders.filter(order => order.stage === index);
      const column = element('section', '', 'crm-board__column');
      column.classList.toggle('crm-board__column--active', index === activeStage);
      const heading = element('div', '', 'crm-board__heading');
      heading.append(element('h4', stage.name), element('span', String(items.length)));
      column.append(heading);
      if (!items.length) column.append(element('p', 'Пока нет задач', 'crm-board__empty'));
      items.forEach(item => {
        const card = element('button', '', 'crm-task');
        card.type = 'button';
        card.dataset.order = item.number;
        card.append(
          element('span', item.number + ' · ' + item.due, 'crm-task__meta'),
          element('strong', item.task),
          element('span', item.title, 'crm-task__label'),
          element('span', item.owner, 'crm-task__meta')
        );
        card.addEventListener('click', () => openOrder(item));
        column.append(card);
      });
      return column;
    });
    board.style.setProperty('--crm-columns', columns.length);
    board.replaceChildren(...columns);
    filters.replaceChildren(...answers.stages.map((stage, index) => {
      const filter = element('button', stage.name, 'btn btn--outline');
      filter.type = 'button';
      filter.setAttribute('aria-pressed', String(index === activeStage));
      filter.addEventListener('click', () => {
        activeStage = index;
        Array.from(board.children).forEach((column, pos) => column.classList.toggle('crm-board__column--active', pos === index));
        Array.from(filters.children).forEach((button, pos) => button.setAttribute('aria-pressed', String(pos === index)));
      });
      return filter;
    }));
  }

  function updateOrder() {
    const order = shownOrder;
    orderStage.value = String(order.stage);
    orderOwner.value = order.owner;
    orderNext.hidden = order.stage >= answers.stages.length - 1;
    checks.forEach((check, index) => { check.checked = order.checked[index]; });
    get('.crm-order__history ul').replaceChildren(...order.history.map(entry => {
      const row = element('li');
      const time = element('time', entry.date.toLocaleTimeString('ru-RU', {hour:'2-digit', minute:'2-digit'}));
      time.dateTime = entry.date.toISOString();
      row.append(time, element('span', entry.message));
      return row;
    }));
  }

  function openOrder(order) {
    shownOrder = order;
    boardView.hidden = true;
    orderView.hidden = false;
    get('.crm-order__number').textContent = 'Заказ ' + order.number;
    get('#crm-order-title').textContent = order.title;
    get('.crm-order__task').textContent = 'Задача: ' + order.task;
    get('.crm-order__client').textContent = order.client;
    get('.crm-order__due').textContent = order.due;
    get('.crm-order__help').textContent = priorities[answers.priority];
    get('.crm-order__status').textContent = '';
    orderStage.replaceChildren(...answers.stages.map((stage, index) => new Option(stage.name, String(index))));
    orderOwner.replaceChildren(...[...new Set(answers.stages.map(stage => stage.role))].map(role => new Option(role)));
    updateOrder();
    get('#crm-order-title').focus();
  }

  function moveOrder(index) {
    if (index === shownOrder.stage) return;
    const stage = answers.stages[index];
    shownOrder.stage = index;
    shownOrder.owner = stage.role;
    const message = 'Заказ перенесён на этап «' + stage.name + '». Ответственный: ' + stage.role + '.';
    shownOrder.history.unshift(historyEntry(message));
    updateOrder();
    get('.crm-order__status').textContent = message;
  }

  function buildBoard(config) {
    if (JSON.stringify(config) !== JSON.stringify(answers)) {
      orders = newOrders(config);
      activeStage = 0;
    }
    answers = config;
    shownOrder = undefined;
    form.hidden = true;
    result.hidden = false;
    orderView.hidden = true;
    boardView.hidden = false;
    quiz.classList.add('crm-quiz--wide');
    get('.crm-quiz__summary').textContent = quizGroups[config.industry].label;
    get('.crm-quiz__source').textContent = existingTools[config.tools];
    get('.crm-board-view .crm-quiz__status').textContent = '';
    renderBoard();
    title.focus();
  }

  document.querySelectorAll('[data-open-quiz]').forEach(button => {
    button.hidden = false;
    button.addEventListener('click', () => {
      if (!quiz.open) {
        if (!quizStarted) industry.value = picker.value;
        quizStarted = true;
        quiz.showModal();
        (result.hidden ? fieldsets[question].querySelector('select, input') : orderView.hidden ? title : get('#crm-order-title')).focus();
      }
    });
  });
  get('#crm-quiz-close').addEventListener('click', () => quiz.close());
  back.addEventListener('click', () => showQuestion(question - 1));
  get('#crm-quiz-edit').addEventListener('click', () => showQuestion(0));
  addStage.addEventListener('click', () => {
    if (draftStages.length >= 5) return;
    draftStages.push({name:'', role:''});
    renderStageFields();
    get('#crm-stage-' + (draftStages.length - 1)).focus();
  });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const inputs = [...fieldsets[question].querySelectorAll('input[type="text"]')];
    const empty = inputs.find(input => !input.value.trim());
    if (empty) {
      empty.setCustomValidity('Заполните это поле.');
      empty.reportValidity();
      return;
    }
    if (question === 3) {
      const names = new Set();
      for (const input of inputs) {
        const name = input.value.trim().toLocaleLowerCase('ru');
        if (names.has(name)) {
          input.setCustomValidity('Укажите уникальное название этапа.');
          input.reportValidity();
          return;
        }
        names.add(name);
      }
    }
    if (question < fieldsets.length - 1) {
      showQuestion(question + 1);
      return;
    }
    buildBoard({
      industry: Number(industry.value),
      priority: form.elements.priority.value,
      tools: form.elements.tools.value,
      stages: draftStages.map(stage => ({name: stage.name.trim(), role: stage.role.trim()}))
    });
  });
  get('.crm-order__back').addEventListener('click', () => {
    const order = shownOrder;
    activeStage = order.stage;
    orderView.hidden = true;
    boardView.hidden = false;
    renderBoard();
    board.querySelector('[data-order="' + order.number + '"]').focus();
    get('.crm-board-view .crm-quiz__status').textContent = order.number + ' на этапе «' + answers.stages[order.stage].name + '».';
  });
  orderStage.addEventListener('change', () => moveOrder(Number(orderStage.value)));
  orderOwner.addEventListener('change', () => {
    shownOrder.owner = orderOwner.value;
    const message = 'Ответственный изменён: ' + shownOrder.owner + '.';
    shownOrder.history.unshift(historyEntry(message));
    updateOrder();
    get('.crm-order__status').textContent = message;
  });
  orderNext.addEventListener('click', () => {
    moveOrder(shownOrder.stage + 1);
    if (orderNext.hidden) orderStage.focus();
  });
  checks.forEach((checkbox, index) => checkbox.addEventListener('change', () => {
    shownOrder.checked[index] = checkbox.checked;
    const message = (checkbox.checked ? 'Отмечено: ' : 'Отметка снята: ') + checkbox.parentElement.textContent.trim() + '.';
    shownOrder.history.unshift(historyEntry(message));
    updateOrder();
    get('.crm-order__status').textContent = message;
  }));
})();
