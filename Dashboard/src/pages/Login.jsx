import { authRequest } from '../auth';
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import logoImage from '../assets/images/logo.png';

export default function Login() {
  const [notice, setNotice] = useState('');
  const navigate = useNavigate();

  const [pending, setPending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setPending(true);
    setNotice('');
    try {
      await authRequest('login', {
        email: form.get('email'),
        password: form.get('password'),
        remember: form.has('remember'),
      });
      navigate('/', { replace: true });
    } catch (error) {
      setNotice(error instanceof TypeError ? 'Cannot reach the login server.' : error.message);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="login-main">
        <div className="container">
          <div className="login-outer">
            <div className="logo-outer text-center">
              <img src={logoImage} alt="" className="img-fluid" />
            </div>
            <div className="welcome-test text-center">
              <h1>
                Welcome Back
              </h1>
              <p>
                Sign in to continue to your dashboard
              </p>
            </div>
            <form className="login-form" onSubmit={submit}>
              <div className="form-group">
                <label htmlFor="login-field-1">
                  Email Address
                </label>
                <input id="login-field-1" type="email" name="email" placeholder="Enter Your Email Address" className="form-control" required autoComplete="email" />
              </div>
              <div className="form-group">
                <label htmlFor="login-field-2">
                  Password
                </label>
                <input id="login-field-2" type="password" name="password" placeholder="Enter Your Password" className="form-control" required autoComplete="current-password" />
              </div>
              <div className="remember-forgot d-flex flex-wrap">
                <div className="form-check">
                  <input type="checkbox" name="remember" className="form-check-input" id="exampleCheck1" />
                  <label className="form-check-label" htmlFor="exampleCheck1">
                    Remember Me
                  </label>
                </div>
                <div className="forgot-pass">
                  <a href="#" onClick={(event) => { event.preventDefault(); setNotice('Password recovery is not connected yet. Please contact your administrator.'); }}>
                    Forgot Password ?
                  </a>
                </div>
              </div>
              <div className="sign-btn text-center">
                <button type="submit" disabled={pending} className="btn btn-primary">
                  <span>
                    {pending ? 'Signing in…' : 'Sign In'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
      {notice && <div className="preview-notice" role="status">{notice}<button type="button" aria-label="Dismiss message" onClick={() => setNotice('')}>×</button></div>}
    </>
  );
}
