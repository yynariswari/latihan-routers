import React from "react";
import { useParams, Link } from "react-router-dom";

const DetailTodo = ({ todos }) => {
  const { id } = useParams();
  const todo = todos.find((t) => t.id === parseInt(id));

  if (!todo) return <p>Todo tidak ditemukan!</p>;

  return (
    <div>
      <h1>Detail Todo {id}</h1>
      <p>
        <strong>Title:</strong> {todo.title}
      </p>
      <p>
        <strong>Description:</strong> {todo.description}
      </p>
      <Link to={`/edit/${id}`}>Edit</Link> | <Link to="/">Back</Link>
    </div>
  );
};

export default DetailTodo;
