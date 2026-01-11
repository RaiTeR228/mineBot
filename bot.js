const mineflayer = require('mineflayer');

// Конфигурация ботов (теперь массив аккаунтов)
const accounts = [
  {
    username: 'Crip44', // Логин первого бота
    password: '123qwe', // Пароль первого бота
    host: 'play.minefort.ru', // Адрес сервера
    port: 28000, // Порт сервера
    version: '1.19.4' // Версия Minecraft
  },
  {
    username: 'vanek', // Логин второго бота
    password: '123qwe', // Пароль второго бота
    host: 'play.minefort.ru',
    port: 28000,
    version: '1.19.4'
  },
  // Добавьте столько аккаунтов, сколько нужно:
  // { username: 'Bot3', password: 'пароль3', ... }
];

// Функция для создания бота
function createBot(account) {
  const bot = mineflayer.createBot({
    host: account.host,
    port: account.port,
    username: account.username,
    version: account.version
  });

  // Событие при успешном подключении
  bot.on('login', () => {
    console.log(`Бот ${bot.username} подключился к серверу.`);
  });

  // Событие при получении сообщения в чате
  bot.on('message', (message) => {
    const text = message.toString();
    console.log(`Сообщение от сервера для ${bot.username}: ${text}`);

    // Если сервер требует регистрации
    if (text.includes('/register') || text.includes('Зарегистрируйтесь')) {
      bot.chat(`/register ${account.password} ${account.password}`);
      console.log(`Бот ${bot.username} зарегистрирован.`);
    }

    // Если сервер требует входа
    if (text.includes('/login') || text.includes('Войдите')) {
      bot.chat(`/login ${account.password}`);
      console.log(`Бот ${bot.username} вошел в аккаунт.`);
    }
  });

  // Событие при ошибке
  bot.on('error', (err) => {
    console.error(`Ошибка у бота ${bot.username}:`, err);
  });

  // Событие при отключении
  bot.on('end', () => {
    console.log(`Бот ${bot.username} отключился. Переподключение через 5 секунд...`);
    setTimeout(() => createBot(account), 5000); // Переподключаемся через 5 секунд
  });
}

// Запуск всех ботов
accounts.forEach(account => {
  createBot(account);
});

console.log(`Запущено ${accounts.length} ботов.`);