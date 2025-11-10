import React from 'react';
import '../styles/components.css';

const ProductCard = ({ product, addToCart }) => {
  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        <div className="product-overlay">
          <button 
            className="btn btn-primary quick-view"
            onClick={() => addToCart(product)}
          >
            Add to Cart
          </button>
        </div>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-category">{product.category}</p>
        <p className="product-description">{product.description}</p>
        <div className="product-price">
          <span className="current-price">KSh {product.price}</span>
          {product.originalPrice && (
            <span className="original-price">KSh {product.originalPrice}</span>
          )}
        </div>
        <div className="product-rating">
          {'⭐'.repeat(product.rating)}
          <span>({product.reviews})</span>
        </div>
        <button 
          className="btn btn-primary add-to-cart-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;