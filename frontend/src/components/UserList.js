import React from 'react';

const UserList = ({ users, onEdit, onDelete }) => {
  if (users.length === 0) {
    return (
      <div className="empty-state">
        <i className="bi bi-people"></i>
        <h3>Пользователи не найдены</h3>
        <p>Добавьте первого пользователя, нажав кнопку "Добавить пользователя"</p>
      </div>
    );
  }

  return (
    <div className="row">
      {users.map(user => (
        <div key={user.id} className="col-md-6 col-lg-4 mb-3">
          <div className="card user-card h-100">
            <div className="card-body">
              <div className="row">
                <div className="col-3">
                  <div className="user-avatar">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                </div>
                <div className="col-9">
                  <div className="user-info">
                    <h5 className="card-title">{user.name}</h5>
                    <p className="card-text">
                      <i className="bi bi-envelope me-2"></i>
                      {user.email}
                    </p>
                    {user.age && (
                      <p className="card-text">
                        <i className="bi bi-calendar me-2"></i>
                        {user.age} лет
                      </p>
                    )}
                    <p className="card-text">
                      <small className="text-muted">
                        <i className="bi bi-clock me-1"></i>
                        Создан: {user.created_at ? new Date(user.created_at).toLocaleDateString('ru-RU') : 'Неизвестно'}
                      </small>
                    </p>
                    {user.updated_at && user.updated_at !== user.created_at && (
                      <p className="card-text">
                        <small className="text-muted">
                          <i className="bi bi-pencil me-1"></i>
                          Обновлен: {new Date(user.updated_at).toLocaleDateString('ru-RU')}
                        </small>
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <div className="user-actions">
                <button
                  className="btn btn-outline-primary btn-sm btn-action"
                  onClick={() => onEdit(user)}
                >
                  <i className="bi bi-pencil me-1"></i>
                  Редактировать
                </button>
                <button
                  className="btn btn-outline-danger btn-sm btn-action"
                  onClick={() => onDelete(user.id)}
                >
                  <i className="bi bi-trash me-1"></i>
                  Удалить
                </button>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserList;
