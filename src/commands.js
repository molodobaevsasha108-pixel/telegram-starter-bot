
const schedule = {
  monday: [
    ["Алгебра", "09:05", "09:50"],
    ["Английский язык", "10:00", "10:45"],
    ["Литература", "11:00", "11:45"],
    ["Казахский язык", "11:55", "12:40"],
    ["Биология", "12:55", "13:40"],
    ["Физкультура", "13:45", "14:30"],
    ["ЛП, ЗП", "14:35", "15:20"]
  ],
  normal: [
    ["Труд", "08:30", "09:15"],
    ["Русский язык", "09:25", "10:10"],
    ["Геометрия", "10:25", "11:10"],
    ["История ВС.", "11:20", "12:05"],
    ["Физика", "12:20", "13:05"],
    ["География", "13:10", "13:55"],
    ["Информатика", "14:00", "14:45"]
  ]
};

const subjects = {
  0: schedule.monday,
  1: schedule.normal,
  2: [
    ["Химия", "08:30", "09:15"],
    ["Литература", "09:25", "10:10"],
    ["История Казахстана", "10:25", "11:10"],
    ["Алгебра", "11:20", "12:05"],
    ["Казахский язык", "12:20", "13:05"],
    ["Биология", "13:10", "13:55"]
  ],
  3: [
    ["Казахский язык", "08:30", "09:15"],
    ["Химия", "09:25", "10:10"],
    ["Физика", "10:25", "11:10"],
    ["Русский язык", "11:20", "12:05"],
    ["Геометрия", "12:20", "13:05"],
    ["Физкультура", "13:10", "13:55"],
    ["Английский язык", "14:00", "14:45"]
  ],
  4: [
    ["История Казахстана", "08:30", "09:15"],
    ["Английский язык", "09:25", "10:10"],
    ["Алгебра", "10:25", "11:10"],
    ["Физкультура", "11:20", "12:05"],
    ["Литература", "12:20", "13:05"],
    ["География", "13:10", "13:55"],
    ["Казахский язык", "14:00", "14:45"]
  ]
};

const days = [
  "Понедельник", "Вторник", "Среда",
  "Четверг", "Пятница", "Суббота", "Воскресенье"
];

function getStatus() {
  const now = new Date(
    new Date().toLocaleString("en-US", {
      timeZone: "Asia/Almaty"
    })
  );

  const day = now.getDay();
  if (day === 0 || day === 6) return "🏖 Сегодня выходной!";

  const lessons = subjects[day - 1];
  if (!lessons) return "Уроков нет.";

  const current = now.getHours() * 60 + now.getMinutes();

  for (let i = 0; i < lessons.length; i++) {
    const [name, start, end] = lessons[i];
    const toMinutes = t => {
      const [h, m] = t.split(":").map(Number);
      return h * 60 + m;
    };

    const s = toMinutes(start);
    const e = toMinutes(end);

    if (current >= s && current < e) {
      return `🔔 Сейчас идёт урок: ${name}\n⏳ До конца: ${e - current} мин.`;
    }

    if (current < s) {
      return `⏰ Следующий урок: ${name}\nНачнётся через ${s - current} мин.`;
    }
  }

  return "✅ Уроки закончились!";
}

function getToday() {
  const now = new Date(
    new Date().toLocaleString("en-US", {
      timeZone: "Asia/Almaty"
    })
  );
  const day = now.getDay();

  if (day === 0 || day === 6) return "🏖 Сегодня выходной!";

  const lessons = subjects[day - 1];
  if (!lessons) return "Расписание не найдено.";

  let result = `📅 ${days[day - 1]}\n\n`;

  lessons.forEach((lesson, i) => {
    result += `${i + 1}. ${lesson[0]} — ${lesson[1]}–${lesson[2]}\n`;
  });

  return result + "\n" + getStatus();
}

module.exports = { getToday, getStatus };
