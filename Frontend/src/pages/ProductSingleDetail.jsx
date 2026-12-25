import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import necklacesBg from '../assets/images/necklaces-bg1.jpg';
import earringBg from '../assets/images/earring-bg1.jpg';
import ratingImg from '../assets/images/rating-img1.png';
import rightArrow from '../assets/images/right-arrow1.png';

import catDetail1 from '../assets/images/category-detail-img1.png';
import catDetail2 from '../assets/images/category-detail-img2.png';
import catDetail3 from '../assets/images/category-detail-img3.png';
import catDetail4 from '../assets/images/category-detail-img4.png';

import necklacesImg1 from '../assets/images/necklaces-img1.jpg';
import earringImg1 from '../assets/images/earring-img1.jpg';
import bajubandImg1 from '../assets/images/bajuband-img1.jpg';
import rakhdiImg1 from '../assets/images/rakhdi-img1.jpg';
import borlaImg1 from '../assets/images/borla-img1.jpg';

export default function ProductSingleDetail() {
  const images = [necklacesBg, earringBg, necklacesBg, earringBg, necklacesBg];
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('description');
  const [isEnquireOpen, setIsEnquireOpen] = useState(false);
  const [enquireSubmitted, setEnquireSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    location: '',
    productId: 'GC235478',
    message: '',
  });

  const handleEnquireSubmit = (e) => {
    e.preventDefault();
    setEnquireSubmitted(true);
    setTimeout(() => {
      setEnquireSubmitted(false);
      setIsEnquireOpen(false);
    }, 2000);
  };

  return (
    <div className="product-single-detail-page">
      <div className="main-category main-category-inner">
        <div className="container">
          <div className="row">
            {/* Gallery Left */}
            <div className="col-md-6 col-12">
              <div className="product-single" data-aos="flip-right" data-aos-duration="1500">
                <div className="main-img mb-3 text-center rounded overflow-hidden">
                  <img
                    src={images[activeImgIndex]}
                    alt="Royal Heritage Necklace Set"
                    className="img-fluid rounded"
                    style={{ maxHeight: '450px', objectFit: 'cover', width: '100%' }}
                  />
                </div>
                <div className="d-flex justify-content-center gap-2">
                  {images.map((img, idx) => (
                    <div
                      key={idx}
                      onClick={() => setActiveImgIndex(idx)}
                      style={{
                        cursor: 'pointer',
                        border: activeImgIndex === idx ? '2px solid #bf555f' : '1px solid #ddd',
                        borderRadius: '6px',
                        overflow: 'hidden',
                        width: '70px',
                        height: '70px',
                      }}
                    >
                      <img src={img} alt={`thumb-${idx}`} className="img-fluid h-100 w-100" style={{ objectFit: 'cover' }} />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Detail Right */}
            <div className="col-md-6 col-12">
              <div className="product-detail" data-aos="flip-left" data-aos-duration="1500">
                <h3>Royal Heritage Necklace Set</h3>
                <div className="rating-outer">
                  <p className="d-flex flex-wrap align-items-center">
                    <img src={ratingImg} alt="Rating" className="img-fluid me-2" />
                    <span>4.8 (120 Reviews)</span>
                  </p>
                </div>
                <div className="product-code">
                  <h4 className="mb-0 d-flex align-items-center">
                    Product Code - <small className="ms-1">GC235478</small>
                  </h4>
                </div>
                <p>
                  A masterpiece of Rajputi craftsmanship, the Royal Heritage Necklace Set is adorned with polki stones, pearls and rich meenakari work. Inspired by the regal jewellery of Rajasthan, this set adds a touch of royalty to every occasion.
                </p>
                <ul className="mb-3">
                  <li className="d-flex flex-wrap align-items-center justify-content-between">
                    <b>Material</b>
                    <span>Gold Plated</span>
                  </li>
                  <li className="d-flex flex-wrap align-items-center justify-content-between">
                    <b>Stone</b>
                    <span>Natural Gold</span>
                  </li>
                  <li className="d-flex flex-wrap align-items-center justify-content-between">
                    <b>Color</b>
                    <span>Gold, Red, Green</span>
                  </li>
                </ul>
                <div className="price-outer">
                  <h4>
                    ₹24,500 <s>₹32,500</s>
                  </h4>
                </div>
                <div className="enquairy-btn mt-3">
                  <button className="btn btn-primary" onClick={() => setIsEnquireOpen(true)}>
                    <span>Enquire Now</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs Section */}
      <div className="about-category">
        <div className="container">
          <div className="about-category-main" data-aos="zoom-out-down" data-aos-duration="1500">
            <div className="row">
              <div className="col-md-6 col-12 order-1">
                <div className="about-detail-left">
                  <nav>
                    <div className="nav nav-tabs" role="tablist">
                      <button
                        className={`nav-link ${activeTab === 'description' ? 'active' : ''}`}
                        type="button"
                        onClick={() => setActiveTab('description')}
                      >
                        Description
                      </button>
                      <button
                        className={`nav-link ${activeTab === 'details' ? 'active' : ''}`}
                        type="button"
                        onClick={() => setActiveTab('details')}
                      >
                        Details
                      </button>
                    </div>
                  </nav>
                  <div className="tab-content mt-3">
                    {activeTab === 'description' && (
                      <div className="tab-pane fade show active">
                        <h3>Timeless Elegance, Royal Legacy</h3>
                        <p>The Royal Heritage Necklace Set is a tribute to the rich legacy of Rajputi royalty. Each piece is intricately handcrafted by skilled artisans, features radiant polki stones, decorated with delicate pearls enhanced with vibrant meenakari work.</p>
                        <p>Perfect for brides and special occasions designed to make you feel like royalty.</p>
                        <ul className="nav justify-content-center mt-4">
                          <li className="text-center mx-2">
                            <img src={catDetail1} alt="Returnable" className="img-fluid mb-1" />
                            <p><b className="d-block">10 days</b> Returnable</p>
                          </li>
                          <li className="text-center mx-2">
                            <img src={catDetail2} alt="Friendly" className="img-fluid mb-1" />
                            <p><b className="d-block">Skin Friendly</b> Comfortable</p>
                          </li>
                          <li className="text-center mx-2">
                            <img src={catDetail3} alt="Free Delivery" className="img-fluid mb-1" />
                            <p><b className="d-block">Free</b> Delivery</p>
                          </li>
                          <li className="text-center mx-2">
                            <img src={catDetail4} alt="COD" className="img-fluid mb-1" />
                            <p><b className="d-block">Cash on Delivery</b> Transaction</p>
                          </li>
                        </ul>
                      </div>
                    )}

                    {activeTab === 'details' && (
                      <div className="tab-pane fade show active">
                        <h3>Product Overview</h3>
                        <ul className="product-overview">
                          <li>Product Code <b className="d-block">GC235478</b></li>
                          <li>Product Material <b className="d-block">Gold Plated</b></li>
                          <li>Product Stone <b className="d-block">Natural Gold</b></li>
                          <li>Product Color <b className="d-block">Gold, Red, Green</b></li>
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              <div className="col-md-6 col-12 order-2">
                <div className="about-detail-right">
                  <img src={images[activeImgIndex]} alt="Detail Preview" className="img-fluid rounded" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* You May Also Like */}
      <div className="also-like py-5">
        <div className="container">
          <div className="section-heading text-center" data-aos="fade-right" data-aos-duration="1500">
            <h2 className="position-relative">You May Also Like</h2>
          </div>
          <div className="like-main" data-aos="fade-right" data-aos-duration="1500">
            <ul className="nav justify-content-center gap-3">
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/product-detail"><img src={necklacesImg1} alt="Necklaces" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/product-detail">Necklaces</Link></h4>
                  <p>From traditional Rani Haar to elegant choker sets.</p>
                  <Link to="/product-detail" className="btn">40+ Designs</Link>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/product-detail"><img src={earringImg1} alt="Earrings" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/product-detail">Earrings</Link></h4>
                  <p>Jhumkas, Kundan, Meenakari and more in royal designs.</p>
                  <Link to="/product-detail" className="btn">60+ Designs</Link>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/product-detail"><img src={bajubandImg1} alt="Bajuband" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/product-detail">Bajuband</Link></h4>
                  <p>Intricately crafted armlets that showcase royalty.</p>
                  <Link to="/product-detail" className="btn">25+ Designs</Link>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/product-detail"><img src={rakhdiImg1} alt="Rakhdi" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/product-detail">Rakhdi</Link></h4>
                  <p>Traditional forehead ornaments with a royal touch.</p>
                  <Link to="/product-detail" className="btn">30+ Designs</Link>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/product-detail"><img src={borlaImg1} alt="Borla" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/product-detail">Borla</Link></h4>
                  <p>Beautiful Borla for the maang, symbol of grace.</p>
                  <Link to="/product-detail" className="btn">35+ Designs</Link>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Enquire Modal */}
      {isEnquireOpen && (
        <div className="popup-main modal fade enquire-popup show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content">
              <div className="modal-body">
                <div className="close-btn text-end">
                  <button type="button" className="btn-close" onClick={() => setIsEnquireOpen(false)} aria-label="Close"></button>
                </div>
                <div className="welcome-content text-center">
                  <h2 className="position-relative">Enquire Now</h2>
                </div>
                {enquireSubmitted ? (
                  <div className="alert alert-success text-center my-4">
                    Thank you! Your enquiry has been received. We will contact you shortly.
                  </div>
                ) : (
                  <form onSubmit={handleEnquireSubmit}>
                    <div className="form-group mb-3">
                      <label htmlFor="InputName">Name</label>
                      <input
                        id="InputName"
                        type="text"
                        placeholder="Enter Name"
                        className="form-control name-field"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="InputNumber">Mobile Number</label>
                      <input
                        id="InputNumber"
                        type="number"
                        placeholder="Enter Mobile Number"
                        className="form-control number-field"
                        value={formData.mobile}
                        onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="InputLocation">Location</label>
                      <input
                        id="InputLocation"
                        type="text"
                        placeholder="Enter Location"
                        className="form-control location-field"
                        value={formData.location}
                        onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="InputId">Product ID</label>
                      <input
                        id="InputId"
                        type="text"
                        placeholder="Enter Product ID"
                        className="form-control id-field"
                        value={formData.productId}
                        onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <label htmlFor="InputMessage">Message</label>
                      <textarea
                        id="InputMessage"
                        className="form-control message-field"
                        placeholder="Enter Message"
                        rows="3"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      ></textarea>
                    </div>
                    <div className="login-btn submit-btn text-center mt-4">
                      <button type="submit" className="btn btn-primary">
                        <span>
                          Submit
                          <img src={rightArrow} alt="Submit" className="img-fluid ms-1" />
                        </span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
