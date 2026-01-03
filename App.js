// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Components/Home';
import Login from './Components/Login';
import Register from './Components/Register';
import ContactUs from './Components/Contact';
import Donor from './Components/Donor';
import Acceptor from './Components/Acceptor';
import ThankYou from './Components/Thankyou';
import Confirmation from './Components/Confirmation';
import Role from './Components/Role';
import Hospitals from './Components/Hospitals';
import Medicines from './Components/Medicines'; // ✅ Corrected path

import './App.css';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/choose-role" element={<Role />} />
        <Route path="/register" element={<Register />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/donor" element={<Donor />} />
        <Route path="/acceptor" element={<Acceptor />} />
        <Route path="/thankyou" element={<ThankYou />} />
        <Route path="/confirmation" element={<Confirmation />} />
        <Route path="/hospitals/:bloodGroup" element={<Hospitals />} />
        <Route path="/hospitals/donor" element={<Hospitals />} />
        <Route path="/medicines/:hospitalId" element={<Medicines />} /> {/* ✅ New route */}
      </Routes>
    </Router>
  );
}

export default App;
