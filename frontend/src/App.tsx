import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Login from './components/Login';
import Home from './components/Home';
import Navbar from './components/Navbar';
import NameComponent from './components/home1';
import HomePage from './pages/HomePage';


export default function App() {
  return (
    <Router>
      <Navbar />
       <div className="page-content">
        <div style={{ paddingTop: '80px' }}> 
      <Routes>
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
         <Route path="/home" element={<Home />} />
         <Route path="/name" element={<NameComponent/>}/>
         <Route path="/home1" element={<HomePage/>}/>
      </Routes>
      </div>
      </div>
    </Router>
  );
}
//npm run dev

