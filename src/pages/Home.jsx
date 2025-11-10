import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { featuredProducts } from '../data/products';

const Home = ({ addToCart }) => {
  return (
    <>
      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h1>Discover Your Perfect Hair Style</h1>
          <p>Premium quality wigs and hair products that enhance your natural beauty. Shop the latest trends in hair fashion with Wambui's Closet.</p>
          <div className="hero-buttons">
            <Link to="/products" className="btn btn-primary">Shop Now</Link>
            <Link to="/hairstyles" className="btn btn-secondary">Explore Styles</Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-title">
            <h2>Featured Products</h2>
            <p>Discover our most popular hair products loved by customers</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                addToCart={addToCart}
              />
            ))}
          </div>
          <div style={{ textAlign: 'center', marginTop: '40px' }}>
            <Link to="/products" className="btn btn-secondary">View All Products</Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section" style={{ background: '#f8f9fa' }}>
        <div className="container">
          <div className="section-title">
            <h2>Why Choose Wambui's Closet?</h2>
          </div>
          <div className="features-grid" style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
            gap: '30px',
            textAlign: 'center'
          }}>
            <div className="feature">
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🌟</div>
              <h3>Premium Quality</h3>
              <p>All our products are made from the finest materials ensuring durability and natural look.</p>
            </div>
            <div className="feature">
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🚚</div>
              <h3>Fast Delivery</h3>
              <p>Free delivery within Nairobi. Quick and reliable shipping across Kenya.</p>
            </div>
            <div className="feature">
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>💝</div>
              <h3>Expert Support</h3>
              <p>Get professional advice on choosing the perfect hair style for you.</p>
            </div>
            {/* <div className="feature">
              <div style={{ fontSize: '3rem', marginBottom: '20px' }}>🔄</div>
              <h3>Easy Returns</h3>
              <p>30-day return policy for all unused products in original packaging.</p>
            </div> */}
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;