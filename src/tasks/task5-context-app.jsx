// Рефакторинг приложения с контекстом
//
// Что нужно исправить:
// 1. Исправить бесконечный цикл useEffect
//    - Убрать dispatch из зависимостей useEffect
//    - Использовать useCallback для стабилизации dispatch
//    - Добавить проверку на размонтирование компонента
//    - Использовать useRef для отслеживания состояния компонента
//
// 2. Добавить обработку ошибок в контексте
//    - Создать централизованную обработку ошибок
//    - Добавить типы ошибок (сеть, сервер, валидация)
//    - Показывать понятные сообщения об ошибках
//    - Добавить возможность повторной попытки
//
// 3. Добавить состояние загрузки в контексте
//    - Централизовать состояние загрузки
//    - Добавить типы загрузки (начальная, обновление, фоновое)
//    - Показывать прогресс загрузки
//    - Блокировать интерфейс во время загрузки
//
// 4. Использовать useCallback для оптимизации
//    - Мемоизировать функции-обработчики событий
//    - Стабилизировать функции для предотвращения ререндеров
//    - Добавить зависимости для useCallback
//    - Оптимизировать передачу функций в дочерние компоненты
//
// 5. Добавить обработку ошибок загрузки
//    - Обрабатывать HTTP ошибки (404, 500, etc.)
//    - Показывать пользователю понятные сообщения
//    - Добавить логирование ошибок для отладки
//    - Предоставить варианты решения проблем
//
//
// 6. Добавить мемоизацию значений контекста
//    - Использовать useMemo для вычисляемых значений
//    - Мемоизировать объекты контекста
//    - Оптимизировать передачу данных в дочерние компоненты
//    - Предотвратить ненужные ререндеры
//
// 7. Добавить кэширование данных пользователя
//     - Сохранять данные в localStorage
//     - Устанавливать время жизни кэша
//     - Показывать кэшированные данные при загрузке
//     - Обновлять кэш при изменении данных
//
// 8. Добавить обработку таймаутов запросов
//     - Устанавливать таймауты для fetch запросов
//     - Показывать сообщение о превышении времени ожидания
//     - Добавить возможность повторной попытки
//     - Логировать медленные запросы
//
// 9. Оптимизировать рендеринг списков
//     - Использовать React.memo для компонентов списка
//     - Добавить виртуализацию для больших списков
//     - Оптимизировать ключи для элементов списка
//     - Предотвратить ненужные ререндеры элементов
//

import React, { createContext, useContext, useReducer, useEffect } from "react";
import "./task6.css";

const AppContext = createContext();

const initialState = {
  user: null,
  theme: "light",
  notifications: [],
  isLoading: false,
  error: null,
};

// TODO: Разделить редьюсер на более мелкие части
// Проблема: монолитный редьюсер - все действия в одном месте
function appReducer(state, action) {
  switch (action.type) {
    case "SET_USER":
      return { ...state, user: action.payload };
    case "SET_THEME":
      return { ...state, theme: action.payload };
    case "ADD_NOTIFICATION":
      return {
        ...state,
        notifications: [...state.notifications, action.payload],
      };
    case "REMOVE_NOTIFICATION":
      return {
        ...state,
        notifications: state.notifications.filter(
          (n) => n.id !== action.payload
        ),
      };
    case "SET_LOADING":
      return { ...state, isLoading: action.payload };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    default:
      return state;
  }
}

function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme) {
      dispatch({ type: "SET_THEME", payload: savedTheme });
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("theme", state.theme);
  }, [state.theme]);

  const value = {
    ...state,
    dispatch,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within AppProvider");
  }
  return context;
}

function Header() {
  const { user, theme, dispatch } = useApp();

  const toggleTheme = () => {
    dispatch({
      type: "SET_THEME",
      payload: theme === "light" ? "dark" : "light",
    });
  };

  return (
    <header className={`app-header ${theme}`}>
      <div className="header-content">
        <h1 className="app-title">Моё приложение</h1>

        <div className="header-controls">
          {user && (
            <div className="user-info">
              <div className="user-avatar">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <span>Привет, {user.name}!</span>
            </div>
          )}

          <button onClick={toggleTheme} className="theme-toggle">
            {theme === "light" ? "🌙" : "☀️"}
          </button>
        </div>
      </div>
    </header>
  );
}

function NotificationList() {
  const { notifications, dispatch } = useApp();

  const removeNotification = (id) => {
    dispatch({ type: "REMOVE_NOTIFICATION", payload: id });
  };

  const clearAll = () => {
    notifications.forEach((notification) => {
      dispatch({ type: "REMOVE_NOTIFICATION", payload: notification.id });
    });
  };

  if (notifications.length === 0) {
    return (
      <div className="notifications-panel">
        <div className="notifications-header">
          <h3 className="notifications-title">Уведомления</h3>
        </div>
        <div className="notifications-list">
          <div className="empty-state">
            <div className="empty-icon">🔔</div>
            <div className="empty-title">Нет уведомлений</div>
            <div className="empty-message">
              Новые уведомления появятся здесь
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="notifications-panel">
      <div className="notifications-header">
        <h3 className="notifications-title">Уведомления</h3>
        <button onClick={clearAll} className="clear-btn">
          Очистить все
        </button>
      </div>
      <div className="notifications-list">
        {notifications.map((notification) => (
          <div key={notification.id} className="notification-item">
            <div className="notification-header">
              <span className="notification-title">{notification.title}</span>
              <button
                onClick={() => removeNotification(notification.id)}
                className="remove-notification"
              >
                ×
              </button>
            </div>
            <div className="notification-message">{notification.message}</div>
            <div className="notification-time">{notification.time}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UserProfile() {
  const { user, dispatch, isLoading, error } = useApp();

  useEffect(() => {
    if (!user) {
      dispatch({ type: "SET_LOADING", payload: true });
      dispatch({ type: "SET_ERROR", payload: null });

      fetch("https://jsonplaceholder.typicode.com/users/1")
        .then((res) => {
          if (!res.ok) {
            throw new Error("Ошибка загрузки пользователя");
          }
          return res.json();
        })
        .then((data) => {
          dispatch({ type: "SET_USER", payload: data });
          dispatch({ type: "SET_LOADING", payload: false });
        })
        .catch((error) => {
          dispatch({ type: "SET_ERROR", payload: error.message });
          dispatch({ type: "SET_LOADING", payload: false });
        });
    }
  }, [user, dispatch]);

  const addNotification = () => {
    const newNotification = {
      id: Date.now(),
      title: "Новое уведомление",
      message: "Это тестовое уведомление",
      time: new Date().toLocaleTimeString(),
    };
    dispatch({ type: "ADD_NOTIFICATION", payload: newNotification });
  };

  if (isLoading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <div>Загрузка профиля пользователя...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-title">Ошибка загрузки профиля</div>
        <div className="error-message">{error}</div>
        <button className="retry-btn" onClick={() => window.location.reload()}>
          Попробовать снова
        </button>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="loading-container">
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
          <button className="btn btn-primary" onClick={addNotification}>
            Добавить уведомление
          </button>
          <button
            className="btn btn-secondary"
            onClick={() => console.log("Редактировать профиль")}
          >
            Редактировать
          </button>
        </div>
      </div>
    </div>
  );
}

function ContextApp() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

function AppContent() {
  const { theme } = useApp();

  return (
    <div className={`context-app ${theme}`}>
      <Header />
      <div className="main-content">
        <UserProfile />
        <NotificationList />
      </div>
    </div>
  );
}

export default ContextApp;
