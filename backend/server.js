const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { 
  initDatabase, 
  getAllUsers, 
  getUserById, 
  createUser, 
  updateUser, 
  deleteUser 
} = require('./database');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Инициализация базы данных при запуске сервера
initDatabase().catch(console.error);

// Маршруты API

// Получить всех пользователей
app.get('/api/users', async (req, res) => {
  try {
    const users = await getAllUsers();
    res.json(users);
  } catch (error) {
    console.error('Ошибка при получении пользователей:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// Получить пользователя по ID
app.get('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const user = await getUserById(id);
    
    if (!user) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    
    res.json(user);
  } catch (error) {
    console.error('Ошибка при получении пользователя:', error);
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// Создать нового пользователя
app.post('/api/users', async (req, res) => {
  try {
    const { name, email, age } = req.body;
    
    // Простая валидация
    if (!name || !email) {
      return res.status(400).json({ error: 'Имя и email обязательны' });
    }
    
    const newUser = await createUser({ name, email, age });
    res.status(201).json(newUser);
  } catch (error) {
    console.error('Ошибка при создании пользователя:', error);
    
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
    }
    
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// Обновить пользователя
app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, age } = req.body;
    
    // Простая валидация
    if (!name || !email) {
      return res.status(400).json({ error: 'Имя и email обязательны' });
    }
    
    const updatedUser = await updateUser(id, { name, email, age });
    res.json(updatedUser);
  } catch (error) {
    console.error('Ошибка при обновлении пользователя:', error);
    
    if (error.message.includes('UNIQUE constraint failed')) {
      return res.status(400).json({ error: 'Пользователь с таким email уже существует' });
    }
    
    if (error.message === 'Пользователь не найден') {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// Удалить пользователя
app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await deleteUser(id);
    res.json({ message: 'Пользователь успешно удален' });
  } catch (error) {
    console.error('Ошибка при удалении пользователя:', error);
    
    if (error.message === 'Пользователь не найден') {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    
    res.status(500).json({ error: 'Внутренняя ошибка сервера' });
  }
});

// Базовый маршрут для проверки работы сервера
app.get('/api', (req, res) => {
  res.json({ message: 'API работает!' });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
  console.log(`API доступно по адресу: http://localhost:${PORT}/api`);
});
