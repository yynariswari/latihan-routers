import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreateTodo = ({ todos, setTodos }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    const newTodo = {
      id: todos.length + 1,
      title,
      description,
    };
    setTodos([...todos, newTodo]);
    navigate("/"); // kembali ke Home
  };

  return (
    <div>
      <h1>Create Todo</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />
        <br />
        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <br />
        <button type="submit">Add Todo</button>
      </form>
    </div>
  );
};

export default CreateTodo;
