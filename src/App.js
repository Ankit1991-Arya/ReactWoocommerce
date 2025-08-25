import React from 'react';
import { BrowserRouter as Router, Route, Routes, Link, Navigate } from 'react-router-dom';
import LoginForm from './LoginForm';
import RegistrationForm from './RegistrationForm';
import ScreenOne from './ScreenOne';
import ScreenTwo from './ScreenTwo';
import CategoryListing from './CategoryListing';
import CreateOrder from './CreateOrder';
import Header from './Header';

const App = () => {
  const isAuthenticated = !!localStorage.getItem('authToken'); // Check if the user is logged in

  return (
    <Router>
      <div>
        {isAuthenticated && <Header /> }
        <Routes>
          {/* Publicly accessible route */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/registration" element={<RegistrationForm />} />

          {/* Protected routes */}
          {isAuthenticated ? (
            <>
              <Route path="/screen-one" element={<ScreenOne />} />
              <Route path="/screen-two" element={<ScreenTwo />} />
              <Route path="/category-listing" element={<CategoryListing />} />
              <Route path="/create-order" element={<CreateOrder />} />
            </>
          ) : (
            <>
              <Route path="/screen-one" element={<Navigate to="/login" />} />
              <Route path="/screen-two" element={<Navigate to="/login" />} />
              <Route path="/category-listing" element={<Navigate to="/login" />} />
              <Route path="/create-order" element={<Navigate to="/login" />} />
            </>
          )}
        </Routes>
      </div>
    </Router>
  );
};

export default App;
