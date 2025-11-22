import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import CreateTodo from "./pages/CreateTodo";
import EditTodo from "./pages/EditTodo";
import DetailTodo from "./pages/DetailTodo";

function App() {
  // State dummy todos
  const [todos, setTodos] = useState([
    { id: 1, title: "Belajar React", description: "React Router & Vite" },
    { id: 2, title: "Buat To-do App", description: "Routing & CRUD" },
    { id: 3, title: "Test Vite", description: "Setup project baru" },
  ]);

  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home todos={todos} />} />
        <Route
          path="/create"
          element={<CreateTodo todos={todos} setTodos={setTodos} />}
        />
        <Route
          path="/edit/:id"
          element={<EditTodo todos={todos} setTodos={setTodos} />}
        />
        <Route path="/detail/:id" element={<DetailTodo todos={todos} />} />
      </Routes>
    </Router>
  );
}

export default App;
