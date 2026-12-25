import React, { useState } from 'react';
import mobileLogo from '../../assets/images/mobile-logo.jpg';
import rightArrow from '../../assets/images/right-arrow1.png';
import { Link } from 'react-router-dom';

export default function LoginModal({ isOpen, onClose }) {
  const [mobileNumber, setMobileNumber] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (mobileNumber) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setMobileNumber('');
        if (onClose) onClose();
      }, 1500);
    }
  };

  return (
    <div
      className={`popup-main modal fade login-popup ${isOpen ? 'show d-block' : ''}`}
      id="login-popup"
      tabIndex="-1"
      aria-labelledby="loginModalLabel"
      aria-hidden={!isOpen}
      style={{ backgroundColor: isOpen ? 'rgba(0,0,0,0.5)' : 'transparent' }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content">
          <div className="modal-body">
            <div className="close-btn text-end">
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
                onClick={onClose}
              ></button>
            </div>
            <div className="login-logo text-center">
              <img src={mobileLogo} alt="Gulabi Chori Logo" className="img-fluid" />
            </div>
            <div className="welcome-content text-center">
              <h2 className="mb-0 position-relative">
                <small className="d-block">Welcome</small>
                Gulabi Chori
              </h2>
            </div>
            {submitted ? (
              <div className="alert alert-success text-center my-3" role="alert">
                Login Link / OTP Sent Successfully!
              </div>
            ) : (
              <form className="login-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="InputNumber">Mobile Number</label>
                  <input
                    id="InputNumber"
                    type="number"
                    value={mobileNumber}
                    onChange={(e) => setMobileNumber(e.target.value)}
                    placeholder="Enter Mobile Number"
                    className="form-control number-field"
                    required
                  />
                </div>
                <div className="login-btn">
                  <button type="submit" className="btn btn-primary">
                    <span>
                      Login
                      <img src={rightArrow} alt="arrow" className="img-fluid ms-1" />
                    </span>
                  </button>
                </div>
              </form>
            )}
            <div className="terms-content text-center mt-3">
              <p>
                By continuing, you agree to our <br />
                <Link to="/terms" onClick={onClose}>Terms & Conditions</Link>{' '}
                and{' '}
                <Link to="/privacy" onClick={onClose}>Privacy Policy</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
