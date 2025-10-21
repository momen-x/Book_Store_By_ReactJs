import "./footer.css";

import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import XIcon from "@mui/icons-material/X";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="footer">
      {/* Social Media Section */}
      <div className="footer-social-media">
        <div className="footer-social-media-content">
          <h3 className="footer-social-media-text">
            Follow us on Social Media
          </h3>
          <div className="footer-social-media-icons">
            <a
              href="https://facebook.com"
              className="footer-social-media-icon"
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-facebook-f">
                <FacebookIcon />
              </i>
            </a>
            <a
              href="https://instagram.com"
              className="footer-social-media-icon"
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-instagram">
                <InstagramIcon />
              </i>
            </a>
            <a
              href="https://twitter.com"
              className="footer-social-media-icon"
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-twitter">
                <XIcon />
              </i>
            </a>
            <a
              href="https://linkedin.com"
              className="footer-social-media-icon"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-linkedin-in">
                <LinkedInIcon />
              </i>
            </a>
            <a
              href="https://youtube.com"
              className="footer-social-media-icon"
              aria-label="YouTube"
              target="_blank"
              rel="noopener noreferrer"
            >
              <i className="fab fa-youtube">
                <YouTubeIcon />
              </i>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="footer-main">
        <div className="footer-container">
          {/* Company Info */}
          <div className="footer-section">
            <h4 className="footer-title">BookStore</h4>
            <p className="footer-description">
              Your one-stop destination for all your reading needs. Discover new
              worlds, explore different perspectives, and immerse yourself in
              the joy of reading.
            </p>
            <div className="footer-contact">
              <p>📧 bookinfo@bookstore.com</p>
              <p>📞 +1 (555) 123-4567</p>
              <p>📍 123 Alnaser Street, Gaza City</p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4 className="footer-title">Quick Links</h4>
            <ul className="footer-links">
              <li>
                <Link to="#">Home</Link>
              </li>
              <li>
                <Link to="#">All Books</Link>
              </li>
              <li>
                <Link to="#">Bestsellers</Link>
              </li>
              <li>
                <Link to="#">New Releases</Link>
              </li>
              <li>
                <Link to="#">Categories</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-section">
            <h4 className="footer-title">Customer Service</h4>
            <ul className="footer-links">
              <li>
                <Link to="#">Shipping Info</Link>
              </li>
              <li>
                <Link to="#">Returns & Exchanges</Link>
              </li>
              <li>
                <Link to="#">FAQ</Link>
              </li>
              <li>
                <Link to="#">Privacy Policy</Link>
              </li>
              <li>
                <Link to="#">Terms of Service</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-section">
            <h4 className="footer-title">Newsletter</h4>
            <p className="footer-newsletter-text">
              Subscribe to get updates on new arrivals, special offers and other
              discount information.
            </p>
            <div className="footer-newsletter">
              <input
                type="email"
                placeholder="Enter your email"
                className="footer-newsletter-input"
              />
              <button className="footer-newsletter-button">Subscribe</button>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="footer-container">
          <div className="footer-bottom-content">
            <p>&copy; 2024 BookStore. All rights reserved.</p>
            <div className="footer-payment-methods">
              <span className="payment-icon">💳</span>
              <span className="payment-icon">🛡️</span>
              <span className="payment-icon">📱</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
