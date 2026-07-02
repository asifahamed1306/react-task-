import React, { useState } from 'react';
import Login from './Login';
import Dashboard from './Dashboard';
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
    <main className="app-container">
      {/* Dynamic Floating Glowing Orbs for the premium background effect */}
      <div className="orb orb-1" aria-hidden="true"></div>
      <div className="orb orb-2" aria-hidden="true"></div>
      <div className="orb orb-3" aria-hidden="true"></div>

      {/* Conditional rendering based on auth session status */}
      {!currentUser ? (
        <Login onLoginSuccess={handleLoginSuccess} />
      ) : (
        <Dashboard userEmail={currentUser} onLogout={handleLogout} />
      )}
    </main>
  );
}

export default App;
