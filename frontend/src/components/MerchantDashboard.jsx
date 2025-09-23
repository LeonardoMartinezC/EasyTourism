// components/MerchantDashboard.jsx
import React, { useState, useEffect, useCallback } from 'react';
import './MerchantDashboard.css';


const API_URL = 'http://localhost:3000/products'; // ⚠️ Asegúrate de que esta URL coincida con la de tu servidor

const handleResponse = async (response) => {
    const data = await response.json();
    if (!response.ok) {
        return { success: false, error: data.error || 'Something went wrong.' };
    }
    return { success: true, data };
};

const getProductsByUser = async (userId) => {
    try {
        // ✅ Ruta corregida para coincidir con el backend
        const response = await fetch(`${API_URL}/product/${userId}`); 
        return await handleResponse(response);
    } catch (error) {
        console.error('Error fetching products by user ID:', error);
        return { success: false, error: 'No se encontraron Productos.' };
    }
};

const createProduct = async (productData) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(productData),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error creating product:', error);
        return { success: false, error: 'Could not create product.' };
    }
};

const updateProduct = async (productId, updates) => {
    try {
        const response = await fetch(`${API_URL}/${productId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updates),
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error updating product:', error);
        return { success: false, error: 'Could not update product.' };
    }
};

const deleteProduct = async (productId) => {
    try {
        const response = await fetch(`${API_URL}/${productId}`, {
            method: 'DELETE',
        });
        return await handleResponse(response);
    } catch (error) {
        console.error('Error deleting product:', error);
        return { success: false, error: 'Could not delete product.' };
    }
};

const MerchantDashboard = ({ user }) => {
    const [activeTab, setActiveTab] = useState('products');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [newProduct, setNewProduct] = useState({
        name: '',
        price: '',
        currency: 'USD',
        description: ''
    });
    const [visibleQR, setVisibleQR] = useState(null);

    // 🆕 La función para cargar productos ahora está envuelta en useCallback
    const loadUserProducts = useCallback(async () => {
        try {
            setLoading(true);
            setError('');
            const result = await getProductsByUser(user.id);
            if (result.success) {
                setProducts(result.data);
            } else {
                setProducts([]); // ⚠️ Aseguramos que la lista se vacíe en caso de error
                setError(result.error);
            }
        } catch (err) {
            setError('Error al cargar tus productos');
            console.error('Error:', err);
        } finally {
            setLoading(false);
        }
    }, [user]); // ⚠️ Dependencia del useCallback

    // Cargar productos del usuario al iniciar o cuando el usuario cambia
    useEffect(() => {
        if (user && user.id) {
            loadUserProducts();
        }
    }, [user, loadUserProducts]); // ⚠️ Dependencias del useEffect

    // 🆕 La función para actualizar productos ahora está en uso
    const handleUpdateProduct = useCallback(async (productId, updates) => {
        try {
            const result = await updateProduct(productId, updates);
            if (result.success) {
                setProducts(prev => prev.map(p =>
                    p._id === productId ? { ...p, ...updates } : p
                ));
                setError('');
                alert('Producto actualizado con éxito!');
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('Error al actualizar producto');
            console.error('Error:', err);
        }
    }, []);

    // 🆕 Resto de funciones...
    const generateCheckoutURL = (product) => {
        const baseURL = window.location.origin;
        const params = new URLSearchParams({
            id: product._id,
            name: product.name || 'Producto',
            price: product.price,
            currency: product.currency || 'USD',
            description: product.description || ''
        });
        return `${baseURL}/checkout?${params.toString()}`;
    };

    const generateQRCodeURL = (product) => {
        const checkoutURL = generateCheckoutURL(product);
        return `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(checkoutURL)}`;
    };

    const handleAddProduct = async (e) => {
        e.preventDefault();
        if (!newProduct.name || !newProduct.price) {
            setError('Por favor completa nombre y precio');
            return;
        }

        if (!user || !user.id) {
            setError('Debes estar logueado para crear productos');
            return;
        }

        try {
            const productData = {
                name: newProduct.name,
                price: parseFloat(newProduct.price),
                currency: newProduct.currency,
                description: newProduct.description,
                userId: user.id
            };

            const result = await createProduct(productData);
            if (result.success) {
                await loadUserProducts();
                setNewProduct({ name: '', price: '', currency: 'USD', description: '' });
                setError('');
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('Error al crear producto');
            console.error('Error:', err);
        }
    };

    const handleDeleteProduct = async (productId) => {
        if (!window.confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            return;
        }
        try {
            const result = await deleteProduct(productId);
            if (result.success) {
                await loadUserProducts();
            } else {
                setError(result.error);
            }
        } catch (err) {
            setError('Error al eliminar producto');
            console.error('Error:', err);
        }
    };

    const generateQR = (productId) => {
        setProducts(products.map(product =>
            product._id === productId ? { ...product, qrGenerated: true } : product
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

    if (loading) {
        return (
            <div className="merchant-dashboard">
                <div className="loading">Cargando tus productos...</div>
            </div>
        );
    }

    return (
        <div className="merchant-dashboard">
            <div className="dashboard-header">
                <h2>Merchant Dashboard</h2>
                <div className="stats-overview">
                    <div className="stat-card">
                        <h3>Total Products</h3>
                        <p className="stat-value">{products.length}</p>
                    </div>
                    <div className="stat-card">
                        <h3>Usuario</h3>
                        <p className="stat-value">{user?.name || 'Merchant'}</p>
                    </div>
                    <div className="stat-card">
                        <h3>ID Usuario</h3>
                        <p className="stat-value" style={{ fontSize: '0.8rem' }}>{user?.id}</p>
                    </div>
                </div>
            </div>

            {error && (
                <div className="error-message">
                    ⚠️ {error}
                    <button onClick={() => setError('')} className="close-error">×</button>
                </div>
            )}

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
                                    onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                    required
                                />
                                <input
                                    type="number"
                                    step="0.01"
                                    placeholder="Price"
                                    value={newProduct.price}
                                    onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                    required
                                />
                                <select
                                    value={newProduct.currency}
                                    onChange={(e) => setNewProduct({ ...newProduct, currency: e.target.value })}
                                >
                                    <option value="USD">USD</option>
                                    <option value="EUR">EUR</option>
                                    <option value="MXN">MXN</option>
                                </select>
                                <input
                                    type="text"
                                    placeholder="Product Description (optional)"
                                    value={newProduct.description}
                                    onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                />
                                <button onClick={handleAddProduct} disabled={!user}>
                                    {user ? 'Add Product' : 'Login Required'}
                                </button>
                            </div>
                        </div>

                        <div className="products-list">
                            <h3>Your Products ({products.length})</h3>

                            {products.length === 0 ? (
                                <div className="no-products">
                                    <p>No tienes productos aún. ¡Crea tu primer producto!</p>
                                </div>
                            ) : (
                                products.map(product => (
                                    <div key={product._id}>
                                        <div className="product-card">
                                            <div className="product-info">
                                                <h4>{product.name || 'Producto sin nombre'}</h4>
                                                <p>{product.price} {product.currency || 'USD'}</p>
                                                {product.description && (
                                                    <p className="product-desc">{product.description}</p>
                                                )}
                                                <small>ID: {product._id}</small>
                                            </div>
                                            <div className="product-actions">
                                                {product.qrGenerated ? (
                                                    <div className="qr-status">
                                                        <span className="status-badge completed">QR Generated</span>
                                                        <button
                                                            className="view-qr-button"
                                                            onClick={() => toggleQR(product._id)}
                                                        >
                                                            {visibleQR === product._id ? 'Hide QR' : 'View QR'}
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
                                                    <div className="qr-actions">
                                                        <button
                                                            className="generate-qr-button"
                                                            onClick={() => generateQR(product._id)}
                                                        >
                                                            Generate QR Code
                                                        </button>
                                                        <button
                                                            className="delete-product-button"
                                                            onClick={() => handleDeleteProduct(product._id)}
                                                        >
                                                            Delete
                                                        </button>
                                                        {/* 🆕 Botón de prueba para la función de actualización */}
                                                        <button
                                                            className="update-product-button"
                                                            onClick={() => {
                                                                const newName = prompt('Enter new name for product:');
                                                                if (newName) {
                                                                    handleUpdateProduct(product._id, { name: newName });
                                                                }
                                                            }}
                                                        >
                                                            Update Name
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {visibleQR === product._id && product.qrGenerated && (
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
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                )}

                {activeTab === 'transactions' && (
                    <div className="transactions-section">
                        <h3>Transaction History</h3>
                        <div className="coming-soon">
                            <p>🚧 Feature en desarrollo - Próximamente 🚧</p>
                            <p>Aquí podrás ver el historial de transacciones de tus productos.</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MerchantDashboard;