import React from "react";
import footerLogo from '../assets/kodwil-footer-logo.svg';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <img src={footerLogo} alt="Kodwil" className="footer-logo" />

        <div className="footer-social d-flex align-items-center">
          <span>Follow Us</span>
          <ul className="list-unstyled">
            <li><a href="#"><i className="fab fa-facebook-f"></i></a></li>
            <li><a href="#"><i className="fab fa-twitter"></i></a></li>
            <li><a href="#"><i className="fab fa-instagram"></i></a></li>
            <li><a href="#"><i className="fab fa-linkedin-in"></i></a></li>
          </ul>
        </div>
      </div>

      <div className="footer-middle ">
        <div className="footer-col">
          <h4 className="">Subscribe</h4>
          <div className="subscription-box">
            <input type="email" placeholder="Your e-mail" />
            <button>Send <i className="fas fa-arrow-right"></i></button>
          </div>
          <p className="small-text">Subscribe to our newsletter to receive our weekly feed.</p>
        </div>

        <div className="footer-col">
          <h4>Discover</h4>
          <ul>
            <li><a href="#">Homes for Rent</a></li>
            <li><a href="#">Homes for Sale</a></li>
            <li><a href="#">Property Maintenance</a></li>
            <li><a href="#">Documentation Services</a></li>
            <li><a href="#">Tenant Maintenance Requests</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="#">About</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms & Conditions</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>info@kodwil.com <br /> +1 510 5205 664</p>
        </div>
      </div>
      <div className="footer-bottom ">
        <p>Copyright © 2025 | Sanctum Digital Solutions</p>
      </div>
    </footer>
  );
};

export default Footer;
