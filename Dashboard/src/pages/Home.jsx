import React from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import menuicon2Image from '../assets/images/menu-icon2.png';
import menuicon4Image from '../assets/images/menu-icon4.png';
import menuicon5Image from '../assets/images/menu-icon5.png';
import menuicon6Image from '../assets/images/menu-icon6.png';
import profileicon1Image from '../assets/images/profile-icon1.png';

export default function Home() {


  return (
    <>
      <header className="main-header">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-lg-8 col-12 order-1">
              <div className="header-left">
                <div className="header-left-inner">
                  <h1>
                    Dashboard
                  </h1>
                  <p>
                    Welcome back, Admin Here's what's happening with your website.
                  </p>
                </div>
                <div className="menu-btn position-absolute">
                  <MenuToggle />
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-12 order-2">
              <div className="head-profile d-flex align-items-center justify-content-end">
                <div className="head-pic">
                  <img src={profileicon1Image} alt="" className="img-fluid" />
                </div>
                <div className="head-name">
                  <p>
                    <b className="d-block">
                      Admin
                    </b>
                    Administrator
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="dash-detail-inner">
        <div className="row">
          <div className="col-md-3 col-sm-6 col-12 more-space">
            <div className="detail-inner d-flex flex-wrap">
              <div className="img-outer order-2">
                <img src={menuicon4Image} alt="" className="img-fluid" />
              </div>
              <div className="content-outer order-1">
                <p>
                  Total Product
                </p>
                <div className="total-count">
                  <h2>
                    45
                  </h2>
                </div>
                <div className="view-btn">
                  <Link className="btn" to="/products">
                    View All
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 col-12 more-space">
            <div className="detail-inner d-flex flex-wrap">
              <div className="img-outer order-2">
                <img src={menuicon2Image} alt="" className="img-fluid" />
              </div>
              <div className="content-outer order-1">
                <p>
                  Total Collection
                </p>
                <div className="total-count">
                  <h2>
                    12
                  </h2>
                </div>
                <div className="view-btn">
                  <Link className="btn" to="/collection">
                    View All
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 col-12 more-space">
            <div className="detail-inner d-flex flex-wrap">
              <div className="img-outer order-2">
                <img src={menuicon5Image} alt="" className="img-fluid" />
              </div>
              <div className="content-outer order-1">
                <p>
                  Gallery Images
                </p>
                <div className="total-count">
                  <h2>
                    86
                  </h2>
                </div>
                <div className="view-btn">
                  <Link className="btn" to="/gallery">
                    View All
                  </Link>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 col-12 more-space">
            <div className="detail-inner d-flex flex-wrap">
              <div className="img-outer order-2">
                <img src={menuicon6Image} alt="" className="img-fluid" />
              </div>
              <div className="content-outer order-1">
                <p>
                  Testimonials
                </p>
                <div className="total-count">
                  <h2>
                    18
                  </h2>
                </div>
                <div className="view-btn">
                  <Link className="btn" to="/testimonials">
                    View All
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
