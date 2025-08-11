import React, { useState } from 'react';
import axios from 'axios';
import Loader from './Loader';

export default function Signup() {
  const [form, setForm] = useState({
    username: '',
    email: '',
    password: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:8080/api/auth/signup', form);
      alert(res.data);
    } catch (err: any) {
      alert(err.response?.data || 'Signup error');
    }
  };

// Signup.tsx
return (
   <div className="login-container">
      <div className="login-wrapper">
        {/* Left Side: Loader + Welcome Text */}
        <div className="login-left">
          <div className="text-center">
            <h2 className="text-2xl font-bold mb-2">Welcome Back!</h2>
            <p className="text-sm text-gray-300">Sign Up To Create Account</p>
          </div>
          <Loader />
        </div>

       
  
  <div className="container">
    
    <h2>Create an Account</h2>
    <form onSubmit={handleSubmit}>
      <input name="username" placeholder="Username" onChange={handleChange} required />
      <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
      <input name="password" type="password" placeholder="Password" onChange={handleChange} required />
      <button type="submit">Sign Up</button>
    </form>
    <p>Already have an account? <a href="/login">Login here</a></p>
  </div>
  </div>
  </div>

  
  
);

}
