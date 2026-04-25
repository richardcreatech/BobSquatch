import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./page/Home.jsx";
import Four_0_Four from "./page/Four_0_Four.jsx";
import Login from "./page/Login.jsx";
import Sign_Up from "./page/Sign_Up.jsx";
import Profile from "./page/app/Profile.jsx";
import Feed from "./page/app/Feed.jsx";
import Hub from "./page/app/Hub.jsx";
import Camera from "./page/app/camera/Camera.jsx";

function App() {
  const [token, setToken] = useState(() => {
    const stored = sessionStorage.getItem("token");
    return stored ? JSON.parse(stored) : null;
  });

  useEffect(() => {
    if (token) {
      sessionStorage.setItem("token", JSON.stringify(token));
    } else {
      sessionStorage.removeItem("token");
    }
  }, [token]);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login setToken={setToken} />} />
      <Route path="/signup" element={<Sign_Up />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/main" element={<Profile />} />
      <Route path="/feed" element={<Feed />} />
      <Route path="/hub" element={<Hub />} />
      <Route path="/camera" element={<Camera />} />
      <Route path="*" element={<Four_0_Four />} />
    </Routes>
  );
}

export default App;
