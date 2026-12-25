import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import emailIcon from '../../assets/images/email-icon1.png';
import logo from '../../assets/images/logo.png';
import instaIcon from '../../assets/images/instagram-icon1.png';
import fbIcon from '../../assets/images/facebook-icon1.png';
import tgIcon from '../../assets/images/telegram-icon1.png';
import ytIcon from '../../assets/images/youtube-icon1.png';
import astIcon from '../../assets/images/ast-icon.png';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  return (
    <>
      <footer className="main-footer">
        <div className="container">
          <div className="newslatter-main">
            <div className="row align-items-center" data-aos="zoom-out-right" data-aos-duration="1500">
              <div className="col-md-7 col-12">
                <div className="newslatter-left d-flex flex-wrap align-items-center">
                  <div className="img-outer">
                    <img src={emailIcon} alt="Email icon" className="img-fluid" />
                  </div>
                  <div className="content-outer">
                    <h2>Join Our Exclusive Circle</h2>
                    <p>Be the first to know about new collection, exclusive offers and more.</p>
                  </div>
                </div>
              </div>
              <div className="col-md-5 col-12">
                <div className="newslatter-right">
                  {subscribed ? (
                    <div className="text-success font-weight-bold">Thank you for subscribing!</div>
                  ) : (
                    <form className="position-relative" onSubmit={handleSubscribe}>
                      <div className="form-group mb-0">
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Enter your email"
                          className="form-control"
                          required
                        />
                      </div>
                      <div className="subscribe-btn text-end position-absolute" style={{ top: '6px', right: '6px' }}>
                        <button type="submit" className="btn btn-primary">
                          <span>Subscribe</span>
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="footer-outer" data-aos="fade-down" data-aos-duration="1500">
            <div className="row">
              <div className="col-lg-3 col-md-3 col-sm-6 col-12">
                <div className="footer-logosocial">
                  <div className="logo-outer">
                    <img src={logo} alt="Gulabi Chori" className="img-fluid" />
                  </div>
                  <div className="footer-para">
                    <p>Timeless jewellery crafted with passion and perfection. Made to celebrate every moment of your life.</p>
                  </div>
                  <div className="footer-social">
                    <ul className="nav">
                      <li>
                        <a href="https://www.instagram.com/gulabi.chori/?hl=en" target="_blank" rel="noopener noreferrer">
                          <img src={instaIcon} alt="Instagram" className="img-fluid" />
                        </a>
                      </li>
                      <li>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
                          <img src={fbIcon} alt="Facebook" className="img-fluid" />
                        </a>
                      </li>
                      <li>
                        <a href="https://telegram.org" target="_blank" rel="noopener noreferrer">
                          <img src={tgIcon} alt="Telegram" className="img-fluid" />
                        </a>
                      </li>
                      <li>
                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer">
                          <img src={ytIcon} alt="YouTube" className="img-fluid" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-3 col-sm-3 col-6 text-center">
                <div className="footer-link shop-link">
                  <h6>Shop</h6>
                  <ul>
                    <li><Link to="/product">Rings</Link></li>
                    <li><Link to="/product">Necklaces</Link></li>
                    <li><Link to="/product">Earrings</Link></li>
                    <li><Link to="/product">Bracelets</Link></li>
                    <li><Link to="/product">Bangles</Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-3 col-sm-3 col-6 text-center">
                <div className="footer-link collection-link">
                  <h6>Collections</h6>
                  <ul>
                    <li><Link to="/collection">Heritage</Link></li>
                    <li><Link to="/collection">Bridal</Link></li>
                    <li><Link to="/collection">Contemporary</Link></li>
                    <li><Link to="/collection">Silver</Link></li>
                    <li><Link to="/collection">Polki</Link></li>
                  </ul>
                </div>
              </div>
              <div className="col-lg-3 col-md-3 col-sm-6 col-12 text-center">
                <div className="footer-link company-link">
                  <h6>Company</h6>
                  <ul>
                    <li><Link to="/about-us">About Us</Link></li>
                    <li><Link to="/product">Product</Link></li>
                    <li><Link to="/contact-us">Contact Us</Link></li>
                    <li><Link to="/terms">Terms & Condition</Link></li>
                    <li><Link to="/privacy">Privacy Policy</Link></li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>

      <div className="copyright-main">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 col-12">
              <div className="copyright-left">
                <p>© 2026 Gulabi Chori | All Rights Reserved</p>
              </div>
            </div>
            <div className="col-md-6 col-12">
              <div className="tech-partner d-flex align-items-center justify-content-end">
                <p className="mb-0 me-2">Design & Developed by</p>
                <div className="tech-img d-flex align-items-center">
                  <img src={astIcon} alt="Advait Softech" className="img-fluid me-1" />
                  <p className="mb-0">
                    <a href="https://advaitsoftech.com/" target="_blank" rel="noopener noreferrer">
                      <b>Advait Softech</b>
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
