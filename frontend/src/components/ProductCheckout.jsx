import React, { useState} from 'react';
import './ProductCheckout.css';

const ProductCheckout = ({ 
  productName = "Producto Ejemplo",
  price = 100,
  currency = "USD",
  description = "Esta es la descripción del producto que estás a punto de comprar.",
  isLoggedIn = false,
  userWallets = []
}) => {
  const [walletInput, setWalletInput] = useState('');
  const [showWalletSelector, setShowWalletSelector] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [userWalletsList, setUserWalletsList] = useState(userWallets);
  const [isLoading, setIsLoading] = useState(false);

  // Simulación de consulta a la base de datos para obtener wallets del usuario
  const fetchUserWallets = async () => {
    setIsLoading(true);
    try {
      // Aquí harías la consulta real a tu API/DB
      // const response = await fetch('/api/user/wallets');
      // const wallets = await response.json();
      
      // Simulación de datos
      const mockWallets = [
        { id: 1, name: 'Wallet Principal', address: 'bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh' },
        { id: 2, name: 'Wallet Secundaria', address: 'bc1qw508d6qejxtdg4y5r3zarvary0c5xw7kv8f3t4' },
        { id: 3, name: 'Wallet Trading', address: 'bc1qrp33g0q5c5txsp9arysrx4k6zdkfs4nce4xj0gdcccefvpysxf3qccfmv3' }
      ];
      setUserWalletsList(mockWallets);
    } catch (error) {
      console.error('Error fetching wallets:', error);
    }
    setIsLoading(false);
  };

  const handleWalletSelectorClick = () => {
    if (!showWalletSelector && userWalletsList.length === 0) {
      fetchUserWallets();
    }
    setShowWalletSelector(!showWalletSelector);
  };

  const handleWalletSelection = (wallet) => {
    setSelectedWallet(wallet);
    setShowWalletSelector(false);
  };

  const handleProceedWithWallet = (walletAddress) => {
    console.log('Procesando compra con wallet:', walletAddress);
    alert(`Procesando compra de ${productName} por ${price} ${currency} con wallet: ${walletAddress}`);
  };

  const handleLogin = () => {
    console.log('Redirigir a login');
    alert('Redirigiendo a página de login...');
  };

  if (!isLoggedIn) {
    return (
      <div className="merchant-dashboard">
        <div className="dashboard-header">
          <h2>Finalizar Compra</h2>
        </div>

        <div className="tab-content">
          <div className="checkout-section">
            {/* Información del Producto */}
            <div className="product-details-card">
              <h3>Detalles del Producto</h3>
              <div className="product-summary">
                <h4>{productName}</h4>
                <p className="product-description">{description}</p>
                <div className="price-display">
                  <span className="currency">{currency}</span>
                  <span className="price">{price}</span>
                </div>
              </div>
            </div>

            {/* Sección de Wallet para usuario no logueado */}
            <div className="wallet-section">
              <h3>¿Quieres compartir la dirección de tu wallet para comprar este producto?</h3>
              
              <div className="no-session-message">
                <p>No hay sesión iniciada</p>
              </div>

              <div className="wallet-options">
                <div className="wallet-input-section">
                  <label htmlFor="walletAddress">Comparte tu wallet sin iniciar sesión:</label>
                  <div className="wallet-input-group">
                    <input
                      type="text"
                      id="walletAddress"
                      placeholder="Ingresa la URL de tu wallet"
                      value={walletInput}
                      onChange={(e) => setWalletInput(e.target.value)}
                      className="wallet-input"
                    />
                    <button 
                      onClick={() => handleProceedWithWallet(walletInput)}
                      disabled={!walletInput.trim()}
                      className="proceed-button"
                    >
                      Proceder
                    </button>
                  </div>
                </div>

                <div className="login-section">
                  <p>¿Prefieres iniciar sesión?</p>
                  <button onClick={handleLogin} className="login-button">
                    Iniciar Sesión
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Usuario con sesión iniciada
  return (
    <div className="merchant-dashboard">
      <div className="dashboard-header">
        <h2>Finalizar Compra</h2>
      </div>

      <div className="tab-content">
        <div className="checkout-section">
          {/* Información del Producto */}
          <div className="product-details-card">
            <h3>Detalles del Producto</h3>
            <div className="product-summary">
              <h4>{productName}</h4>
              <p className="product-description">{description}</p>
              <div className="price-display">
                <span className="currency">{currency}</span>
                <span className="price">{price}</span>
              </div>
            </div>
          </div>

          {/* Sección de Wallet para usuario logueado */}
          <div className="wallet-section">
            <h3>¿Quieres compartir la dirección de tu wallet para comprar este producto?</h3>
            
            <div className="logged-in-options">
              <div className="wallet-choice">
                <button 
                  onClick={() => handleProceedWithWallet('default-wallet')}
                  className="default-wallet-button"
                >
                  Usar mi wallet por defecto
                </button>
                
                <div className="wallet-selector-container">
                  <button 
                    onClick={handleWalletSelectorClick}
                    className="wallet-selector-button"
                  >
                    Elegir otra wallet {showWalletSelector ? '▲' : '▼'}
                  </button>
                  
                  {showWalletSelector && (
                    <div className="wallet-dropdown">
                      {isLoading ? (
                        <div className="loading">Cargando wallets...</div>
                      ) : (
                        <>
                          {userWalletsList.map((wallet) => (
                            <div 
                              key={wallet.id}
                              className="wallet-option"
                              onClick={() => handleWalletSelection(wallet)}
                            >
                              <div className="wallet-name">{wallet.name}</div>
                              <div className="wallet-address">{wallet.address}</div>
                            </div>
                          ))}
                        </>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {selectedWallet && (
                <div className="selected-wallet">
                  <h4>Wallet Seleccionada:</h4>
                  <div className="wallet-info">
                    <span className="wallet-name">{selectedWallet.name}</span>
                    <span className="wallet-address">{selectedWallet.address}</span>
                  </div>
                  <button 
                    onClick={() => handleProceedWithWallet(selectedWallet.address)}
                    className="proceed-button"
                  >
                    Proceder con esta wallet
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCheckout;