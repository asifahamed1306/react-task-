import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './Login';
import Dashboard from './Dashboard';
import CourseDetails from './CourseDetails';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  const handleLoginSuccess = (email) => {
    setCurrentUser(email);
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  return (
    <Router>
      <main className="app-container">
        {/* Dynamic Floating Glowing Orbs for the premium background effect */}
        <div className="orb orb-1" aria-hidden="true"></div>
        <div className="orb orb-2" aria-hidden="true"></div>
        <div className="orb orb-3" aria-hidden="true"></div>

        <Routes>
          {/* Login Route: redirect to home if already logged in */}
          <Route 
            path="/login" 
            element={!currentUser ? <Login onLoginSuccess={handleLoginSuccess} /> : <Navigate to="/" replace />} 
          />

          {/* Courses Catalog / Dashboard Route: redirect to login if not logged in */}
          <Route 
            path="/" 
            element={currentUser ? <Dashboard userEmail={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
          />

          {/* Course Details Route: redirect to login if not logged in */}
          <Route 
            path="/course/:id" 
            element={currentUser ? <CourseDetails userEmail={currentUser} onLogout={handleLogout} /> : <Navigate to="/login" replace />} 
          />

          {/* Catch-all route to redirect back to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;
