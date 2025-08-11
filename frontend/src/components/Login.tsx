import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Loader from './Loader';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', {
        email,
        password,
      });

      if (res.status === 200 && res.data === 'Login successful') {
        alert('Login successful!');
        navigate('/Home');
      } else {
        alert('Invalid credentials');
      }
    } catch (err) {
      alert('Error occurred during login');
    }
  };

  return (
    <div className="login-container">
      <div className="login-wrapper">
        {/* Left Side: Loader + Welcome Text */}
        <div className="login-left">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
            <p className="text-sm text-gray-300">Here You Can Explore Things By Login.</p>
          </div>
          <Loader />
        </div>

        {/* Right Side: Login Form */}
        <div className="login-right">
          <h2>Login</h2>
          <form onSubmit={handleLogin}>
            <input
              type="email"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>
          <p>Don't have an account? <a href="/signup">Sign up here</a></p>
        </div>
      </div>
    </div>
  );
}