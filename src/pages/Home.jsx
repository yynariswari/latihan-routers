import React from "react";
import { Link } from "react-router-dom";

const Home = ({ todos }) => {
  return (
    <div>
      <h1>Home Page - Daftar Todo</h1>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            <strong>{todo.title}</strong>{" "}
            <Link to={`/detail/${todo.id}`}>[Detail]</Link>{" "}
            <Link to={`/edit/${todo.id}`}>[Edit]</Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Home;
