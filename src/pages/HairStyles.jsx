import React from 'react';
import { hairstyles } from '../data/hairstyles';

const HairStyles = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Hair Style Inspiration</h2>
          <p>Discover the latest hair trends and find your perfect style</p>
        </div>

        <div className="hairstyles-grid">
          {hairstyles.map(style => (
            <div key={style.id} className="hairstyle-card">
              <img 
                src={style.image} 
                alt={style.name}
                className="hairstyle-image"
              />
              <div className="hairstyle-info">
                <h3>{style.name}</h3>
                <p><strong>Hair Type:</strong> {style.hairType}</p>
                <p><strong>Maintenance:</strong> {style.maintenance}</p>
                <p><strong>Duration:</strong> {style.duration}</p>
                <p>{style.description}</p>
                <div style={{ marginTop: '15px' }}>
                  <strong>Best For:</strong> {style.bestFor}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Style Guide Section */}
        <div style={{ marginTop: '80px', background: '#f8f9fa', padding: '40px', borderRadius: '15px' }}>
          <h3 style={{ textAlign: 'center', marginBottom: '30px', color: '#C2185B' }}>Hair Style Guide</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '30px' }}>
            <div>
              <h4>Choosing the Right Style</h4>
              <p>Consider your face shape, lifestyle, and maintenance preferences when selecting a hair style.</p>
            </div>
            <div>
              <h4>Maintenance Tips</h4>
              <p>Regular washing, proper storage, and gentle styling will extend the life of your hair products.</p>
            </div>
            <div>
              <h4>Professional Advice</h4>
              <p>Visit our store or contact us for personalized recommendations based on your needs.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HairStyles;