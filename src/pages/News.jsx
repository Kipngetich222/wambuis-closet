import React from 'react';
import { newsArticles } from '../data/news';

const News = () => {
  return (
    <section className="section">
      <div className="container">
        <div className="section-title">
          <h2>Hair News & Trends</h2>
          <p>Stay updated with the latest in hair fashion and care</p>
        </div>

        <div className="news-grid">
          {newsArticles.map(article => (
            <div key={article.id} className="news-card">
              <img 
                src={article.image} 
                alt={article.title}
                className="news-image"
              />
              <div className="news-content">
                <div className="news-date">{article.date}</div>
                <h3>{article.title}</h3>
                <p>{article.excerpt}</p>
                <div style={{ marginTop: '15px' }}>
                  <strong>Category:</strong> {article.category}
                </div>
                <button 
                  className="btn btn-secondary"
                  style={{ marginTop: '15px' }}
                  onClick={() => alert(`Reading: ${article.title}`)}
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup Reminder */}
        {/* <div style={{ 
          textAlign: 'center', 
          marginTop: '50px', 
          padding: '40px',
          background: 'linear-gradient(135deg, #C2185B, #E91E63)',
          color: 'white',
          borderRadius: '15px'
        }}>
          <h3>Never Miss an Update!</h3>
          <p style={{ marginBottom: '20px' }}>Subscribe to our newsletter for the latest hair trends and exclusive offers.</p>
          <button 
            className="btn btn-secondary"
            onClick={() => window.scrollTo(0, document.body.scrollHeight)}
          >
            Subscribe Now
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default News;