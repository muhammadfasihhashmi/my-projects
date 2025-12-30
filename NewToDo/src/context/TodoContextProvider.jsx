import { useState } from "react";
import { TodoContext } from "./TodoContext";

function TodoContextProvider({ children }) {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    const data = {
      id: Date.now(),
      todo,
      completed: false,
    };
    setTodos((prevTodo) => [...prevTodo, data]);
  };

  const updateTodo = (id, todo) => {
    setTodos((prevTodos) =>
      prevTodos.map((prevTodo) => (prevTodo.id === id ? todo : prevTodo))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  };

  const toggleComplete = (id) => {
    setTodos((prevTodos) =>
      prevTodos.map((prevTodo) =>
        prevTodo.id === id
          ? { ...prevTodo, completed: !prevTodo.completed }
          : prevTodo
      )
    );
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        setTodos,
        addTodo,
        updateTodo,
        deleteTodo,
        toggleComplete,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export default TodoContextProvider;
