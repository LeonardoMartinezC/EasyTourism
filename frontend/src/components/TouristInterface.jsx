// components/TouristInterface.js
import React, { useState, useEffect, useRef } from 'react';
import './TouristInterface.css';
import QRCode from 'qrcodejs'; // necesitas instalar o importar el script

const TouristInterface = () => {
  const [currentStep, setCurrentStep] = useState('scan'); // 'scan', 'confirm', 'success'
  const [scannedProduct, setScannedProduct] = useState(null);
  const [paymentInfo, setPaymentInfo] = useState({
    currency: 'USD',
    amount: 0
  });

  const qrRef = useRef(null);

  const mockProducts = {
    'qr123': { name: 'Handcrafted Souvenir', price: 25.99, originalCurrency: 'USD' },
    'qr456': { name: 'Local Coffee Pack', price: 12.50, originalCurrency: 'USD' }
  };

  const handleScan = (qrCode) => {
    const product = mockProducts[qrCode];
    if (product) {
      setScannedProduct(product);
      setPaymentInfo({
        ...paymentInfo,
        amount: product.price
      });
      setCurrentStep('confirm');
    }
  };

  const handlePayment = () => {
    // Simula el procesamiento del pago
    setTimeout(() => {
      setCurrentStep('success');
    }, 2000);
  };

  const convertCurrency = (amount, fromCurrency, toCurrency) => {
    // Mock de tasas de conversión
    const rates = {
      'USD': { 'EUR': 0.85, 'MXN': 20.0, 'USD': 1 },
      'EUR': { 'USD': 1.18, 'MXN': 23.5, 'EUR': 1 },
      'MXN': { 'USD': 0.05, 'EUR': 0.043, 'MXN': 1 }
    };
    return amount * rates[fromCurrency][toCurrency];
  };

  // Generar QR dinámico cuando se llega a confirmación
  useEffect(() => {
    if (currentStep === 'confirm' && qrRef.current) {
      qrRef.current.innerHTML = ''; // limpia el contenedor
      new QRCode(qrRef.current, {
        text: scannedProduct ? `https://example.com/pay/${scannedProduct.name}` : "https://example.com",
        width: 128,
        height: 128,
        colorDark: "#000000",
        colorLight: "#ffffff",
        correctLevel: QRCode.CorrectLevel.H
      });
    }
  }, [currentStep, scannedProduct]);

  return (
    <div className="tourist-interface">
      {currentStep === 'scan' && (
        <div className="scan-section">
          <h2>Scan QR Code to Pay</h2>
          <div className="scanner-container">
            <div className="scanner-placeholder">
              <div className="scanner-animation"></div>
              <p>Point your camera at the QR code</p>
            </div>
          </div>
          <div className="manual-entry">
            <p>Or enter QR code manually:</p>
            <input 
              type="text" 
              placeholder="Enter QR code"
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleScan(e.target.value);
              }}
            />
            <button onClick={() => handleScan(document.querySelector('input').value)}>
              Submit
            </button>
          </div>
        </div>
      )}

      {currentStep === 'confirm' && scannedProduct && (
        <div className="confirm-section">
          <h2>Confirm Your Payment</h2>
          <div className="product-details">
            <h3>{scannedProduct.name}</h3>
            <p className="original-price">
              {scannedProduct.price} {scannedProduct.originalCurrency}
            </p>
          </div>

          {/* Aquí aparece el QR generado */}
          <div className="qr-section">
            <h4>Scan this QR to proceed:</h4>
            <div ref={qrRef}></div>
          </div>

          <div className="payment-options">
            <h4>Pay in your preferred currency:</h4>
            <select 
              value={paymentInfo.currency}
              onChange={(e) => setPaymentInfo({
                ...paymentInfo,
                currency: e.target.value
              })}
            >
              <option value="USD">US Dollar (USD)</option>
              <option value="EUR">Euro (EUR)</option>
              <option value="MXN">Mexican Peso (MXN)</option>
            </select>
            
            <div className="converted-amount">
              <p>Amount to pay: </p>
              <h3>
                {convertCurrency(scannedProduct.price, scannedProduct.originalCurrency, paymentInfo.currency).toFixed(2)} 
                {paymentInfo.currency}
              </h3>
            </div>
          </div>

          <div className="payment-actions">
            <button className="back-button" onClick={() => setCurrentStep('scan')}>
              Cancel
            </button>
            <button className="pay-button" onClick={handlePayment}>
              Confirm Payment
            </button>
          </div>
        </div>
      )}

      {currentStep === 'success' && (
        <div className="success-section">
          <div className="success-icon">✓</div>
          <h2>Payment Successful!</h2>
          <p>Thank you for your purchase. The merchant has been notified.</p>
          <button onClick={() => setCurrentStep('scan')}>
            Make Another Payment
          </button>
        </div>
      )}
    </div>
  );
};

export default TouristInterface;
