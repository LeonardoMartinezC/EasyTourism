// components/RoleSelector.jsx
import React from 'react';
import './RoleSelector.css';

const RoleSelector = ({ onRoleSelect }) => {
  return (
    <div className="role-selector">
      <div className="role-cards-container">
        <div 
          className="role-card" 
          onClick={() => {
            console.log('Merchant clicked'); // Debugging
            onRoleSelect('merchant');
          }}
        >
          <div className="role-icon">🏪</div>
          <h2>I'm a Merchant</h2>
          <p>Register products, generate QR codes, and manage transactions</p>
          <button className="role-select-button">Access Merchant Dashboard</button>
        </div>

        <div 
          className="role-card" 
          onClick={() => {
            console.log('Tourist clicked'); // Debugging
            onRoleSelect('tourist');
          }}
        >
          <div className="role-icon">🧳</div>
          <h2>I'm a Tourist</h2>
          <p>Scan QR codes and make seamless international payments</p>
          <button className="role-select-button">Start Shopping</button>
        </div>
      </div>

      <div className="feature-highlights">
        <h3>Why Easy Tourism?</h3>
        <div className="features-grid">
          <div className="feature">
            <span className="feature-icon">💸</span>
            <h4>Low Fees</h4>
            <p>Save on international transaction costs</p>
          </div>
          <div className="feature">
            <span className="feature-icon">⚡</span>
            <h4>Instant Payments</h4>
            <p>No more waiting for bank transfers</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🌎</span>
            <h4>Multi-Currency</h4>
            <p>Pay in your preferred currency</p>
          </div>
          <div className="feature">
            <span className="feature-icon">🔒</span>
            <h4>Secure</h4>
            <p>Open Payments standard ensures safety</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoleSelector;