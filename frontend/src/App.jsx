import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { ExecomPage } from "./pages/ExecomPage";
import { AboutPage } from "./pages/AboutPage";


export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="execom" element={<ExecomPage />} />
      </Route>
      </Routes>
    </BrowserRouter>
  );
}