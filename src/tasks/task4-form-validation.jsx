// ЗАДАЧА 4: Рефакторинг формы с валидацией
// Что нужно исправить:
// 1. Вынести валидацию в отдельную функцию
//    - Создать функцию validateField для валидации отдельных полей
//    - Создать функцию validateForm для валидации всей формы
//    - Добавить правила валидации для каждого типа поля
//    - Сделать валидацию переиспользуемой для других форм
//
// 2. Добавить debounce для валидации email
//    - Использовать useCallback и setTimeout для debounce
//    - Валидировать email только после остановки ввода на 500ms
//    - Показывать состояние "проверка" во время валидации
//    - Кэшировать результаты валидации email
//
// 3. Добавить индикатор силы пароля
//    - Создать компонент PasswordStrengthIndicator
//    - Показывать уровень сложности пароля (слабый/средний/сильный)
//    - Использовать цветовую индикацию для разных уровней
//    - Добавить требования к паролю (буквы, цифры, символы)
//
// 4. Добавить валидацию в реальном времени
//    - Валидировать поля при изменении значения
//    - Показывать ошибки сразу после ввода
//    - Убирать ошибки при исправлении поля
//    - Добавить валидацию при потере фокуса (onBlur)
//
// 5. Добавить состояние "отправка" формы
//    - Блокировать форму во время отправки
//    - Показывать спиннер в кнопке отправки
//    - Отключать все поля ввода во время отправки
//    - Предотвращать повторную отправку формы
//
//
// 6. Добавить подтверждение успешной отправки
//    - Показывать уведомление об успешной регистрации
//    - Очищать форму после успешной отправки
//    - Перенаправлять пользователя на страницу входа
//    - Сохранять данные в localStorage для автозаполнения
//
//
// 7. Добавить проверку минимальной длины имени
//    - Требовать минимум 2 символа для имени
//    - Проверять наличие пробелов в имени
//    - Валидировать специальные символы в имени
//    - Добавить максимальную длину имени (50 символов)
//
//
// 8. Добавить очистку формы после отправки
//     - Сбрасывать все поля формы после успешной отправки
//     - Очищать все ошибки валидации
//     - Сбрасывать состояние отправки
//     - Показывать сообщение об успешной очистке
//

import React, { useState } from "react";
import "./task4.css";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    if (!formData.name) {
      newErrors.name = "Имя обязательно";
    }

    if (!formData.email) {
      newErrors.email = "Email обязателен";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Неверный формат email";
    }

    if (formData.password.length < 6) {
      newErrors.password = "Пароль должен быть не менее 6 символов";
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Пароли не совпадают";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setIsSubmitting(true);
      // Имитация отправки на сервер
      setTimeout(() => {
        console.log("Форма отправлена:", formData);
        setIsSubmitting(false);
        alert("Регистрация успешно завершена!");
      }, 2000);
    }
  };

  return (
    <div className="registration-container">
      <h2 className="registration-title">Регистрация</h2>

      <form onSubmit={handleSubmit} className="registration-form">
        <div className="form-group">
          <label className="form-label">Имя:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={`form-input ${errors.name ? "error" : ""}`}
            placeholder="Введите ваше имя"
          />
          {errors.name && <span className="error-message">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label className="form-label">Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={`form-input ${errors.email ? "error" : ""}`}
            placeholder="Введите ваш email"
          />
          {errors.email && (
            <span className="error-message">{errors.email}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Пароль:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className={`form-input ${errors.password ? "error" : ""}`}
            placeholder="Введите пароль"
          />
          {errors.password && (
            <span className="error-message">{errors.password}</span>
          )}
        </div>

        <div className="form-group">
          <label className="form-label">Подтвердите пароль:</label>
          <input
            type="password"
            name="confirmPassword"
            value={formData.confirmPassword}
            onChange={handleChange}
            className={`form-input ${errors.confirmPassword ? "error" : ""}`}
            placeholder="Повторите пароль"
          />
          {errors.confirmPassword && (
            <span className="error-message">{errors.confirmPassword}</span>
          )}
        </div>

        <button
          type="submit"
          className={`submit-btn ${isSubmitting ? "loading" : ""}`}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Отправка..." : "Зарегистрироваться"}
        </button>
      </form>
    </div>
  );
}

export default RegistrationForm;
