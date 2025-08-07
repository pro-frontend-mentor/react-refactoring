// ЗАДАЧА 3: Оптимизация компонента с модальным окном
//
// Проблемы в коде:
// 1. Нет обработки ошибок для fetch
// 2. Нет состояния загрузки
// 3. Нет cleanup для useEffect
// 4. Нет обработки случая когда данные не загружены
// 5. Модальное окно не закрывается по клику вне его
// 6. Нет обработки клавиши Escape
//
// Что нужно исправить:
// 1. Добавить обработку ошибок для fetch
//    - Обрабатывать ошибки сети при загрузке данных пользователя
//    - Показывать понятные сообщения об ошибках пользователю
//    - Добавить возможность повторной попытки загрузки
//
// 2. Добавить состояние загрузки
//    - Показывать индикатор загрузки во время fetch запроса
//    - Блокировать взаимодействие с интерфейсом во время загрузки
//    - Отображать прогресс загрузки данных
//
//
// 3. Добавить cleanup для useEffect
//    - Отменять fetch запросы при размонтировании компонента
//    - Очищать таймеры и подписки при размонтировании
//    - Предотвращать утечки памяти
//
// 4. Добавить обработку клавиши Escape
//    - Закрывать модальное окно при нажатии клавиши Escape
//    - Обрабатывать событие keydown на уровне документа
//    - Убедиться, что обработчик работает только когда модальное окно открыто
//
// 6. Добавить закрытие по клику вне модального окна
//    - Закрывать модальное окно при клике на overlay
//    - Не закрывать модальное окно при клике на его содержимое
//    - Добавить визуальную обратную связь при наведении на overlay
//
// 7. Добавить focus trap для модального окна
//    - Удерживать фокус внутри модального окна при навигации с клавиатуры
//    - Возвращать фокус к элементу, который открыл модальное окно
//    - Обеспечить циклическую навигацию по элементам внутри модального окна

import React, { useState, useEffect } from "react";
import "./task3.css";

function Modal({ isOpen, onClose, children }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        {children}
        <button onClick={onClose} className="modal-close-btn">
          ✕
        </button>
      </div>
    </div>
  );
}

function UserProfileWithModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch("https://jsonplaceholder.typicode.com/users/1")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Ошибка загрузки данных");
        }
        return res.json();
      })
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loading">
        <div className="loading-title">Загрузка данных пользователя...</div>
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <div className="error-title">Ошибка загрузки данных</div>
        <div className="error-message">{error}</div>
        <button className="retry-btn" onClick={() => window.location.reload()}>
          Попробовать снова
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="loading">
        <div className="loading-title">Пользователь не найден</div>
      </div>
    );
  }

  return (
    <div className="user-profile">
      <div className="profile-header">
        <h2 className="profile-title">Профиль пользователя</h2>
        <p className="profile-subtitle">Информация о пользователе</p>
      </div>

      <div className="profile-card">
        <div className="profile-info">
          <div className="info-item">
            <span className="info-label">Имя:</span>
            <span className="info-value">{user.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Email:</span>
            <span className="info-value">{user.email}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Телефон:</span>
            <span className="info-value">{user.phone}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Веб-сайт:</span>
            <span className="info-value">{user.website}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Компания:</span>
            <span className="info-value">{user.company.name}</span>
          </div>
          <div className="info-item">
            <span className="info-label">Адрес:</span>
            <span className="info-value">
              {user.address.street}, {user.address.city}
            </span>
          </div>
        </div>

        <div className="profile-actions">
          <button
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            Открыть детали
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => console.log("Редактировать профиль")}
          >
            Редактировать
          </button>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)}>
        <h3>Детальная информация</h3>
        <div className="info-item">
          <span className="info-label">Имя:</span>
          <span className="info-value">{user.name}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email:</span>
          <span className="info-value">{user.email}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Телефон:</span>
          <span className="info-value">{user.phone}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Веб-сайт:</span>
          <span className="info-value">{user.website}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Компания:</span>
          <span className="info-value">{user.company.name}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Адрес:</span>
          <div className="info-value">
            {user.address.street}, {user.address.suite}, {user.address.city},{" "}
            {user.address.zipcode}
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default UserProfileWithModal;
