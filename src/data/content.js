export const QUIZ_QUESTIONS = [
  { id: 1, q: "Тебе нравится работать над внешним видом сайта?", options: [{ t: "Да, люблю дизайн и эстетику", type: "frontend" }, { t: "Нет, мне ближе логика данных", type: "backend" }] },
  { id: 2, q: "Важна ли тебе возможность сразу видеть результат своего кода?", options: [{ t: "Да, это мотивирует", type: "frontend" }, { t: "Нет, готов работать с невидимыми процессами", type: "backend" }] },
  { id: 3, q: "Как ты относишься к поиску ошибок в чужом тексте/коде?", options: [{ t: "Обожаю находить несоответствия", type: "qa" }, { t: "Лучше я сам буду создавать что-то новое", type: "frontend" }] },
  { id: 4, q: "Интересует ли тебя разработка мобильных приложений для iPhone/Android?", options: [{ t: "Да, это круто", type: "mobile" }, { t: "Веб-сайты перспективнее", type: "frontend" }] },
  { id: 5, q: "Насколько ты усидчив при работе с цифрами и статистикой?", options: [{ t: "Очень усидчив, люблю анализ", type: "data" }, { t: "Предпочитаю творческие задачи", type: "frontend" }] },
  { id: 6, q: "Хотел бы ты работать в компаниях типа Wargaming над логикой танков?", options: [{ t: "Да, это мечта", type: "backend" }, { t: "Нет, хочу делать интерфейсы как в Viber", type: "frontend" }] },
  { id: 7, q: "Важно ли для тебя знать, как устроена безопасность данных?", options: [{ t: "Да, это приоритет", type: "backend" }, { t: "Не особо задумывался", type: "qa" }] },
  { id: 8, q: "Что выберешь: рисовать иконку или настраивать сервер?", options: [{ t: "Рисовать иконку", type: "frontend" }, { t: "Настраивать сервер", type: "backend" }] }
];

export const ACADEMY_DATA = {
  js: {
    title: "JavaScript (Frontend)",
    lessons: [
      { id: 1, title: "Что такое JS?", content: "JavaScript — язык, который оживляет страницы. Без него кнопки не нажимаются, а формы не отправляются." },
      { id: 2, title: "Переменные let и const", content: "let используется для значений, которые меняются. const — для констант. Например: const country = 'Беларусь';" },
      { id: 3, title: "Типы данных", content: "Основные: String (текст), Number (числа), Boolean (true/false) и Objects." },
      { id: 4, title: "Функции", content: "Функция — это набор инструкций. function hello() { alert('Привет из ПВТ!'); }" },
      { id: 5, title: "DOM-дерево", content: "JS может менять HTML в реальном времени. Это и есть магия Frontend." }
    ]
  },
  python: {
    title: "Python (Backend/Data)",
    lessons: [
      { id: 1, title: "Введение в Python", content: "Python — самый популярный язык для обучения. Он лаконичен и мощен." },
      { id: 2, title: "Отступы — это важно", content: "В отличие от других языков, в Python логика блоков строится на отступах (пробелах)." },
      { id: 3, title: "Списки (Lists)", content: "Списки позволяют хранить коллекции данных: cities = ['Minsk', 'Gomel', 'Brest']" },
      { id: 4, title: "Цикл for", content: "Используется для перебора элементов. Легко пройтись по всем вакансиям на rabota.by." }
    ]
  },
  java: {
    title: "Java (Enterprise)",
    lessons: [
      { id: 1, title: "Почему Java?", content: "Java — стандарт для банков (Приорбанк, Беларусбанк) и крупных систем." },
      { id: 2, title: "Классы и Объекты", content: "Java — объектно-ориентированный язык. Все строится вокруг объектов." },
      { id: 3, title: "Строгая типизация", content: "Вы должны сразу сказать, что в переменной будет число или строка. Ошибок будет меньше." }
    ]
  }
};

export const PROFESSION_ROADMAPS = {
  frontend: {
    title: "Frontend Developer",
    desc: "Создает интерфейсы сайтов.",
    uni: "БГУИР (ФКСИС), БГУ (ФПМИ)",
    steps: ["HTML5 & CSS3", "JavaScript ES6+", "React.js / Vue.js", "Git & GitHub", "Английский (B1+)"]
  },
  backend: {
    title: "Backend Developer",
    desc: "Работает с серверами и базами данных.",
    uni: "БГУИР (ФИТУ), БНТУ (ФИТР)",
    steps: ["Node.js / Python / Java", "SQL (PostgreSQL)", "Docker", "API (REST/GraphQL)", "Linux"]
  },
  qa: {
    title: "QA Engineer (Тестировщик)",
    desc: "Проверяет качество ПО.",
    uni: "Курсы IT-Academy, БГУ",
    steps: ["Методологии тестирования", "Bug Tracking (Jira)", "SQL Basics", "Selenium (для Automation)"]
  }
};