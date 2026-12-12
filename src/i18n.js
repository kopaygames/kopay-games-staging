const KEY = 'kopay-games-language'
const dictionaries = {
  en: {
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
