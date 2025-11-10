import React from 'react';
import { Link } from 'react-router-dom';

const CartPage = ({ cart, removeFromCart, updateQuantity, getCartTotal }) => {
  if (cart.length === 0) {
    return (
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🛒</div>
            <h2>Your Cart is Empty</h2>
            <p style={{ marginBottom: '30px' }}>Start shopping to add items to your cart</p>
            <Link to="/products" className="btn btn-primary">Continue Shopping</Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Shopping Cart</h2>
          <p>Review your items and proceed to checkout</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
          {/* Cart Items */}
          <div>
            {cart.map(item => (
              <div key={item.id} style={{ 
                display: 'flex', 
                gap: '20px', 
                padding: '20px', 
                border: '1px solid #e0e0e0', 
                borderRadius: '10px',
                marginBottom: '20px',
                background: 'white'
              }}>
                <img 
                  src={item.image} 
                  alt={item.name}
                  style={{ width: '120px', height: '120px', objectFit: 'cover', borderRadius: '8px' }}
                />
                <div style={{ flex: 1 }}>
                  <h3 style={{ marginBottom: '10px' }}>{item.name}</h3>
                  <p style={{ color: '#666', marginBottom: '10px' }}>{item.category}</p>
                  <p style={{ fontSize: '1.2rem', fontWeight: '600', color: '#C2185B', marginBottom: '15px' }}>
                    KSh {item.price}
                  </p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        style={{ 
                          width: '30px', 
                          height: '30px', 
                          borderRadius: '50%', 
                          background: '#f5f5f5',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        -
                      </button>
                      <span style={{ fontWeight: '500' }}>{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        style={{ 
                          width: '30px', 
                          height: '30px', 
                          borderRadius: '50%', 
                          background: '#f5f5f5',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center'
                        }}
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ 
                        background: 'none', 
                        color: '#ff4444',
                        marginLeft: 'auto'
                      }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div style={{ 
            padding: '30px', 
            background: 'white', 
            border: '1px solid #e0e0e0',
            borderRadius: '10px',
            height: 'fit-content'
          }}>
            <h3 style={{ marginBottom: '20px', color: '#C2185B' }}>Order Summary</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Subtotal:</span>
                <span>KSh {getCartTotal()}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Shipping:</span>
                <span>KSh 200</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                <span>Tax:</span>
                <span>KSh {(getCartTotal() * 0.16).toFixed(2)}</span>
              </div>
              <hr style={{ margin: '15px 0' }} />
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '1.2rem' }}>
                <span>Total:</span>
                <span>KSh {(getCartTotal() + 200 + getCartTotal() * 0.16).toFixed(2)}</span>
              </div>
            </div>

            <button className="btn btn-primary" style={{ width: '100%', marginBottom: '15px' }}>
              Proceed to Checkout
            </button>
            <Link to="/products" className="btn btn-secondary" style={{ width: '100%', display: 'block', textAlign: 'center' }}>
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CartPage;