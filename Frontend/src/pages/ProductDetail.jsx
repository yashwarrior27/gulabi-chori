import React from 'react';
import { Link } from 'react-router-dom';

import linkIcon from '../assets/images/link-icon1.png';
import ratingImg from '../assets/images/rating-img1.png';

import necklacesImg from '../assets/images/necklaces-img1.jpg';
import earringImg from '../assets/images/earring-img1.jpg';
import bajubandImg from '../assets/images/bajuband-img1.jpg';
import rakhdiImg from '../assets/images/rakhdi-img1.jpg';
import borlaImg from '../assets/images/borla-img1.jpg';
import nathImg from '../assets/images/nath-img1.jpg';
import hathphoolImg from '../assets/images/hathphool-img1.jpg';
import kamarbandhImg from '../assets/images/kamarbandh-img1.jpg';
import chokersImg from '../assets/images/chokers-img1.jpg';
import pochiImg from '../assets/images/pochi-img1.jpg';
import maangImg from '../assets/images/maang-img1.jpg';
import jhumarImg from '../assets/images/jhumar-img1.jpg';
import challaImg from '../assets/images/challa-img1.jpg';
import payalImg from '../assets/images/payal-img1.jpg';
import otherImg from '../assets/images/other-img1.jpg';

export default function ProductDetail() {
  const items = [
    { title: 'Royal Rani Haar', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: necklacesImg },
    { title: 'Kundan Choker', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: earringImg },
    { title: 'Meenakari Haar', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: bajubandImg },
    { title: 'Jadau Pendant', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: rakhdiImg },
    { title: 'Polki Necklace', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: borlaImg },
    { title: 'Hasli Set', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: nathImg },
    { title: 'Pearl Choker', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: hathphoolImg },
    { title: 'Aad Necklace', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: kamarbandhImg },
    { title: 'Gulbandh', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: chokersImg },
    { title: 'Vintage Collar', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: pochiImg },
    { title: 'Royal Emerald Haar', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: maangImg },
    { title: 'Ruby Choker', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: jhumarImg },
    { title: 'Antique Gold Haar', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: challaImg },
    { title: 'Navratna Necklace', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: payalImg },
    { title: 'Bridal Grand Set', desc: 'From traditional Rani Haar to elegant choker sets.', price: '₹24,999', originalPrice: '₹34,999', img: otherImg },
  ];

  return (
    <div className="product-detail-page">
      {/* Banner */}
      <div className="hero-banner category-banner">
        <div className="container">
          <div className="banner-left banner-content text-center" data-aos="zoom-in" data-aos-duration="1500">
            <h1>
              <span className="d-block text-uppercase">our product</span>
              Rajputi Necklaces
            </h1>
            <div className="banner-para">
              <p>A timeless heritage of beauty, elegance and tradition. Explore our exclusive range of handcrafted Rajputi jewellery.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="main-category inner-main-category">
        <div className="container">
          <div className="section-heading text-center" data-aos="fade-up" data-aos-duration="1500">
            <h2 className="position-relative">
              <span className="d-block text-uppercase">explore by category</span>
              Discover Our Rajputi Necklaces
            </h2>
          </div>
          <div className="main-outer" data-aos="fade-up-right" data-aos-duration="1500">
            <ul className="nav justify-content-center">
              {items.map((item, idx) => (
                <li key={idx} className="text-center">
                  <div className="img-outer position-relative">
                    <div className="link-outer position-absolute">
                      <Link to="/product-single-detail">
                        <img src={linkIcon} alt="view" className="img-fluid" />
                      </Link>
                    </div>
                    <img src={item.img} alt={item.title} className="img-fluid" />
                  </div>
                  <div className="content-outer">
                    <h4>{item.title}</h4>
                    <p>{item.desc}</p>
                    <div className="price-rating d-flex flex-wrap align-items-center justify-content-center">
                      <div className="rating-img me-2">
                        <img src={ratingImg} alt="rating" className="img-fluid" />
                      </div>
                      <div className="price">
                        <p className="mb-0">
                          <b>{item.price}</b> <s>{item.originalPrice}</s>
                        </p>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
