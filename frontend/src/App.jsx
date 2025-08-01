import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import UserRegistration from "./pages/UserRegistration";
import UserDetails from "./pages/UserDetails";
import Weather from "./pages/Weather";

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/cadastro" element={<UserRegistration />} />
          <Route path="/usuario/:id" element={<UserDetails />} />
          <Route path="/clima" element={<Weather />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
