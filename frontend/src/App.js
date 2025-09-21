import React, { useState, useEffect } from 'react';
import axios from 'axios';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import LoadingSpinner from './components/LoadingSpinner';
import './App.css';

const API_BASE_URL = 'http://localhost:5000/api';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // Загрузка пользователей
  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/users`);
      setUsers(response.data);
    } catch (err) {
      setError('Ошибка при загрузке пользователей: ' + (err.response?.data?.error || err.message));
    } finally {
      setLoading(false);
    }
  };

  // Создание пользователя
  const createUser = async (userData) => {
    try {
      setError(null);
      const response = await axios.post(`${API_BASE_URL}/users`, userData);
      setUsers([response.data, ...users]);
      setSuccess('Пользователь успешно создан!');
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Ошибка при создании пользователя: ' + (err.response?.data?.error || err.message));
    }
  };

  // Обновление пользователя
  const updateUser = async (id, userData) => {
    try {
      setError(null);
      const response = await axios.put(`${API_BASE_URL}/users/${id}`, userData);
      setUsers(users.map(user => user.id === id ? response.data : user));
      setSuccess('Пользователь успешно обновлен!');
      setEditingUser(null);
      setShowForm(false);
      setTimeout(() => setSuccess(null), 3000);
    } catch (err) {
      setError('Ошибка при обновлении пользователя: ' + (err.response?.data?.error || err.message));
    }
  };

  // Удаление пользователя
  const deleteUser = async (id) => {
    if (window.confirm('Вы уверены, что хотите удалить этого пользователя?')) {
      try {
        setError(null);
        await axios.delete(`${API_BASE_URL}/users/${id}`);
        setUsers(users.filter(user => user.id !== id));
        setSuccess('Пользователь успешно удален!');
        setTimeout(() => setSuccess(null), 3000);
      } catch (err) {
        setError('Ошибка при удалении пользователя: ' + (err.response?.data?.error || err.message));
      }
    }
  };

  // Обработка редактирования
  const handleEdit = (user) => {
    setEditingUser(user);
    setShowForm(true);
  };

  // Обработка отмены редактирования
  const handleCancel = () => {
    setEditingUser(null);
    setShowForm(false);
  };

  // Обработка отправки формы
  const handleSubmit = (userData) => {
    if (editingUser) {
      updateUser(editingUser.id, userData);
    } else {
      createUser(userData);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div className="App">
      <div className="container main-container">
        <div className="row">
          <div className="col-12">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="display-4 text-primary">
                <i className="bi bi-people-fill me-2"></i>
                Управление пользователями
              </h1>
              <button 
                className="btn btn-primary btn-lg"
                onClick={() => setShowForm(true)}
              >
                <i className="bi bi-plus-circle me-2"></i>
                Добавить пользователя
              </button>
            </div>

            {error && (
              <div className="alert alert-danger" role="alert">
                {error}
              </div>
            )}

            {success && (
              <div className="alert alert-success" role="alert">
                {success}
              </div>
            )}

            {showForm && (
              <div className="card mb-4">
                <div className="card-header">
                  <h5 className="mb-0">
                    {editingUser ? 'Редактировать пользователя' : 'Добавить нового пользователя'}
                  </h5>
                </div>
                <div className="card-body">
                  <UserForm
                    user={editingUser}
                    onSubmit={handleSubmit}
                    onCancel={handleCancel}
                  />
                </div>
              </div>
            )}

            {loading ? (
              <LoadingSpinner />
            ) : (
              <UserList
                users={users}
                onEdit={handleEdit}
                onDelete={deleteUser}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
