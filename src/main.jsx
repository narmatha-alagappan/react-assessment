import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import AddBlog from "./pages/AddBlog";
import BlogDetail from "./pages/BlogDetail";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/add" element={<AddBlog />} />
      <Route path="/blog/:id" element={<BlogDetail />} />
    </Routes>
  </BrowserRouter>
);
