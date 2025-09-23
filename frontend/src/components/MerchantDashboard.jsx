// components/MerchantDashboard.js
import React, { useState } from 'react';
import './MerchantDashboard.css';

const MerchantDashboard = () => {
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([
    { id: 1, name: 'Handcrafted Souvenir', price: 25.99, currency: 'USD', qrGenerated: true },
    { id: 2, name: 'Local Coffee Pack', price: 12.50, currency: 'USD', qrGenerated: true },
    { id: 3, name: 'Traditional Shawl', price: 45.00, currency: 'USD', qrGenerated: false }
  ]);

  const [transactions, setTransactions] = useState([
    { id: 1, product: 'Handcrafted Souvenir', amount: 25.99, currency: 'USD', date: '2025-09-22', status: 'completed' },
    { id: 2, product: 'Local Coffee Pack', amount: 12.50, currency: 'EUR', date: '2025-09-21', status: 'completed' }
  ]);

  const [newProduct, setNewProduct] = useState({ name: '', price: '', currency: 'USD' });

  const handleAddProduct = (e) => {
    e.preventDefault();
    const product = {
      id: products.length + 1,
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      currency: newProduct.currency,
      qrGenerated: false
    };
    setProducts([...products, product]);
    setNewProduct({ name: '', price: '', currency: 'USD' });
  };

  const generateQR = (productId) => {
    setProducts(products.map(product => 
      product.id === productId ? { ...product, qrGenerated: true } : product
    ));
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
              <form onSubmit={handleAddProduct}>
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
                <button type="submit">Add Product</button>
              </form>
            </div>

            <div className="products-list">
              <h3>Your Products</h3>
              {products.map(product => (
                <div key={product.id} className="product-card">
                  <div className="product-info">
                    <h4>{product.name}</h4>
                    <p>{product.price} {product.currency}</p>
                  </div>
                  <div className="product-actions">
                    {product.qrGenerated ? (
                      <div className="qr-status">
                        <span className="status-badge completed">QR Generated</span>
                        <button className="view-qr-button">View QR</button>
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