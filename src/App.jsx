import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import './App.css'
import Home from './components/home'
import List from './components/list'
import Login from './components/login'
import Register from './components/reg'

function App() {
  const [urls, setUrls] = useState([]);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Home setUrls={setUrls} urls={urls} />
              <List urls={urls} setUrls={setUrls} />
            </>
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;