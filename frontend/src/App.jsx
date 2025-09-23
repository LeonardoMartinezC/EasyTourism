// App.jsx
import React, { useState } from 'react';
import './App.css';
import MerchantDashboard from './components/MerchantDashboard';
import TouristInterface from './components/TouristInterface';
import RoleSelector from './components/RoleSelector';
import AuthModule from './components/AuthModule';
import RegisterModule from './components/RegisterModule';

function App() {
  const [currentView, setCurrentView] = useState('auth'); // 'auth', 'register', 'role-selector', 'merchant', 'tourist'
  const [user, setUser] = useState(null); // Estado del usuario autenticado

  const handleRoleSelect = (role) => {
    console.log('Role selected:', role);
    setCurrentView(role);
  };

  const handleBackToRoleSelect = () => {
    setCurrentView('role-selector');
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentView('role-selector');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('auth');
  };

  const handleShowRegister = () => {
    setCurrentView('register');
  };

  const handleShowLogin = () => {
    setCurrentView('auth');
  };

  const handleRegistrationSuccess = (userData) => {
    setUser(userData);
    setCurrentView('role-selector');
  };

  console.log('Current view:', currentView);

  return (
    <div className="App">
      <header className="app-header">
        <div className="header-content">
          <div className="header-left">
            <h1>Easy Tourism</h1>
            <p>Seamless International Payments for Travelers</p>
          </div>
          
          {/* Módulo de autenticación en el header */}
          <div className="header-right">
            {user ? (
              <div className="user-info">
                <span>Bienvenido, {user.name}</span>
                <button className="logout-button" onClick={handleLogout}>
                  Cerrar Sesión
                </button>
              </div>
            ) : (
              currentView !== 'auth' && currentView !== 'register' && (
                <div className="auth-buttons">
                  <button className="login-button" onClick={handleShowLogin}>
                    Iniciar Sesión
                  </button>
                  <button className="register-button" onClick={handleShowRegister}>
                    Registrarse
                  </button>
                </div>
              )
            )}
          </div>
        </div>

        {/* Botón de cambiar rol */}
        {currentView !== 'role-selector' && currentView !== 'auth' && currentView !== 'register' && user && (
          <button className="back-button" onClick={handleBackToRoleSelect}>
            ← Change Role
          </button>
        )}
      </header>

      <main className="app-main">
        {currentView === 'auth' && (
          <AuthModule 
            onLoginSuccess={handleLoginSuccess}
            onShowRegister={handleShowRegister}
          />
        )}
        
        {currentView === 'register' && (
          <RegisterModule 
            onRegistrationSuccess={handleRegistrationSuccess}
            onShowLogin={handleShowLogin}
          />
        )}

        {currentView === 'role-selector' && user && (
          <RoleSelector onRoleSelect={handleRoleSelect} />
        )}
        
        {currentView === 'merchant' && user && <MerchantDashboard user={user} />}
        {currentView === 'tourist' && user && <TouristInterface user={user} />}
      </main>

      <footer className="app-footer">
        <p>Built with Open Payments • Data Miners Team • Interledger Hackathon CDMX 2025</p>
      </footer>
    </div>
  );
}

export default App;