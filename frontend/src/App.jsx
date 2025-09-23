// App.jsx
import React, { useState, useEffect } from 'react';
import './App.css';
import MerchantDashboard from './components/MerchantDashboard';
import TouristInterface from './components/TouristInterface';
import RoleSelector from './components/RoleSelector';
import ProductCheckout from './components/ProductCheckout';
import AuthModule from './components/AuthModule';
import RegisterModule from './components/RegisterModule';

function App() {
  const [currentView, setCurrentView] = useState('role-selector');
  const [user, setUser] = useState(null); // Estado del usuario autenticado
  
  // Detectar si llegamos desde un QR al cargar la página
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.has('id') && urlParams.has('name')) {
      // Si hay parámetros de producto, mostrar directamente el checkout
      setCurrentView('checkout');
    }
  }, []);

  const handleRoleSelect = (role) => {
    console.log('Role selected:', role);
    setCurrentView(role);
  };

  const handleBackToRoleSelect = () => {
    // Limpiar la URL si venimos de checkout
    if (currentView === 'checkout') {
      window.history.pushState({}, '', window.location.pathname);
    }
    setCurrentView('role-selector');
  };

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    setCurrentView('role-selector'); // Volver a la página principal después del login
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentView('role-selector'); // Volver a la página principal después del logout
  };

  const handleShowAuth = () => {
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
    setCurrentView('role-selector'); // Volver a la página principal después del registro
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
              <div className="auth-buttons">
                <button className="login-button" onClick={handleShowAuth}>
                  Iniciar Sesión
                </button>
                <button className="register-button" onClick={handleShowRegister}>
                  Registrarse
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Botón de navegación */}
        {currentView !== 'role-selector' && (
          <button className="back-button" onClick={handleBackToRoleSelect}>
            ← {currentView === 'checkout' ? 'Back to Home' : 
               currentView === 'auth' || currentView === 'register' ? 'Volver al Inicio' : 'Change Role'}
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

        {currentView === 'role-selector' && (
          <RoleSelector onRoleSelect={handleRoleSelect} />
        )}
        
        {currentView === 'merchant' && (
          <MerchantDashboard user={user} />
        )}
        
        {currentView === 'tourist' && (
          <TouristInterface user={user} />
        )}
        
        {currentView === 'checkout' && (
          <ProductCheckout 
            isLoggedIn={!!user}
            userWallets={user?.wallets || []}
            user={user}
            onReturn={handleBackToRoleSelect}
          />
        )}
      </main>

//       <footer className="app-footer">
//         <p>Built with Open Payments • Data Miners Team • Interledger Hackathon CDMX 2025</p>
//       </footer>
//     </div>
  );
}

export default App;