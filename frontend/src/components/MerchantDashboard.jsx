
import React, { useState } from 'react';
import './MerchantDashboard.css';

const MerchantDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([
    { id: 1, name: 'Handcrafted Souvenir', price: 25.99, currency: 'USD', qrGenerated: true, description: 'Beautiful handcrafted souvenir made by local artisans' },
    { id: 2, name: 'Local Coffee Pack', price: 12.50, currency: 'USD', qrGenerated: true, description: 'Premium local coffee beans, freshly roasted' },
    { id: 3, name: 'Traditional Shawl', price: 45.00, currency: 'USD', qrGenerated: false, description: 'Authentic traditional shawl with intricate patterns' }
  ]);

  const [transactions, setTransactions] = useState([
    { id: 1, product: 'Handcrafted Souvenir', amount: 25.99, currency: 'USD', date: '2025-09-22', status: 'completed' },
    { id: 2, product: 'Local Coffee Pack', amount: 12.50, currency: 'EUR', date: '2025-09-21', status: 'completed' }
  ]);

  const [newProduct, setNewProduct] = useState({ name: '', price: '', currency: 'USD', description: '' });
  const [visibleQR, setVisibleQR] = useState(null);

  // Función para generar la URL de checkout
  const generateCheckoutURL = (product) => {
    const baseURL = window.location.origin;
    const params = new URLSearchParams({
      id: product.id,
      name: product.name,
      price: product.price,
      currency: product.currency,
      description: product.description || ''
    });
    return `${baseURL}/checkout?${params.toString()}`;
  };

  // Función para generar QR Code que apunte a la página de checkout
  const generateQRCodeURL = (product) => {
    const checkoutURL = generateCheckoutURL(product);
    return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(checkoutURL)}`;
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    
    const product = {
      id: products.length + 1,
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      currency: newProduct.currency,
      description: newProduct.description,
      qrGenerated: false
    };
    setProducts([...products, product]);
    setNewProduct({ name: '', price: '', currency: 'USD', description: '' });
  };

  const generateQR = (productId) => {
    setProducts(products.map(product => 
      product.id === productId ? { ...product, qrGenerated: true } : product
    ));
  };

  const toggleQR = (productId) => {
    setVisibleQR(visibleQR === productId ? null : productId);
  };

  const downloadQR = (product) => {
    const qrURL = generateQRCodeURL(product);
    const link = document.createElement('a');
    link.href = qrURL;
    link.download = `QR-${product.name.replace(/\s+/g, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const copyCheckoutLink = (product) => {
    const checkoutURL = generateCheckoutURL(product);
    navigator.clipboard.writeText(checkoutURL).then(() => {
      alert('¡Enlace de checkout copiado al portapapeles!');
    }).catch(() => {
      alert('No se pudo copiar el enlace');
    });
  };

  const testCheckoutLink = (product) => {
    const checkoutURL = generateCheckoutURL(product);
    window.open(checkoutURL, '_blank');
  };

  return (
    <div className="merchant-dashboard">
      <div className="dashboard-header">
        <h2>Merchant Dashboard</h2>
        <div className="stats-overview">
          <div className="stat-card">
            <h3>Total Sales</h3>
            <p className="stat-value">$38.49</p>
          </div>
          <div className="stat-card">
            <h3>Today's Transactions</h3>
            <p className="stat-value">2</p>
          </div>
          <div className="stat-card">
            <h3>Active Products</h3>
            <p className="stat-value">{products.length}</p>
          </div>
        </div>
      </div>

      <div className="dashboard-tabs">
        <button 
          className={`tab-button ${activeTab === 'products' ? 'active' : ''}`}
          onClick={() => setActiveTab('products')}
        >
          Products & QR Codes
        </button>
        <button 
          className={`tab-button ${activeTab === 'transactions' ? 'active' : ''}`}
          onClick={() => setActiveTab('transactions')}
        >
          Transaction History
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'products' && (
          <div className="products-section">
            <div className="add-product-form">
              <h3>Add New Product</h3>
              <div className="form-grid">
                <input
                  type="text"
                  placeholder="Product Name"
                  value={newProduct.name}
                  onChange={(e) => setNewProduct({...newProduct, name: e.target.value})}
                  required
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Price"
                  value={newProduct.price}
                  onChange={(e) => setNewProduct({...newProduct, price: e.target.value})}
                  required
                />
                <select
                  value={newProduct.currency}
                  onChange={(e) => setNewProduct({...newProduct, currency: e.target.value})}
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="MXN">MXN</option>
                </select>
                <input
                  type="text"
                  placeholder="Product Description (optional)"
                  value={newProduct.description}
                  onChange={(e) => setNewProduct({...newProduct, description: e.target.value})}
                />
                <button onClick={handleAddProduct}>Add Product</button>
              </div>
            </div>

            <div className="products-list">
              <h3>Your Products</h3>
              {products.map(product => (
                <div key={product.id}>
                  <div className="product-card">
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <p>{product.price} {product.currency}</p>
                      {product.description && <p className="product-desc">{product.description}</p>}
                    </div>
                    <div className="product-actions">
                      {product.qrGenerated ? (
                        <div className="qr-status">
                          <span className="status-badge completed">QR Generated</span>
                          <button 
                            className="view-qr-button"
                            onClick={() => toggleQR(product.id)}
                          >
                            {visibleQR === product.id ? 'Hide QR' : 'View QR'}
                          </button>
                          <button 
                            className="download-qr-button"
                            onClick={() => downloadQR(product)}
                          >
                            Download QR
                          </button>
                          <button 
                            className="copy-link-button"
                            onClick={() => copyCheckoutLink(product)}
                          >
                            Copy Link
                          </button>
                          <button 
                            className="test-link-button"
                            onClick={() => testCheckoutLink(product)}
                          >
                            Test Checkout
                          </button>
                        </div>
                      ) : (
                        <button 
                          className="generate-qr-button"
                          onClick={() => generateQR(product.id)}
                        >
                          Generate QR Code
                        </button>
                      )}
                    </div>
                  </div>
                  
                  {visibleQR === product.id && product.qrGenerated && (
                    <div className="qr-container">
                      <h5 className="qr-title">QR Code for {product.name}</h5>
                      <div className="qr-image-container">
                        <img 
                          src={generateQRCodeURL(product)} 
                          alt={`QR Code for ${product.name}`}
                          className="qr-image"
                        />
                      </div>
                      <div className="qr-info">
                        <p><strong>Checkout Information:</strong></p>
                        <p>Product: {product.name}</p>
                        <p>Price: {product.price} {product.currency}</p>
                        <p>When scanned, this QR code will direct customers to:</p>
                        <code className="checkout-url">{generateCheckoutURL(product)}</code>
                        <p><em>Customers will be taken to the checkout page where they can complete their purchase.</em></p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="transactions-section">
            <h3>Recent Transactions</h3>
            <div className="transactions-list">
              {transactions.map(transaction => (
                <div key={transaction.id} className="transaction-card">
                  <div className="transaction-info">
                    <h4>{transaction.product}</h4>
                    <p>{transaction.amount} {transaction.currency}</p>
                    <span className="transaction-date">{transaction.date}</span>
                  </div>
                  <span className={`status-badge ${transaction.status}`}>
                    {transaction.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MerchantDashboard;