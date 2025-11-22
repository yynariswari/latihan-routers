import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EditTodo = ({ todos, setTodos }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const todoToEdit = todos.find((t) => t.id === parseInt(id));

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (todoToEdit) {
      setTitle(todoToEdit.title);
      setDescription(todoToEdit.description);
    }
  }, [todoToEdit]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedTodos = todos.map((t) =>
      t.id === parseInt(id) ? { ...t, title, description } : t
    );
    setTodos(updatedTodos);
    navigate("/");
  };

  if (!todoToEdit) return <p>Todo tidak ditemukan!</p>;

  return (
    <div>
      <h1>Edit Todo {id}</h1>
      <form onSubmit={handleSubmit}>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
        <br />
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br />
        <button type="submit">Update Todo</button>
      </form>
    </div>
  );
};

export default EditTodo;
