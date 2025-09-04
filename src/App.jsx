import React from "react";
import { NavBar } from "./components/navBar";
import { Route, Routes } from "react-router";

import Films from "./pages/Films";
import Frontend from "./pages/Frontend";
import Shops from "./pages/Shops";
const App = () => {
  return (
    <div>
      <NavBar />

      <Routes>
        <Route path="/"></Route>
        <Route path="/Films" element={<Films />} />
        <Route path="/Frontend" element={<Frontend />} />
        <Route path="/Shops" element={<Shops />} />
      </Routes>
    </div>
  );
};

export default App;
