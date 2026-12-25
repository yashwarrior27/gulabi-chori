import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import necklacesBg from '../assets/images/necklaces-bg1.jpg';
import earringBg from '../assets/images/earring-bg1.jpg';
import ratingImg from '../assets/images/rating-img1.png';

import catDetail1 from '../assets/images/category-detail-img1.png';
import catDetail2 from '../assets/images/category-detail-img2.png';
import catDetail3 from '../assets/images/category-detail-img3.png';
import catDetail4 from '../assets/images/category-detail-img4.png';

import necklacesImg1 from '../assets/images/necklaces-img1.jpg';
import earringImg1 from '../assets/images/earring-img1.jpg';
import bajubandImg1 from '../assets/images/bajuband-img1.jpg';
import rakhdiImg1 from '../assets/images/rakhdi-img1.jpg';
import borlaImg1 from '../assets/images/borla-img1.jpg';

export default function CollectionSingleDetail() {
  const images = [necklacesBg, earringBg, necklacesBg, earringBg, necklacesBg];
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [activeTab, setActiveTab] = useState('description');

  return (
    <div className="collection-single-detail-page">
      <div className="main-category main-category-inner collection-main-inner">
        <div className="container">
          <div className="row">
            {/* Gallery Left */}
            <div className="col-md-6 col-12">
              <div className="product-single" data-aos="flip-right" data-aos-duration="1500">
                <div className="main-img mb-3 text-center rounded overflow-hidden">
                  <img
                    src={images[activeImgIndex]}
                    alt="Collection detail"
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
                <h3>Heritage Collection</h3>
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
                <div className="collection-include">
                  <h4>Collection Includes</h4>
                  <ul className="include-items">
                    <li><b>Necklace</b></li>
                    <li><b>Bangles</b></li>
                    <li><b>Earrings</b></li>
                    <li><b>Bracelet</b></li>
                    <li><b>Maang Tikka</b></li>
                    <li><b>Ring</b></li>
                  </ul>
                </div>
                <div className="price-outer">
                  <h4>
                    ₹24,500 <s>₹32,500</s>
                  </h4>
                </div>
                <div className="enquairy-btn mt-3">
                  <button className="btn btn-primary" onClick={() => alert("Enquiry submitted! We will contact you soon.")}>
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
                        <h3>Includes Products</h3>
                        <ul className="product-include product-overview">
                          <li><b>Necklace</b></li>
                          <li><b>Bracelet</b></li>
                          <li><b>Bangles</b></li>
                          <li><b>Maang Tikka</b></li>
                          <li className="not-include"><b>Earrings</b></li>
                          <li className="not-include"><b>Ring</b></li>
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
                  <Link to="/collection"><img src={necklacesImg1} alt="Heritage" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/collection">Heritage Collection</Link></h4>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/collection"><img src={earringImg1} alt="Bridal" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/collection">Bridal Collection</Link></h4>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/collection"><img src={bajubandImg1} alt="Polki" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/collection">Polki Collection</Link></h4>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/collection"><img src={rakhdiImg1} alt="Gold" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/collection">Gold Collection</Link></h4>
                </div>
              </li>
              <li className="text-center">
                <div className="img-outer">
                  <Link to="/collection"><img src={borlaImg1} alt="Other" className="img-fluid" /></Link>
                </div>
                <div className="content-outer mt-2">
                  <h4><Link to="/collection">Other Collection</Link></h4>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
