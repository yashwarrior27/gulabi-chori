import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import ImageUpload from '../components/ImageUpload';
import necklacesbg1Image from '../assets/images/necklaces-bg1.jpg';
import rightarrow1Image from '../assets/images/right-arrow1.png';

export default function Profile() {
  const [notice, setNotice] = useState('');

  return (
    <>
      <header className="main-header">
        <div className="container-fluid p-0">
          <div className="row align-items-center">
            <div className="col-8">
              <div className="header-left">
                <h1>
                  Profile
                </h1>
                <div className="breadcrumbs-outer">
                  <ul className="nav align-items-center">
                    <li>
                      <Link to="/">
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <img src={rightarrow1Image} alt="" className="img-fluid" />
                    </li>
                    <li>
                      <p>
                        Admin Profile
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-4 text-end">
              <div className="menu-btn">
                <MenuToggle />
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="add-edit profile-outer dash-detail-inner">
        <div className="row">
          <div className="col-md-4 col-sm-6 col-12">
            <ImageUpload initialImage={necklacesbg1Image} label="Change Profile" hint="JPG, PNG (Max 2MB)" />
          </div>
          <div className="col-md-8 col-sm-6 col-12">
            <div className="detail-inner">
              <form onSubmit={(event) => { event.preventDefault(); setNotice('This is a frontend preview. Saving requires a backend connection.'); }}>
                <div className="form-group">
                  <label htmlFor="profile-field-1">
                    Full Name
                  </label>
                  <input id="profile-field-1" type="text" name="field-1" className="form-control" placeholder="Enter Your Name" />
                </div>
                <div className="form-group">
                  <label htmlFor="profile-field-2">
                    Email Address
                  </label>
                  <input id="profile-field-2" type="email" name="field-2" className="form-control" placeholder="Enter Your Email Address" />
                </div>
                <div className="form-group">
                  <label htmlFor="profile-field-3">
                    New Password
                  </label>
                  <input id="profile-field-3" type="password" name="field-3" className="form-control" placeholder="Enter Your New Password" />
                </div>
                <div className="form-group">
                  <label htmlFor="profile-field-4">
                    Confirm Password
                  </label>
                  <input id="profile-field-4" type="password" name="field-4" className="form-control" placeholder="Enter Your Confirm Password" />
                </div>
                <div className="save-btn text-end">
                  <button type="submit" className="btn btn-primary">
                    <span>
                      Save Changes
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      {notice && <div className="preview-notice" role="status">{notice}<button type="button" aria-label="Dismiss message" onClick={() => setNotice('')}>×</button></div>}
    </>
  );
}
