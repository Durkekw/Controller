const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Создаем подключение к базе данных SQLite
const dbPath = path.join(__dirname, 'database.sqlite');
const db = new sqlite3.Database(dbPath);

// Инициализация базы данных
const initDatabase = () => {
  return new Promise((resolve, reject) => {
    db.serialize(() => {
      // Создаем таблицу users
      db.run(`
        CREATE TABLE IF NOT EXISTS users (
          id INTEGER PRIMARY KEY AUTOINCREMENT,
          name TEXT NOT NULL,
          email TEXT UNIQUE NOT NULL,
          age INTEGER,
          created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
          updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
        )
      `, (err) => {
        if (err) {
          reject(err);
          return;
        }
        console.log('Таблица users создана');
      });

      // Вставляем тестовые данные, если таблица пуста
      db.get('SELECT COUNT(*) as count FROM users', (err, row) => {
        if (err) {
          reject(err);
          return;
        }

        if (row.count === 0) {
          const testUsers = [
            ['Иван Петров', 'ivan.petrov@example.com', 25],
            ['Мария Сидорова', 'maria.sidorova@example.com', 30],
            ['Алексей Козлов', 'alexey.kozlov@example.com', 28],
            ['Елена Васильева', 'elena.vasilieva@example.com', 35],
            ['Дмитрий Смирнов', 'dmitry.smirnov@example.com', 22]
          ];

          const stmt = db.prepare('INSERT INTO users (name, email, age) VALUES (?, ?, ?)');
          
          testUsers.forEach(user => {
            stmt.run(user);
          });
          
          stmt.finalize((err) => {
            if (err) {
              reject(err);
            } else {
              console.log('База данных инициализирована с тестовыми данными');
              resolve();
            }
          });
        } else {
          console.log('База данных уже инициализирована');
          resolve();
        }
      });
    });
  });
};

// Функция для получения всех пользователей
const getAllUsers = () => {
  return new Promise((resolve, reject) => {
    db.all('SELECT * FROM users ORDER BY created_at DESC', (err, rows) => {
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
};

// Функция для получения пользователя по ID
const getUserById = (id) => {
  return new Promise((resolve, reject) => {
    db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
};

// Функция для создания нового пользователя
const createUser = (userData) => {
  return new Promise((resolve, reject) => {
    const { name, email, age } = userData;
    db.run(
      'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
      [name, email, age],
      function(err) {
        if (err) {
          reject(err);
        } else {
          // Получаем созданную запись из базы данных
          db.get('SELECT * FROM users WHERE id = ?', [this.lastID], (err, row) => {
            if (err) {
              reject(err);
            } else {
              resolve(row);
            }
          });
        }
      }
    );
  });
};

// Функция для обновления пользователя
const updateUser = (id, userData) => {
  return new Promise((resolve, reject) => {
    const { name, email, age } = userData;
    db.run(
      'UPDATE users SET name = ?, email = ?, age = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      [name, email, age, id],
      function(err) {
        if (err) {
          reject(err);
        } else {
          if (this.changes > 0) {
            // Получаем обновленную запись из базы данных
            db.get('SELECT * FROM users WHERE id = ?', [id], (err, row) => {
              if (err) {
                reject(err);
              } else {
                resolve(row);
              }
            });
          } else {
            reject(new Error('Пользователь не найден'));
          }
        }
      }
    );
  });
};

// Функция для удаления пользователя
const deleteUser = (id) => {
  return new Promise((resolve, reject) => {
    db.run('DELETE FROM users WHERE id = ?', [id], function(err) {
      if (err) {
        reject(err);
      } else {
        if (this.changes > 0) {
          resolve({ message: 'Пользователь успешно удален' });
        } else {
          reject(new Error('Пользователь не найден'));
        }
      }
    });
  });
};

module.exports = {
  initDatabase,
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
  db
};
