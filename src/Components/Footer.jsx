import React from 'react';

const Footer = () => {
  return (
    <footer className="text-white py-3" style={{ backgroundColor: '#031b34', fontSize: '0.875rem' }}>
      <div className="container">
        <div className="row gy-3 align-items-start">
          
          {/* Column 1: Brand & Contact Info */}
          <div className="col-12 col-md-6 col-lg-3">
            <div className="d-flex align-items-center mb-2">
              <svg 
                className="me-2" 
                width="24" 
                height="24" 
                viewBox="0 0 24 24" 
                fill="#20c997"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
              <h5 className="fw-bold m-0" style={{ color: '#20c997' }}>Medishop</h5>
            </div>
            <div className="lh-sm">
              <span className="text-white-50 d-block" style={{ fontSize: '0.75rem' }}>24/7 Customer Support</span>
              <p className="fw-bold mb-1">+580-358-6765</p>
              <span className="text-white-50 d-block" style={{ fontSize: '0.75rem' }}>Get Instant Reply</span>
              <p className="fw-bold mb-0">support@Medishop.com</p>
            </div>
          </div>

          {/* Column 2: Our Products */}
          <div className="col-6 col-md-6 col-lg-3">
            <h6 className="fw-bold mb-2">Our Products</h6>
            <ul className="list-unstyled d-flex flex-column gap-1 m-0 opacity-75">
              <li><a href="#bioderma" className="text-info text-decoration-none fw-semibold">Bioderma</a></li>
              <li><a href="#cefim-pro" className="text-white text-decoration-none">Cefim Pro</a></li>
              <li><a href="#double-sofa" className="text-white text-decoration-none">Double Sofa</a></li>
              <li><a href="#fexo" className="text-white text-decoration-none">Fexo30mg/5mg</a></li>
              <li><a href="#sandwich" className="text-white text-decoration-none">Grilled Sandwich</a></li>
              <li><a href="#lab-equipment" className="text-white text-decoration-none">Lab Equipment's 1</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Links */}
          <div className="col-6 col-md-6 col-lg-2">
            <h6 className="fw-bold mb-2">Quick Links</h6>
            <ul className="list-unstyled d-flex flex-column gap-1 m-0 opacity-75">
              <li><a href="#shop" className="text-white text-decoration-none">Shop</a></li>
              <li><a href="#cart" className="text-white text-decoration-none">Cart</a></li>
              <li><a href="#wishlist" className="text-white text-decoration-none">Wishlist</a></li>
              <li><a href="#checkout" className="text-white text-decoration-none">Checkout</a></li>
              <li><a href="#blog" className="text-white text-decoration-none">Blog</a></li>
            </ul>
          </div>

          {/* Column 4: Social & Subscribe */}
          <div className="col-12 col-md-6 col-lg-4">
            <h6 className="fw-bold mb-2">Follow us</h6>
            <div className="d-flex gap-3 mb-3 opacity-75">
              <a href="#facebook" className="text-white text-decoration-none"><i className="bi bi-facebook fs-6"></i></a>
              <a href="#twitter" className="text-white text-decoration-none"><i className="bi bi-twitter fs-6"></i></a>
              <a href="#youtube" className="text-white text-decoration-none"><i className="bi bi-youtube fs-6"></i></a>
              <a href="#linkedin" className="text-white text-decoration-none"><i className="bi bi-linkedin fs-6"></i></a>
            </div>

            <h6 className="fw-bold mb-2">Subscribe</h6>
            <form onSubmit={(e) => e.preventDefault()} className="input-group input-group-sm">
              <input 
                type="email" 
                className="form-control border-0" 
                placeholder="Enter your email" 
                aria-label="Enter your email" 
              />
              <button className="btn btn-primary px-3" type="submit" style={{ backgroundColor: '#4b96f3', borderColor: '#4b96f3' }}>
                <i className="bi bi-arrow-right"></i>
              </button>
            </form>
          </div>

        </div>

        {/* Horizontal Line */}
        <hr className="my-3 text-white opacity-25" />

        {/* Bottom Bar */}
        <div className="row align-items-center opacity-75" style={{ fontSize: '0.75rem' }}>
          <div className="col-md-6 d-flex gap-3 mb-1 mb-md-0">
            <a href="#privacy" className="text-white text-decoration-none">Privacy & Cookies</a>
            <a href="#terms" className="text-white text-decoration-none">Terms & Conditions</a>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="mb-0">&copy; 2026 DroitThemes All Rights Reserved</p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;