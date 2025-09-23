// App.jsx
import React, { useState } from 'react';
import './App.css';
import MerchantDashboard from './components/MerchantDashboard';
import TouristInterface from './components/TouristInterface';
import RoleSelector from './components/RoleSelector';

function App() {
  const [currentView, setCurrentView] = useState('role-selector'); // 'merchant', 'tourist', 'role-selector'

  const handleRoleSelect = (role) => {
    console.log('Role selected:', role); // Add this for debugging
    setCurrentView(role);
  };

  const handleBackToRoleSelect = () => {
    setCurrentView('role-selector');
  };

  // Debug current view
  console.log('Current view:', currentView);

  return (
    <div className="App">
      <header className="app-header">
        <h1>Easy Tourism</h1>
        <p>Seamless International Payments for Travelers</p>
        {currentView !== 'role-selector' && (
          <button className="back-button" onClick={handleBackToRoleSelect}>
            ← Change Role
          </button>
        )}
      </header>

      <main className="app-main">
        {currentView === 'role-selector' && (
          <RoleSelector onRoleSelect={handleRoleSelect} />
        )}
        {currentView === 'merchant' && <MerchantDashboard />}
        {currentView === 'tourist' && <TouristInterface />}
      </main>

      <footer className="app-footer">
        <p>Built with Open Payments • Data Miners Team • Interledger Hackathon CDMX 2025</p>
      </footer>
    </div>
  );
}

export default App;