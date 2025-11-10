// import React, { useState } from 'react';
// import '../styles/components.css';

// const Newsletter = () => {
//   const [email, setEmail] = useState('');

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     alert(`Thank you for subscribing with: ${email}`);
//     setEmail('');
//   };

//   return (
//     <div className="newsletter">
//       <div className="container">
//         <div className="newsletter-content">
//           <h3>Stay Updated with Wambui's Closet</h3>
//           <p>Subscribe to our newsletter for the latest hair trends, products, and exclusive offers!</p>
//           <form onSubmit={handleSubmit} className="newsletter-form">
//             <input
//               type="email"
//               placeholder="Enter your email address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <button type="submit" className="btn btn-primary">Subscribe</button>
//           </form>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Newsletter;

import React from 'react';
import '../styles/components.css';

const Newsletter = () => {
  return (
    <div className="newsletter">
      <div className="container">
        <div className="newsletter-content">
          <h3>Connect With Wambui's Closet</h3>
          <p>Follow us on social media for the latest hair trends, products, and exclusive offers!</p>
          <div className="social-links">
            <a 
              href="https://facebook.com/yourpage" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link facebook"
            >
              Facebook
            </a>
            <a 
              href="https://wa.me/yournumber" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link whatsapp"
            >
              WhatsApp
            </a>
            <a 
              href="https://instagram.com/yourprofile" 
              target="_blank" 
              rel="noopener noreferrer"
              className="social-link instagram"
            >
              Instagram
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Newsletter;