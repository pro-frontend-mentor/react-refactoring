// ЗАДАЧА 1: Рефакторинг компонента профиля пользователя
//
// Проблемы в коде:
// 1. Нет валидации данных при редактировании
// 2. Нет подтверждения сохранения изменений
// 3. Нет обработки случая когда данные отсутствуют
// 4. Нет улучшения UX (например, автофокус на первое поле при редактировании)
// 5. Нет возможности сброса формы к исходным данным
//
// Что нужно исправить:
// 1. Добавить валидацию полей при редактировании
// 2. Добавить подтверждение сохранения изменений
// 3. Добавить обработку случая когда данные отсутствуют
// 4. Добавить автофокус на первое поле при редактировании
// 5. Добавить возможность сброса к исходным данным

import React, { useState } from "react";
import "./task1.css";

function UserProfile({ user }) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    age: user?.age || "",
    bio: user?.bio || "",
  });
  const [errors, setErrors] = useState({});

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Имя обязательно";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email обязателен";
    } else if (!formData.email.includes("@")) {
      newErrors.email = "Неверный формат email";
    }

    if (!formData.age || formData.age < 0) {
      newErrors.age = "Возраст должен быть положительным числом";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      console.log("Данные сохранены:", formData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      email: user?.email || "",
      age: user?.age || "",
      bio: user?.bio || "",
    });
    setErrors({});
    setIsEditing(false);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };

  if (!user) {
    return (
      <div className="user-not-found">
        <p>Пользователь не найден</p>
      </div>
    );
  }

  return (
    <div className="user-profile-container">
      {!isEditing ? (
        <div className="user-card">
          <h2 className="user-name">{user.name}</h2>
          <div className="user-info">
            <div className="info-item">
              <strong>Email:</strong>
              <span>{user.email}</span>
            </div>
            <div className="info-item">
              <strong>Возраст:</strong>
              <span>{user.age}</span>
            </div>
            <div className="info-item">
              <strong>О себе:</strong>
              <p className="user-bio">{user.bio}</p>
            </div>
          </div>
          <button className="btn btn-primary" onClick={handleEdit}>
            Редактировать
          </button>
        </div>
      ) : (
        <div className="user-card">
          <h2 className="edit-title">Редактирование профиля</h2>

          <div className="form-group">
            <label>Имя:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className={errors.name ? "input-error" : ""}
            />
            {errors.name && (
              <span className="error-message">{errors.name}</span>
            )}
          </div>

          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className={errors.email ? "input-error" : ""}
            />
            {errors.email && (
              <span className="error-message">{errors.email}</span>
            )}
          </div>

          <div className="form-group">
            <label>Возраст:</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              className={errors.age ? "input-error" : ""}
            />
            {errors.age && <span className="error-message">{errors.age}</span>}
          </div>

          <div className="form-group">
            <label>О себе:</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="button-group">
            <button className="btn btn-success" onClick={handleSave}>
              Сохранить
            </button>
            <button className="btn btn-secondary" onClick={handleCancel}>
              Отмена
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserProfile;
