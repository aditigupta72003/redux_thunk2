import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Movies from "./pages/Movies";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Movies />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
