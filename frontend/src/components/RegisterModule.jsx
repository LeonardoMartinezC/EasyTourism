// components/RegisterModule.jsx
import React, { useState } from 'react';
import './RegisterModule.css';

const RegisterModule = ({ onRegistrationSuccess, onShowLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: {
      buyer: false,
      seller: false
    }
  });
  const [wallets, setWallets] = useState([]);
  const [newWallet, setNewWallet] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showWalletInput, setShowWalletInput] = useState(false);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('userType.')) {
      const userTypeKey = name.split('.')[1];
      setFormData(prev => ({
        ...prev,
        userType: {
          ...prev.userType,
          [userTypeKey]: checked
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const addWallet = () => {
    if (newWallet.trim() && !wallets.includes(newWallet.trim())) {
      setWallets(prev => [...prev, newWallet.trim()]);
      setNewWallet('');
    }
  };

  const removeWallet = (walletToRemove) => {
    setWallets(prev => prev.filter(wallet => wallet !== walletToRemove));
  };

  // 🚀 FUNCIÓN PARA CREAR USUARIO EN LA API
  const createUserInAPI = async (userData) => {
    try {
      const response = await fetch('http://localhost:3000/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || `Error ${response.status}: ${response.statusText}`);
      }

      return result;
    } catch (error) {
      console.error('Error al crear usuario:', error);
      throw error;
    }
  };

  // 💰 FUNCIÓN PARA CREAR WALLETS ASOCIADAS AL USUARIO
  const createWalletsForUser = async (userId, walletURLs) => {
    const createdWallets = [];
    
    for (const walletURL of walletURLs) {
      try {
        const response = await fetch('http://localhost:3000/wallets', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            userId: userId,
            URL: walletURL,
            client: 0,
            received: 0,
            sending: 0
          })
        });

        const wallet = await response.json();
        
        if (!response.ok) {
          throw new Error(wallet.error || 'Error al crear wallet');
        }
        
        createdWallets.push(wallet);
      } catch (error) {
        console.error(`Error al crear wallet ${walletURL}:`, error);
        throw error;
      }
    }
    
    return createdWallets;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    // Validaciones
    if (formData.password !== formData.confirmPassword) {
      setError('Las contraseñas no coinciden');
      setLoading(false);
      return;
    }

    if (!formData.userType.buyer && !formData.userType.seller) {
      setError('Debes seleccionar al menos un tipo de usuario');
      setLoading(false);
      return;
    }

    try {
      // 1️⃣ CREAR EL USUARIO PRIMERO
      const userDataForAPI = {
        name: formData.name,
        email: formData.email,
        password: formData.password,
        buyer: formData.userType.buyer,
        seller: formData.userType.seller
      };

      console.log('📝 Creando usuario...', userDataForAPI);
      const createdUser = await createUserInAPI(userDataForAPI);
      console.log('✅ Usuario creado:', createdUser);

      // 2️⃣ CREAR LAS WALLETS SI HAY ALGUNA
      let createdWallets = [];
      if (wallets.length > 0) {
        console.log(`💰 Creando ${wallets.length} wallets para el usuario...`);
        createdWallets = await createWalletsForUser(createdUser._id, wallets);
        console.log('✅ Wallets creadas:', createdWallets);
      }

      // 3️⃣ PREPARAR DATOS PARA EL COMPONENTE PADRE
      const userDataForParent = {
        id: createdUser._id,
        name: createdUser.name,
        email: createdUser.email,
        buyer: createdUser.buyer,
        seller: createdUser.seller,
        wallets: createdWallets.map(wallet => ({
          id: wallet._id,
          URL: wallet.URL,
          client: wallet.client,
          received: wallet.received,
          sending: wallet.sending
        }))
      };

      console.log('🎉 Registro completo exitoso');
      onRegistrationSuccess(userDataForParent);
      
    } catch (err) {
      console.error('💥 Error completo:', err);
      
      // Manejar diferentes tipos de errores
      if (err.message.includes('fetch') || err.message.includes('Failed to fetch')) {
        setError('No se pudo conectar al servidor. Verifica que esté ejecutándose.');
      } else if (err.message.includes('email ya está registrado')) {
        setError('Este email ya está registrado. Intenta con otro email.');
      } else if (err.message.includes('wallet')) {
        setError('Error al crear las wallets. El usuario fue creado pero las wallets fallaron.');
      } else {
        setError(err.message || 'Error al registrar usuario. Intenta nuevamente.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>Crear Cuenta</h2>
        <p>Únete a Easy Tourism y comienza a disfrutar de pagos internacionales sin complicaciones</p>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label htmlFor="name">Nombre Completo</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder="Tu nombre completo"
            />
          </div>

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
              minLength="6"
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">Confirmar Contraseña</label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleInputChange}
              required
              placeholder="••••••••"
              minLength="6"
            />
          </div>

          <div className="form-group">
            <label>Tipo de Usuario</label>
            <div className="checkbox-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="userType.buyer"
                  checked={formData.userType.buyer}
                  onChange={handleInputChange}
                />
                <span>Comprador (Turista)</span>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  name="userType.seller"
                  checked={formData.userType.seller}
                  onChange={handleInputChange}
                />
                <span>Vendedor (Comerciante)</span>
              </label>
            </div>
          </div>

          <div className="form-group">
            <div className="wallets-header">
              <label>Wallets</label>
              <button
                type="button"
                className="add-wallet-button"
                onClick={() => setShowWalletInput(!showWalletInput)}
              >
                + Añadir Wallet
              </button>
            </div>

            {showWalletInput && (
              <div className="wallet-input-group">
                <input
                  type="text"
                  value={newWallet}
                  onChange={(e) => setNewWallet(e.target.value)}
                  placeholder="Dirección de wallet"
                  className="wallet-input"
                />
                <button
                  type="button"
                  onClick={addWallet}
                  className="wallet-add-btn"
                >
                  Añadir
                </button>
              </div>
            )}

            {wallets.length > 0 && (
              <div className="wallets-list">
                {wallets.map((wallet, index) => (
                  <div key={index} className="wallet-item">
                    <span className="wallet-address">{wallet}</span>
                    <button
                      type="button"
                      onClick={() => removeWallet(wallet)}
                      className="remove-wallet-btn"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            )}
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
            {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
          </button>
        </form>

        <div className="register-footer">
          <p>¿Ya tienes cuenta?</p>
          <button 
            className="link-button"
            onClick={onShowLogin}
          >
            Inicia sesión aquí
          </button>
        </div>
      </div>
    </div>
  );
};

export default RegisterModule;