import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // make sure this import exists

export default function Navbar() {
  return (
    <nav className="navbar">
      <h1 className="navbar-title">My App</h1>
      <div className="navbar-links">
        <Link to="/signup">Sign Up</Link>
        <Link to="/login">Log In</Link>
      </div>
    </nav>
  );
}
