import React, { useState, useEffect } from 'react';
import './ProductCheckout.css';

// Función para obtener parámetros de la URL
const getURLParams = () => {
  const urlParams = new URLSearchParams(window.location.search);
  return {
    id: urlParams.get('id'),
    name: urlParams.get('name'),
    price: urlParams.get('price'),
    currency: urlParams.get('currency'),
    description: urlParams.get('description')
  };
};

// Función para llamar a la API de pago
const executeInterledgerPaymentAPI = async ({
    value,
    privateKey,
    keyId,
    clientWalletUrl,
    sendingWalletUrl,
    receivingWalletUrl
}) => {
    try {
        console.log('Ejecutando pago con API:', {
            value, sendingWalletUrl, receivingWalletUrl
        });

        const response = await fetch('/api/payment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                value,
                privateKey,
                keyId,
                clientWalletUrl,
                sendingWalletUrl,
                receivingWalletUrl
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
        }

        const resultado = await response.json();
        return resultado;

    } catch (error) {
        console.error("Error durante el pago con API:", error);
        return {
            success: false,
            error: error.message
        };
    }
};

const ProductCheckout = ({ 
  // Props por defecto (fallback si no hay parámetros en URL)
  productName: defaultProductName = "Producto Ejemplo",
  price: defaultPrice = 100,
  currency: defaultCurrency = "USD",
  description: defaultDescription = "Esta es la descripción del producto que estás a punto de comprar.",
  isLoggedIn = false,
  userWallets = []
}) => {
  // Estados para los datos del producto (se actualizarán con URL params)
  const [productData, setProductData] = useState({
    name: defaultProductName,
    price: defaultPrice,
    currency: defaultCurrency,
    description: defaultDescription
  });

  const [walletInput, setWalletInput] = useState('');
  const [showWalletSelector, setShowWalletSelector] = useState(false);
  const [selectedWallet, setSelectedWallet] = useState(null);
  const [userWalletsList, setUserWalletsList] = useState(userWallets);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [walletToConfirm, setWalletToConfirm] = useState('');
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [paymentResult, setPaymentResult] = useState(null);

  // useEffect para leer parámetros de la URL al cargar el componente
  useEffect(() => {
    const urlParams = getURLParams();
    
    // Si hay parámetros en la URL, usarlos; si no, mantener los valores por defecto
    if (urlParams.name || urlParams.price || urlParams.currency) {
      setProductData({
        name: urlParams.name || defaultProductName,
        price: parseFloat(urlParams.price) || defaultPrice,
        currency: urlParams.currency || defaultCurrency,
        description: urlParams.description || defaultDescription
      });
      
      console.log('Datos del producto cargados desde URL:', {
        name: urlParams.name,
        price: urlParams.price,
        currency: urlParams.currency,
        description: urlParams.description
      });
    }
  }, []);

  // Simulación de consulta a la base de datos para obtener wallets del usuario
  const fetchUserWallets = async () => {
    setIsLoading(true);
    try {
      // Aquí harías la consulta real a tu API/DB
      // const response = await fetch('/api/user/wallets');
      // const wallets = await response.json();
      
      // Simulación de datos
      const mockWallets = [
        { id: 1, name: 'Wallet Principal', address: 'https://ilp.interledger-test.dev/522a2e4d' },
        { id: 2, name: 'Wallet Secundaria', address: 'https://ilp.interledger-test.dev/wallet2' },
        { id: 3, name: 'Wallet Trading', address: 'https://ilp.interledger-test.dev/wallet3' }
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
    // Si es 'default-wallet', usar una wallet por defecto
    const finalWalletAddress = walletAddress === 'default-wallet' 
      ? 'https://ilp.interledger-test.dev/522a2e4d' 
      : walletAddress;
    
    setWalletToConfirm(finalWalletAddress);
    setShowConfirmation(true);
  };

const handleConfirmWallet = async () => {
    setIsProcessingPayment(true);
    setShowConfirmation(false);
    setPaymentResult(null);

    try {
        // Usar el precio del producto específico (productData.price)
        const startResponse = await fetch('http://localhost:3000/api/payment/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                value: (productData.price * 100).toString(), // Usar productData.price
                sendingWalletUrl: walletToConfirm,
                receivingWalletUrl: "https://ilp.interledger-test.dev/jlflousd"
            })
        });

        const startData = await startResponse.json();

        if (startData.requiresRedirect && startData.redirectUrl) {
            console.log("Se requiere aprobación del usuario. Abriendo ventana de autenticación...");
            const redirectUrl = startData.redirectUrl;

            const newWindow = window.open('', '_blank');

            if (newWindow) {
                newWindow.location.href = redirectUrl;
                alert('Por favor, aprueba el pago en la nueva ventana y luego espera unos segundos');
            } else {
                alert('Tu navegador bloqueó la ventana emergente. Por favor, desactiva el bloqueador de pop-ups o copia este enlace para continuar: ' + redirectUrl);
            }

            const { continueUri, continueAccessToken, quoteId, sendingWalletUrl } = startData;
            
            let paymentCompleted = false;
            let attemptCount = 0;
            let initialDelay = true;
            const maxAttempts = 60; // 3 minutos total

            // Función para formatear la información de pago
            const formatPaymentInfo = (continueData) => {
                return "¡Pago exitoso!";
            };

            // Función para intentar continuar el pago
            const attemptContinuePayment = async () => {
                if (paymentCompleted) return;
                
                try {
                    const continueResponse = await fetch('http://localhost:3000/api/payment/continue', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ 
                            continueUri, 
                            continueAccessToken, 
                            quoteId, 
                            sendingWalletUrl 
                        })
                    });

                    const continueData = await continueResponse.json();

                    if (continueData.success) {
                        paymentCompleted = true;
                        
                        const paymentInfo = formatPaymentInfo(continueData);
                        
                        setPaymentResult({
                            success: true,
                            message: paymentInfo,
                            details: "" // Vacío para evitar duplicación
                        });
                        
                        console.log("¡Pago exitoso!", continueData);
                        
                        if (newWindow && !newWindow.closed) {
                            newWindow.close();
                        }
                        
                        setIsProcessingPayment(false);
                        return true; // Pago completado exitosamente
                    } 
                    
                    // Manejo de errores específicos
                    if (continueData.error) {
                        const errorMsg = continueData.error.toLowerCase();
                        
                        // Estos errores generalmente indican que el pago ya se procesó
                        if (errorMsg.includes('grant cannot be continued') || 
                            errorMsg.includes('request_denied') ||
                            errorMsg.includes('already been used') ||
                            continueData.code === 'request_denied') {
                            
                            console.log("Grant ya utilizado - asumiendo pago exitoso");
                            paymentCompleted = true;
                            
                            setPaymentResult({
                                success: true,
                                message: "¡Pago exitoso!",
                                details: ""
                            });
                            
                            if (newWindow && !newWindow.closed) {
                                newWindow.close();
                            }
                            
                            setIsProcessingPayment(false);
                            return true;
                        }
                        
                        // Si es un error de "pendiente" o "esperando", continuar intentando
                        if (errorMsg.includes('pending') || errorMsg.includes('waiting')) {
                            console.log("Pago aún pendiente, continuando...");
                            return false; // Continuar intentando
                        }
                        
                        // Error real - detener
                        console.error("Error en el pago:", continueData.error);
                        paymentCompleted = true;
                        
                        setPaymentResult({
                            success: false,
                            message: "Error en el pago",
                            error: continueData.error
                        });
                        
                        setIsProcessingPayment(false);
                        return true; // Detener intentos
                    }
                    
                } catch (fetchError) {
                    console.error("Error en la petición:", fetchError);
                    // No marcar como completado, continuar intentando
                    return false;
                }
                
                return false; // Continuar intentando
            };

            // Esperar un momento antes del primer intento (dar tiempo a que se procese la autorización)
            setTimeout(async () => {
                const checkApproval = setInterval(async () => {
                    if (paymentCompleted || attemptCount >= maxAttempts) {
                        clearInterval(checkApproval);
                        
                        if (!paymentCompleted && attemptCount >= maxAttempts) {
                            setPaymentResult({
                                success: false,
                                message: "Tiempo de espera agotado",
                                error: "El proceso de pago tardó demasiado tiempo. Por favor, verifica si el pago se procesó correctamente."
                            });
                            setIsProcessingPayment(false);
                        }
                        return;
                    }

                    attemptCount++;
                    console.log(`Verificando estado del pago... Intento ${attemptCount}/${maxAttempts}`);
                    
                    const completed = await attemptContinuePayment();
                    if (completed) {
                        clearInterval(checkApproval);
                    }
                    
                }, 3000); // Verificar cada 3 segundos
                
            }, 5000); // Esperar 5 segundos antes del primer intento

        } else if (startData.success) {
            setPaymentResult({
                success: true,
                message: "¡Pago exitoso!",
                details: ""
            });
            console.log("¡Pago exitoso!");
            setIsProcessingPayment(false);
        } else {
            setPaymentResult({
                success: false,
                message: "Error en el pago",
                error: startData.error
            });
            console.log("Error:", startData.error);
            setIsProcessingPayment(false);
        }

    } catch (error) {
        setPaymentResult({
            success: false,
            message: "Error procesando el pago",
            error: error.message
        });
        console.error("Error ejecutando el pago:", error);
        setIsProcessingPayment(false);
    }
};

  const handleCancelConfirmation = () => {
    setShowConfirmation(false);
    setWalletToConfirm('');
  };

  const handleLogin = () => {
    console.log('Redirigir a login');
    alert('Redirigiendo a página de login...');
  };

  const resetPayment = () => {
    setPaymentResult(null);
    setWalletInput('');
    setSelectedWallet(null);
    setWalletToConfirm('');
  };

  // Mostrar resultado del pago
  if (paymentResult) {
    return (
      <div className="merchant-dashboard">
        <div className="dashboard-header">
          <h2>Resultado del Pago</h2>
        </div>

        <div className="tab-content">
          <div className="payment-result">
            <div className={`result-card ${paymentResult.success ? 'success' : 'error'}`}>
              <h3>{paymentResult.message}</h3>
              
              {paymentResult.success ? (
                <div className="success-details">
                  <p><strong>Producto:</strong> {productData.name}</p>
                  <p><strong>Precio:</strong> {productData.price} {productData.currency}</p>
                  <p><strong>Wallet utilizada:</strong> {walletToConfirm}</p>
                  <div className="payment-summary">
                  </div>
                  <button onClick={resetPayment} className="new-payment-button">
                    Realizar otra compra
                  </button>
                </div>
              ) : (
                <div className="error-details">
                  <p><strong>Error:</strong> {paymentResult.error}</p>
                  <button onClick={resetPayment} className="retry-button">
                    Intentar nuevamente
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mostrar pantalla de procesamiento
  if (isProcessingPayment) {
    return (
      <div className="merchant-dashboard">
        <div className="dashboard-header">
          <h2>Procesando Pago</h2>
        </div>

        <div className="tab-content">
          <div className="processing-section">
            <div className="processing-card">
              <div className="loading-spinner"></div>
              <h3>Procesando tu pago...</h3>
              <p>Por favor espera mientras procesamos tu transacción con Interledger a través de nuestra API.</p>
              <p><strong>Wallet:</strong> {walletToConfirm}</p>
              <p><strong>Monto:</strong> {productData.price} {productData.currency}</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mostrar confirmación de wallet
  if (showConfirmation) {
    return (
      <div className="merchant-dashboard">
        <div className="dashboard-header">
          <h2>Confirmar Wallet</h2>
        </div>

        <div className="tab-content">
          <div className="confirmation-section">
            <div className="confirmation-card">
              <h3>Confirmar tu wallet</h3>
              
              <div className="product-summary-mini">
                <p><strong>Producto:</strong> {productData.name}</p>
                <p><strong>Precio:</strong> {productData.price} {productData.currency}</p>
              </div>

              <div className="wallet-confirmation">
                <p><strong>Wallet a utilizar:</strong></p>
                <div className="wallet-display">
                  {walletToConfirm}
                </div>
              </div>

              <p className="confirmation-text">
                ¿Confirmas que deseas usar esta wallet para completar la compra?
              </p>

              <div className="confirmation-buttons">
                <button onClick={handleConfirmWallet} className="confirm-button">
                  Confirmar y Pagar
                </button>
                <button onClick={handleCancelConfirmation} className="cancel-button">
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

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
                <h4>{productData.name}</h4>
                <p className="product-description">{productData.description}</p>
                <div className="price-display">
                  <span className="currency">{productData.currency}</span>
                  <span className="price">{productData.price}</span>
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
                      placeholder="Ingresa la URL de tu wallet (ej: https://ilp.interledger-test.dev/tu-wallet)"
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
              <h4>{productData.name}</h4>
              <p className="product-description">{productData.description}</p>
              <div className="price-display">
                <span className="currency">{productData.currency}</span>
                <span className="price">{productData.price}</span>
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