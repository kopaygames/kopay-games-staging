const KEY = 'kopay-games-language'
const dictionaries = {
  en: {
    "Большой экран — для HOST и общего просмотра. Телефон — личный игровой пульт каждого участника. Не закрывайте вкладку во время матча: если вы HOST, закрытие страницы может прервать управление комнатой. После игры используйте предусмотренную кнопку завершения или закрытия комнаты.": "The big screen is for the HOST and shared viewing. Each player uses their phone as a personal game controller. Do not close this tab during a match: if you are the HOST, closing the page may interrupt room control. After the game, use the designated button to finish or close the room.",
    "Смешные ответы": "Funny answers",
    "Нарисуй и угадай": "Draw and guess",
    "Блеф-мастер": "Bluff master",
    "Квиз-хаос": "Quiz chaos",
    "Что бы ты сделал?": "What would you do?",
    "Битва реакции": "Reaction battle",
    "Юмор · фантазия · голосование": "HUMOUR · CREATIVITY · VOTING",
    "Рисование · скорость · ассоциации": "DRAWING · SPEED · ASSOCIATION",
    "Факты · история · дедукция": "FACTS · STORY · DEDUCTION",
    "Эрудиция · скорость · вопросы": "KNOWLEDGE · SPEED · QUESTIONS",
    "Выбор · психология · угадывание друзей": "CHOICES · PSYCHOLOGY · KNOWING FRIENDS",
    "Внимание · выдержка · скорость": "FOCUS · CONTROL · SPEED",
    "ПРАВИЛА МОГУТ ДОПОЛНЯТЬСЯ ПО МЕРЕ РАЗВИТИЯ ИГРЫ · KOPAY GAMES": "RULES MAY EVOLVE AS THE GAME DEVELOPS · KOPAY GAMES",
    "Придумай самый неожиданный ответ и попробуй рассмешить компанию.": "Come up with the most unexpected answer and make the group laugh.",
    "Один рисует, остальные пытаются понять, какое слово загадано.": "One player draws while the others try to guess the secret word.",
    "Убедительно расскажи историю и вычисли, где правда, а где выдумка.": "Tell a convincing story and figure out what is true and what is made up.",
    "Отвечай на вопросы и набирай очки за правильные ответы.": "Answer questions and earn points for correct answers.",
    "Узнай, насколько хорошо компания понимает выбор друг друга.": "Find out how well the group can predict each other’s choices.",
    "Проверь, кто быстрее реагирует на правильный сигнал и не попадается на ложный.": "Find out who reacts fastest to the right signal without falling for a fake one.",
    "Совет:": "TIP:",
    "Большой экран": "The big screen",
    "Телефон": "Phone",

    "ПЛАТФОРМА ДЛЯ ВЕЧЕРИНОК": "PARTY PLATFORM",
    "ТВОЙ ИГРОВОЙ ВЕЧЕР НАЧИНАЕТСЯ ЗДЕСЬ": "YOUR GAME NIGHT STARTS HERE",
    "Один большой экран. До четырёх игроков. Шесть способов": "One big screen. Up to four players. Six ways",
    "проверить вашу дружбу.": "to test your friendship.",
    "Стать HOST": "Become HOST",
    "Войти как игрок": "Join as player",
    "01 ЭКРАН ВЕДУЩЕГО": "01 HOST SCREEN",
    "02 — 04 ИГРОКА": "02 — 04 PLAYERS",
    "6 АВТОРСКИХ ИГР": "6 ORIGINAL GAMES",
    "МИР ИГР": "THE PLAYGROUND",
    "ВЫБИРАЙ СВОЙ ": "CHOOSE YOUR ",
    "ХАОС.": "CHAOS.",
    "/ ИГР": "/ GAMES",
    "ЧАСТЬ KOPAY GAMES": "PART OF KOPAY GAMES",
    "Смешные ответы": "Funny answers",
    "Нарисуй и угадай": "Draw and guess",
    "Блеф-мастер": "Bluff master",
    "Квиз-хаос": "Quiz chaos",
    "Что бы ты сделал?": "What would you do?",
    "Битва реакции": "Reaction battle",
    "КОМЕДИЯ": "COMEDY",
    "ТВОРЧЕСТВО": "CREATIVITY",
    "ПСИХОЛОГИЯ": "PSYCHOLOGY",
    "ВИКТОРИНА": "QUIZ",
    "ВЫБОР": "CHOICE",
    "АРКАДА": "ARCADE",
    "Придумай самый неожиданный ответ.": "Come up with the most unexpected answer.",
    "Рисуй на телефоне — пусть остальные поймут.": "Draw on your phone and let others guess.",
    "Найди того, кто врёт. Или обмани всех.": "Find the liar. Or fool everyone.",
    "Знания, скорость и неожиданные повороты.": "Knowledge, speed, and unexpected twists.",
    "Узнай, насколько хорошо ты знаешь друзей.": "Find out how well you know your friends.",
    "Не моргай. Не торопись. Жми первым.": "Stay sharp. Don’t rush. Be first to tap.",
    "ПРАВИЛА ДЛЯ ИГРОКОВ": "THE PLAYER’S GUIDE",
    "ПРАВИЛА ": "GAME ",
    "ИГРЫ.": "RULES.",
    "Открой нужную главу, чтобы узнать цель, порядок раунда и что делать игрокам.": "Open a chapter to learn the goal, round flow, and what players need to do.",
    "ЯЗЫК / LANGUAGE": "LANGUAGE",
    "ПРАВИЛА": "RULEBOOK",
    "СТАРТ": "START",
    "РОЛИ": "ROLES",
    "УЧАСТНИКИ": "PLAYERS",
    "МАТЧ": "MATCH",
    "Как начать игру?": "How to start?",
    "Кто такой HOST?": "Who is HOST?",
    "Что делают игроки?": "What do players do?",
    "Как проходит игровой вечер?": "How does game night work?",
    "ВАЖНО ПОМНИТЬ": "IMPORTANT TO REMEMBER",
    "СОЗДАНО ДЛЯ ИГРОВЫХ ВЕЧЕРОВ.": "MADE FOR GAME NIGHTS.",

    'ИГРАЙ': 'PLAY', 'ВМЕСТЕ.': 'TOGETHER.', 'Стать HOST': 'Become HOST',
    'Войти как игрок': 'Join as player', 'ВЫБИРАЙ СВОЙ ': 'CHOOSE YOUR ',
    'ХАОС.': 'CHAOS.', 'ПРАВИЛА ': 'GAME ', 'ИГРЫ.': 'RULES.',
    'Как начать игру?': 'How to start?', 'Кто такой HOST?': 'Who is HOST?',
    'Что делают игроки?': 'What do players do?', 'Как проходит игровой вечер?': 'How does game night work?',
    'ВАЖНО ПОМНИТЬ': 'IMPORTANT', 'Стать ведущим': 'Become host',
    'Войти в комнату': 'Join room', 'Создать комнату': 'Create room',
    'Подключиться': 'Connect', 'Закрыть комнату': 'Close room',
    'Сохранить настройки': 'Save settings', 'Начать матч': 'Start match',
    'УЧАСТНИКИ': 'PLAYERS', 'ИГРОКИ': 'PLAYERS', 'ВЫЙТИ': 'LEAVE',
    'КОМНАТА ЗАКРЫТА': 'ROOM CLOSED', 'МАТЧ ЗАВЕРШЁН!': 'MATCH FINISHED!',
    'ЖДЁМ СТАРТА': 'WAITING TO START', 'ТЫ ГОТОВ!': 'YOU ARE READY!',
    'Я ГОТОВ': 'I AM READY', 'Снять готовность': 'Cancel ready',
    'ВЫБИРАЙ ИГРЫ': 'CHOOSE GAMES', 'Отправить голос': 'Submit vote',
    'Выбери категорию': 'Choose a category', 'Отправить ответ': 'Submit answer',
    'Продолжить': 'Continue', 'Пауза': 'Pause', 'Пропустить этап': 'Skip stage',
    'Настройки времени сохранены.': 'Timing settings saved.',
    'Код комнаты скопирован.': 'Room code copied.',
    'Ведущий': 'Host', 'ИГРОКОВ': 'PLAYERS', 'ГОТОВЫ': 'READY',
    'КОД КОМНАТЫ': 'ROOM CODE', 'КОД ДЛЯ ПОДКЛЮЧЕНИЯ': 'JOIN CODE',
    'ИМЯ ВЕДУЩЕГО': 'HOST NAME', 'ТВОЙ НИКНЕЙМ': 'YOUR NICKNAME',
    'МАКСИМУМ ИГРОКОВ': 'MAX PLAYERS', 'ВОЗРАСТНОЙ КОНТЕНТ': 'MATURE CONTENT',
    'Мне исполнилось 18 лет': 'I am 18 or older',
    'ТВОЯ КОМАНДА.': 'YOUR TEAM.', 'Смешные ответы': 'Funny answers',
    'Нарисуй и угадай': 'Draw and guess', 'Блеф-мастер': 'Bluff master',
    'Квиз-хаос': 'Quiz chaos', 'Что бы ты сделал?': 'What would you do?',
    'Битва реакции': 'Reaction battle'
  },
  de: {
    "Большой экран — для HOST и общего просмотра. Телефон — личный игровой пульт каждого участника. Не закрывайте вкладку во время матча: если вы HOST, закрытие страницы может прервать управление комнатой. После игры используйте предусмотренную кнопку завершения или закрытия комнаты.": "Der große Bildschirm ist für den HOST und die gemeinsame Anzeige. Jeder Spieler nutzt sein Handy als persönliche Spielsteuerung. Schließe diesen Tab während des Spiels nicht: Als HOST kannst du sonst die Raumsteuerung unterbrechen. Beende oder schließe den Raum nach dem Spiel über die entsprechende Schaltfläche.",
    "Смешные ответы": "Lustige Antworten",
    "Нарисуй и угадай": "Zeichnen und raten",
    "Блеф-мастер": "Bluffmeister",
    "Квиз-хаос": "Quiz-Chaos",
    "Что бы ты сделал?": "Was würdest du tun?",
    "Битва реакции": "Reaktionsduell",
    "Юмор · фантазия · голосование": "HUMOR · FANTASIE · ABSTIMMUNG",
    "Рисование · скорость · ассоциации": "ZEICHNEN · TEMPO · ASSOZIATIONEN",
    "Факты · история · дедукция": "FAKTEN · GESCHICHTE · DEDUKTION",
    "Эрудиция · скорость · вопросы": "WISSEN · TEMPO · FRAGEN",
    "Выбор · психология · угадывание друзей": "ENTSCHEIDUNGEN · PSYCHOLOGIE · FREUNDE ERKENNEN",
    "Внимание · выдержка · скорость": "AUFMERKSAMKEIT · AUSDAUER · TEMPO",
    "ПРАВИЛА МОГУТ ДОПОЛНЯТЬСЯ ПО МЕРЕ РАЗВИТИЯ ИГРЫ · KOPAY GAMES": "DIE REGELN KÖNNEN MIT DER WEITERENTWICKLUNG DES SPIELS ERGÄNZT WERDEN · KOPAY GAMES",
    "Придумай самый неожиданный ответ и попробуй рассмешить компанию.": "Finde die überraschendste Antwort und bring die Gruppe zum Lachen.",
    "Один рисует, остальные пытаются понять, какое слово загадано.": "Eine Person zeichnet, die anderen erraten das gesuchte Wort.",
    "Убедительно расскажи историю и вычисли, где правда, а где выдумка.": "Erzähle überzeugend eine Geschichte und finde heraus, was wahr und was erfunden ist.",
    "Отвечай на вопросы и набирай очки за правильные ответы.": "Beantworte Fragen und sammle Punkte für richtige Antworten.",
    "Узнай, насколько хорошо компания понимает выбор друг друга.": "Finde heraus, wie gut die Gruppe die Entscheidungen der anderen vorhersagen kann.",
    "Проверь, кто быстрее реагирует на правильный сигнал и не попадается на ложный.": "Finde heraus, wer am schnellsten auf das richtige Signal reagiert und nicht auf ein falsches hereinfällt.",
    "Совет:": "TIPP:",

    "ПЛАТФОРМА ДЛЯ ВЕЧЕРИНОК": "PARTY-PLATTFORM",
    "ТВОЙ ИГРОВОЙ ВЕЧЕР НАЧИНАЕТСЯ ЗДЕСЬ": "DEIN SPIELEABEND BEGINNT HIER",
    "Один большой экран. До четырёх игроков. Шесть способов": "Ein großer Bildschirm. Bis zu vier Spieler. Sechs Möglichkeiten",
    "проверить вашу дружбу.": "eure Freundschaft auf die Probe zu stellen.",
    "Стать HOST": "HOST werden",
    "Войти как игрок": "Als Spieler beitreten",
    "01 ЭКРАН ВЕДУЩЕГО": "01 HOST-BILDSCHIRM",
    "02 — 04 ИГРОКА": "02 — 04 SPIELER",
    "6 АВТОРСКИХ ИГР": "6 ORIGINALSPIELE",
    "МИР ИГР": "SPIELEWELT",
    "ВЫБИРАЙ СВОЙ ": "WÄHLE DEIN ",
    "ХАОС.": "CHAOS.",
    "/ ИГР": "/ SPIELE",
    "ЧАСТЬ KOPAY GAMES": "TEIL VON KOPAY GAMES",
    "Смешные ответы": "Lustige Antworten",
    "Нарисуй и угадай": "Zeichnen und raten",
    "Блеф-мастер": "Bluffmeister",
    "Квиз-хаос": "Quiz-Chaos",
    "Что бы ты сделал?": "Was würdest du tun?",
    "Битва реакции": "Reaktionsduell",
    "КОМЕДИЯ": "KOMÖDIE",
    "ТВОРЧЕСТВО": "KREATIVITÄT",
    "ПСИХОЛОГИЯ": "PSYCHOLOGIE",
    "ВИКТОРИНА": "QUIZ",
    "ВЫБОР": "ENTSCHEIDUNG",
    "АРКАДА": "ARCADE",
    "Придумай самый неожиданный ответ.": "Finde die überraschendste Antwort.",
    "Рисуй на телефоне — пусть остальные поймут.": "Zeichne auf deinem Handy und lass die anderen raten.",
    "Найди того, кто врёт. Или обмани всех.": "Finde den Lügner. Oder täusche alle.",
    "Знания, скорость и неожиданные повороты.": "Wissen, Tempo und unerwartete Wendungen.",
    "Узнай, насколько хорошо ты знаешь друзей.": "Finde heraus, wie gut du deine Freunde kennst.",
    "Не моргай. Не торопись. Жми первым.": "Bleib aufmerksam. Nicht zu früh drücken. Sei der Erste.",
    "ПРАВИЛА ДЛЯ ИГРОКОВ": "SPIELREGELN",
    "ПРАВИЛА ": "SPIEL-",
    "ИГРЫ.": "REGELN.",
    "Открой нужную главу, чтобы узнать цель, порядок раунда и что делать игрокам.": "Öffne ein Kapitel, um Ziel, Ablauf und Aufgaben kennenzulernen.",
    "ЯЗЫК / LANGUAGE": "SPRACHE",
    "ПРАВИЛА": "REGELWERK",
    "СТАРТ": "START",
    "РОЛИ": "ROLLEN",
    "УЧАСТНИКИ": "TEILNEHMER",
    "МАТЧ": "SPIEL",
    "Как начать игру?": "Wie beginnt das Spiel?",
    "Кто такой HOST?": "Wer ist HOST?",
    "Что делают игроки?": "Was machen die Spieler?",
    "Как проходит игровой вечер?": "Wie läuft der Spieleabend ab?",
    "ВАЖНО ПОМНИТЬ": "WICHTIG ZU BEACHTEN",
    "СОЗДАНО ДЛЯ ИГРОВЫХ ВЕЧЕРОВ.": "FÜR SPIELEABENDE GEMACHT.",

    'ИГРАЙ': 'SPIELT', 'ВМЕСТЕ.': 'ZUSAMMEN.', 'Стать HOST': 'HOST werden',
    'Войти как игрок': 'Als Spieler beitreten', 'ВЫБИРАЙ СВОЙ ': 'WÄHLE DEIN ',
    'ХАОС.': 'CHAOS.', 'ПРАВИЛА ': 'SPIEL-', 'ИГРЫ.': 'REGELN.',
    'Как начать игру?': 'Wie beginnt das Spiel?', 'Кто такой HOST?': 'Wer ist HOST?',
    'Что делают игроки?': 'Was machen die Spieler?', 'Как проходит игровой вечер?': 'Wie läuft der Spieleabend ab?',
    'ВАЖНО ПОМНИТЬ': 'WICHTIG', 'Войти в комнату': 'Raum betreten',
    'Создать комнату': 'Raum erstellen', 'Подключиться': 'Verbinden',
    'Закрыть комнату': 'Raum schließen', 'Сохранить настройки': 'Einstellungen speichern',
    'Начать матч': 'Spiel starten', 'УЧАСТНИКИ': 'TEILNEHMER',
    'ИГРОКИ': 'SPIELER', 'ВЫЙТИ': 'VERLASSEN', 'КОМНАТА ЗАКРЫТА': 'RAUM GESCHLOSSEN',
    'МАТЧ ЗАВЕРШЁН!': 'SPIEL BEENDET!', 'ЖДЁМ СТАРТА': 'WARTEN AUF START',
    'ТЫ ГОТОВ!': 'DU BIST BEREIT!', 'Я ГОТОВ': 'ICH BIN BEREIT',
    'Снять готовность': 'Bereitschaft zurücknehmen', 'ВЫБИРАЙ ИГРЫ': 'SPIELE AUSWÄHLEN',
    'Отправить голос': 'Stimme abgeben', 'Выбери категорию': 'Kategorie wählen',
    'Отправить ответ': 'Antwort senden', 'Продолжить': 'Weiter', 'Пауза': 'Pause',
    'Пропустить этап': 'Phase überspringen', 'Ведущий': 'Spielleiter',
    'ИГРОКОВ': 'SPIELER', 'ГОТОВЫ': 'BEREIT', 'КОД КОМНАТЫ': 'RAUMCODE',
    'КОД ДЛЯ ПОДКЛЮЧЕНИЯ': 'BEITRITTSCODE', 'ИМЯ ВЕДУЩЕГО': 'HOST-NAME',
    'ТВОЙ НИКНЕЙМ': 'DEIN SPITZNAME', 'МАКСИМУМ ИГРОКОВ': 'MAX. SPIELER',
    'ВОЗРАСТНОЙ КОНТЕНТ': 'INHALTE AB 18', 'Мне исполнилось 18 лет': 'Ich bin mindestens 18 Jahre alt',
    'ТВОЯ КОМАНДА.': 'DEIN TEAM.', 'Смешные ответы': 'Lustige Antworten',
    'Нарисуй и угадай': 'Zeichnen und raten', 'Блеф-мастер': 'Bluffmeister',
    'Квиз-хаос': 'Quiz-Chaos', 'Что бы ты сделал?': 'Was würdest du tun?',
    'Битва реакции': 'Reaktionsduell'
  }
}
let active = 'ru'
function translateText(root, lang) {
  const dict = dictionaries[lang]
  if (!dict || !root) return
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes = []
  while (walker.nextNode()) nodes.push(walker.currentNode)
  nodes.forEach((node) => {
    let value = node.nodeValue
    Object.entries(dict).forEach(([from, to]) => { value = value.split(from).join(to) })
    if (value !== node.nodeValue) node.nodeValue = value
  })
  root.querySelectorAll('[placeholder]').forEach((el) => {
    const value = el.getAttribute('placeholder')
    if (dict[value]) el.setAttribute('placeholder', dict[value])
  })
  root.querySelectorAll('[aria-label]').forEach((el) => {
    const value = el.getAttribute('aria-label')
    if (dict[value]) el.setAttribute('aria-label', dict[value])
  })
}
function addSwitcher(root) {
  if (!root || document.querySelector('.language-switcher')) return
  const header = root.querySelector('.topbar')
  if (!header) return
  const select = document.createElement('label')
  select.className = 'language-switcher'
  select.innerHTML = '<span>ЯЗЫК / LANGUAGE</span><select aria-label="Выбрать язык"><option value="ru">🇷🇺 Русский</option><option value="en">🇬🇧 English</option><option value="de">🇩🇪 Deutsch</option></select>'
  const control = select.querySelector('select')
  control.value = active
  control.addEventListener('change', () => {
    active = control.value
    localStorage.setItem(KEY, active)
    document.documentElement.lang = active
    translateText(root, active)
  })
  header.appendChild(select)
}
export function initLanguageSwitcher(root) {
  active = localStorage.getItem(KEY) || 'ru'
  if (!['ru','en','de'].includes(active)) active = 'ru'
  document.documentElement.lang = active
  const refresh = () => {
    addSwitcher(root)
    if (active !== 'ru') translateText(root, active)
    const control = document.querySelector('.language-switcher select')
    if (control) control.value = active
  }
  const observer = new MutationObserver(refresh)
  observer.observe(root, { childList: true, subtree: true })
  refresh()
}
