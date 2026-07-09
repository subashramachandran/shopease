import React from 'react'

function Footer() {
    return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <div className="container">
        <div className="row">

          {/* Brand */}
          <div className="col-md-3 mb-4">
            <h5 className="fw-bold">ShopEase</h5>
            <p className="text-light-emphasis">
              Your one-stop destination for quality products at affordable
              prices.
            </p>
          </div>

          {/* Shop */}
          <div className="col-md-3 mb-4">
            <h5>Shop</h5>
            <ul className="list-unstyled">
              <li><a href="/" className="text-light text-decoration-none">Home</a></li>
              <li><a href="/products" className="text-light text-decoration-none">Products</a></li>
              <li><a href="/categories" className="text-light text-decoration-none">Categories</a></li>
              <li><a href="/offers" className="text-light text-decoration-none">Offers</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="col-md-3 mb-4">
            <h5>Customer Service</h5>
            <ul className="list-unstyled">
              <li><a href="/contact" className="text-light text-decoration-none">Contact Us</a></li>
              <li><a href="/faq" className="text-light text-decoration-none">FAQ</a></li>
              <li><a href="/returns" className="text-light text-decoration-none">Returns</a></li>
              <li><a href="/privacy" className="text-light text-decoration-none">Privacy Policy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-3 mb-4">
            <h5>Contact</h5>
            <p className="mb-1">📍 Chennai, India</p>
            <p className="mb-1">📞 +91 98765 43210</p>
            <p>✉ support@shopease.com</p>

            <div>
              <a href="#" className="text-light me-3">
                <i className="bi bi-facebook"></i>
              </a>
              <a href="#" className="text-light me-3">
                <i className="bi bi-instagram"></i>
              </a>
              <a href="#" className="text-light">
                <i className="bi bi-twitter-x"></i>
              </a>
            </div>
          </div>

        </div>

        <hr className="border-secondary" />

        <div className="text-center">
          <p className="mb-0">
            © {new Date().getFullYear()} ShopEase. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};
  

export default Footer