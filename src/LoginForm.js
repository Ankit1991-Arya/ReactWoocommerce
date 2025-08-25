// src/RegistrationForm.js
import React, { useState } from 'react';
import axios from 'axios';

const RegistrationForm = () => {
  const [email, setEmail] = useState('');
  const [loginToken, setloginToken] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      const response = await axios.post('https://zepto-backends.onrender.com/api/v1/user/login', { email, password });
      //console.log("login_rsponse", response);
      setMessage('Login successful!');
      //setloginToken(response.data.token);
      const token = response.data.token;
      console.log("Login Token", token);
      localStorage.setItem('authToken', token);
      window.location.href='/screen-one';
    } catch (error) {
        if (error.response) {
          // Server responded with a status other than 200 range
          setMessage(`Registration failed: ${error.response.data.message} (Response code: ${error.response.status})`);

        } else if (error.request) {
          // Request was made but no response was received
          setMessage('Registration failed: No response from server.');
        } else {
          // Something happened in setting up the request
          setMessage(`Registration failed: ${error.message}`);
        }

      }
  };

  return (
    <div className='regForm'>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Email:</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div>
          <label>Password:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
      {message && <p>{message}</p>}
    </div>
  );
};

export default RegistrationForm;
