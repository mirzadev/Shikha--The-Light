import React from "react";
import "./App.css";
import "react-router-dom"; //npm install react-router-dom
import { Route, Routes } from "react-router-dom";
import Home from "./Routes/Home";
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

export default App;
