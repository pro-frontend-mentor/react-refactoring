import React, { useState } from "react";
import UserProfile from "./tasks/task1-user-card.jsx";
import TodoApp from "./tasks/task2-todo-list.jsx";
import UserProfileWithModal from "./tasks/task3-modal-component.jsx";
import RegistrationForm from "./tasks/task4-form-validation.jsx";
import ContextApp from "./tasks/task6-context-app.jsx";

function App() {
  const [currentTask, setCurrentTask] = useState(1);

  const tasks = [
    {
      id: 1,
      component: (
        <UserProfile
          user={{
            name: "Иван Иванов",
            email: "ivan@example.com",
            age: 25,
            bio: "Frontend разработчик",
          }}
        />
      ),
    },
    { id: 2, component: <TodoApp /> },
    { id: 3, component: <UserProfileWithModal /> },
    { id: 4, component: <RegistrationForm /> },
    { id: 5, component: <ContextApp /> },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#f5f5f5",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          padding: "20px",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#333",
            marginBottom: "30px",
            fontSize: "2.5rem",
            fontWeight: "bold",
          }}
        >
          React Refactoring Tasks
        </h1>

        <div
          style={{
            marginBottom: "30px",
            backgroundColor: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          }}
        >
          <h3
            style={{
              marginBottom: "15px",
              color: "#555",
              fontSize: "1.2rem",
            }}
          >
            Выберите задачу:
          </h3>
          <div
            style={{
              display: "flex",
              gap: "12px",
              flexWrap: "wrap",
              justifyContent: "center",
            }}
          >
            {tasks.map((task) => (
              <button
                key={task.id}
                onClick={() => setCurrentTask(task.id)}
                style={{
                  padding: "12px 20px",
                  border:
                    currentTask === task.id
                      ? "2px solid #007bff"
                      : "1px solid #ddd",
                  backgroundColor: currentTask === task.id ? "#007bff" : "#fff",
                  color: currentTask === task.id ? "#fff" : "#333",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: currentTask === task.id ? "bold" : "normal",
                  transition: "all 0.2s ease",
                  boxShadow:
                    currentTask === task.id
                      ? "0 2px 8px rgba(0,123,255,0.3)"
                      : "0 1px 3px rgba(0,0,0,0.1)",
                }}
                onMouseEnter={(e) => {
                  if (currentTask !== task.id) {
                    e.target.style.backgroundColor = "#f8f9fa";
                    e.target.style.borderColor = "#007bff";
                  }
                }}
                onMouseLeave={(e) => {
                  if (currentTask !== task.id) {
                    e.target.style.backgroundColor = "#fff";
                    e.target.style.borderColor = "#ddd";
                  }
                }}
              >
                Задача {task.id}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "10px",
            boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            minHeight: "500px",
          }}
        >
          {tasks.find((t) => t.id === currentTask)?.component}
        </div>
      </div>
    </div>
  );
}

export default App;
