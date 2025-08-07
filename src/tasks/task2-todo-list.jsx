// ЗАДАЧА 2: Рефакторинг приложения управления задачами
//
// Что нужно исправить:
// 1. Добавить выбор категории при создании задачи
//    - Пользователь должен иметь возможность выбрать категорию при создании задачи
//    - Доступные категории: работа, личное, учеба
//    - По умолчанию должна выбираться категория "личное"
//
// 2. Исправить фильтрацию и поиск
//    - Фильтр по категории должен показывать только задачи выбранной категории
//    - Фильтр по статусу должен разделять активные и выполненные задачи
//    - Поиск должен находить задачи по введенному тексту
//
// 3. Исправить сортировку задач
//    - Сортировка по дате должна показывать новые задачи первыми
//    - Сортировка по приоритету должна показывать высокий приоритет первым
//    - Сортировка по статусу должна группировать задачи по состоянию
//
// 4. Исправить статистику
//    - Статистика должна показывать общее количество задач
//    - Должен быть отдельный счетчик выполненных задач
//    - Должен быть отдельный счетчик активных задач
//
// 5. Добавить возможность редактирования задач
//    - Пользователь должен иметь возможность изменить текст задачи
//    - Должна быть возможность изменить категорию и приоритет задачи
//    - Редактирование должно происходить прямо в списке задач
//
// 6. Добавить выбор приоритета при создании задачи
//    - Пользователь должен иметь возможность выбрать приоритет при создании задачи
//    - Доступные приоритеты: низкий, средний, высокий
//    - По умолчанию должен выбираться приоритет "средний"
//
// 7. Добавить дедлайны
//    - Пользователь должен иметь возможность установить дедлайн для задачи
//    - Дедлайн должен отображаться в списке задач
//    - Просроченные задачи должны выделяться визуально
//
// 8. Добавить подтверждение удаления
//    - При попытке удаления задачи должно появляться предупреждение
//    - Задача должна удаляться только после подтверждения пользователем
//    - Пользователь должен иметь возможность отменить удаление
//
// 9. Добавить обработку пустого состояния
//    - Когда нет задач, должно отображаться информативное сообщение
//    - Пустое состояние должно мотивировать пользователя создать первую задачу
//
// 10. Добавить валидацию при добавлении задач
//     - Нельзя создавать задачи с пустым текстом
//     - Текст задачи должен содержать минимум 3 символа
//     - При ошибке валидации пользователь должен видеть понятное сообщение

import React, { useState } from "react";
import "./task2.css";

function TodoApp() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("все");
  const [selectedStatus, setSelectedStatus] = useState("все");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("date");

  const categories = ["работа", "личное", "учеба"];
  const statuses = ["все", "активные", "выполненные"];

  function addTodo() {
    if (input.trim()) {
      const newTodo = {
        id: Date.now(),
        text: input,
        completed: false,
        category: "личное",
        priority: "средний",
        deadline: null,
        createdAt: new Date(),
      };
      setTodos([...todos, newTodo]);
      setInput("");
    }
  }

  function removeTodo(id) {
    // Задачи удаляются без подтверждения
    const newTodos = todos.filter((todo) => todo.id !== id);
    setTodos(newTodos);
  }

  function toggleTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  // Фильтрация не работает - все задачи показываются
  const filteredTodos = todos.filter((todo) => {
    return true;
  });

  // Сортировка не работает - задачи отображаются в исходном порядке
  const sortedTodos = [...filteredTodos].sort((a, b) => {
    return 0;
  });

  const stats = {
    total: todos.length,
    completed: todos.filter((todo) => todo.completed).length,
    active: todos.filter((todo) => !todo.completed).length,
  };

  return (
    <div className="todo-app">
      <h1 className="app-title">Управление задачами</h1>

      {/* Статистика */}
      <div className="stats-container">
        <div className="stats-grid">
          <div className="stat-item">
            <div className="stat-number">{stats.total}</div>
            <div className="stat-label">Всего</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.completed}</div>
            <div className="stat-label">Выполнено</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">{stats.active}</div>
            <div className="stat-label">Активных</div>
          </div>
        </div>
      </div>

      {/* Добавление задачи */}
      <div className="add-task-container">
        <div className="add-task-form">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Новая задача"
            className="task-input"
            onKeyPress={(e) => e.key === "Enter" && addTodo()}
          />

          {/* Выбор категории не реализован */}
          {/* Выбор приоритета не реализован */}

          <button onClick={addTodo} className="btn btn-primary">
            Добавить
          </button>
        </div>
      </div>

      {/* Фильтры - функциональность не реализована */}
      <div className="filters-container">
        <div className="filters-grid">
          <div className="filter-group">
            <label className="filter-label">Категория:</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="filter-select"
            >
              <option value="все">Все категории</option>
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Статус:</label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="filter-select"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label className="filter-label">Поиск:</label>
            <input
              type="text"
              placeholder="Поиск..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="filter-group">
            <label className="filter-label">Сортировка:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="filter-select"
            >
              <option value="date">По дате</option>
              <option value="priority">По приоритету</option>
              <option value="status">По статусу</option>
            </select>
          </div>
        </div>
      </div>

      {/* Список задач */}
      <div className="tasks-container">
        {sortedTodos.length === 0 ? (
          <div className="empty-state">Задачи не найдены</div>
        ) : (
          <ul className="tasks-list">
            {sortedTodos.map((todo) => (
              <li
                key={todo.id}
                className={`task-item ${todo.completed ? "completed" : ""}`}
              >
                <input
                  type="checkbox"
                  checked={todo.completed}
                  onChange={() => toggleTodo(todo.id)}
                  className="task-checkbox"
                />
                <div className="task-content">
                  <div className="task-text">{todo.text}</div>
                  <div className="task-meta">
                    <span className="task-category">
                      Категория: {todo.category}
                    </span>
                    <span className="task-priority">
                      Приоритет: {todo.priority}
                    </span>
                    {/* Отображение дедлайна не реализовано */}
                  </div>
                </div>
                {/* Кнопка редактирования не реализована */}
                <button
                  onClick={() => removeTodo(todo.id)}
                  className="btn btn-danger"
                >
                  Удалить
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default TodoApp;
