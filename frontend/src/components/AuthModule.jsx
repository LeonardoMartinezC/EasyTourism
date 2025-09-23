// components/AuthModule.jsx
import React, { useState } from 'react';
import './AuthModule.css';

const AuthModule = ({ onLoginSuccess, onShowRegister }) => {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Simulación de llamada a API de login
      // En producción, aquí harías la llamada real al backend
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Simulación de respuesta exitosa
      const userData = {
        id: 1,
        name: 'Usuario Demo',
        email: formData.email,
        userType: ['buyer', 'seller'], // Ejemplo de tipos de usuario
        wallets: []
      };

      onLoginSuccess(userData);
    } catch (err) {
      setError('Error al iniciar sesión. Verifique sus credenciales.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>Iniciar Sesión</h2>
        <p>Accede a tu cuenta de Easy Tourism</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label htmlFor="email">Correo Electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder="tu@ejemplo.com"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Contraseña</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              required
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="error-message">
              {error}
            </div>
          )}

          <button 
            type="submit" 
            className="submit-button"
            disabled={loading}
          >
            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
          </button>
        </form>

        <div className="auth-footer">
          <p>¿No tienes cuenta?</p>
          <button 
            className="link-button"
            onClick={onShowRegister}
          >
            Regístrate aquí
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModule;