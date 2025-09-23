


// import React, { useState, useEffect } from 'react';
// import './App.css';
// import MerchantDashboard from './components/MerchantDashboard';
// import TouristInterface from './components/TouristInterface';
// import RoleSelector from './components/RoleSelector';
// import ProductCheckout from './components/ProductCheckout';

// function App() {
//   const [currentView, setCurrentView] = useState('role-selector');
  
//   // Detectar si llegamos desde un QR al cargar la página
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search);
//     if (urlParams.has('id') && urlParams.has('name')) {
//       // Si hay parámetros de producto, mostrar directamente el checkout
//       setCurrentView('checkout');
//     }
//   }, []);

//   const handleRoleSelect = (role) => {
//     console.log('Role selected:', role);
//     setCurrentView(role);
//   };

//   const handleBackToRoleSelect = () => {
//     // Limpiar la URL si venimos de checkout
//     if (currentView === 'checkout') {
//       window.history.pushState({}, '', window.location.pathname);
//     }
//     setCurrentView('role-selector');
//   };

//   console.log('Current view:', currentView);

//   return (
//     <div className="App">
//       <header className="app-header">
//         <h1>Easy Tourism</h1>
//         <p>Seamless International Payments for Travelers</p>
//         {currentView !== 'role-selector' && (
//           <button className="back-button" onClick={handleBackToRoleSelect}>
//             ← {currentView === 'checkout' ? 'Back to Home' : 'Change Role'}
//           </button>
//         )}
//       </header>

//       <main className="app-main">
//         {currentView === 'role-selector' && (
//           <RoleSelector onRoleSelect={handleRoleSelect} />
//         )}
//         {currentView === 'merchant' && <MerchantDashboard />}
//         {currentView === 'tourist' && <TouristInterface />}
//         {currentView === 'checkout' && (
//           <ProductCheckout 
//             isLoggedIn={false}
//             userWallets={[]}
//             onReturn={handleBackToRoleSelect}
//           />
//         )}
//       </main>

//       <footer className="app-footer">
//         <p>Built with Open Payments • Data Miners Team • Interledger Hackathon CDMX 2025</p>
//       </footer>
//     </div>
//   );
// }

// export default App;