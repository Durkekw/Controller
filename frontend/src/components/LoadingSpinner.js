import React from 'react';

const LoadingSpinner = () => {
  return (
    <div className="loading-spinner">
      <div className="text-center">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Загрузка...</span>
        </div>
        <p className="mt-3 text-muted">Загрузка пользователей...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;
