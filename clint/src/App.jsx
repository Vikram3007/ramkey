import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Nav from './Component/Nav';
import Home from './Component/pages/Home';
import Contect from './Component/pages/Contect';
import Servies from './Component/pages/Servies';
import About from './Component/pages/About';
import AdminLogin from './Component/pages/AdminLogin';
import AdminDashboard from './Component/pages/AdminDashboard';
import UserLogin from './Component/pages/UserLogin';
import UserRegister from './Component/pages/UserRegister';
import UserDashboard from './Component/pages/UserDashboard';

const App = () => {
  return (
    <>
      <Nav />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/servies" element={<Servies />} />
        <Route path="/contect" element={<Contect />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin-dashboard" element={<AdminDashboard />} />
        <Route path="/user-login" element={<UserLogin />} />
        <Route path="/user-register" element={<UserRegister />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
      </Routes>
    </>
  );
};

export default App;
