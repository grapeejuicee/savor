import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Login from './pages/Login';
import Profile from './pages/Profile';
import Chat from './pages/Chat';
import Signup from './pages/Signup';
import Navbar from './components/Navbar';

function App() {
  const [isLoggedIn,setIsLoggedIn] = useState(false);
  const [currentUser,setCurrentUser] = useState(null);

  return (

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>

  );
}

export default App;
