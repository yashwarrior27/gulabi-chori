import React from 'react';
import { Link } from 'react-router-dom';

import rec1 from '../assets/images/recommendation-img1.png';
import rec2 from '../assets/images/recommendation-img2.png';
import rec3 from '../assets/images/recommendation-img3.png';
import rec4 from '../assets/images/recommendation-img4.png';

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

export default function Product() {
  const categories = [
    { title: 'Necklaces', desc: 'From traditional Rani Haar to elegant choker sets.', designs: '40+ Designs', img: necklacesImg, link: '/product-detail' },
    { title: 'Earrings', desc: 'Jhumkas, Kundan, Meenakari and more in royal designs.', designs: '60+ Designs', img: earringImg, link: '/product-detail' },
    { title: 'Bajuband', desc: 'Intricately crafted armlets that showcase royalty.', designs: '25+ Designs', img: bajubandImg, link: '/product-detail' },
    { title: 'Rakhdi', desc: 'Traditional forehead ornaments with a royal touch.', designs: '30+ Designs', img: rakhdiImg, link: '/product-detail' },
    { title: 'Borla', desc: 'Beautiful Borla for the maang, symbol of grace.', designs: '35+ Designs', img: borlaImg, link: '/product-detail' },
    { title: 'Nath', desc: 'Elegant Nath designs that complete your Rajputi look.', designs: '50+ Designs', img: nathImg, link: '/product-detail' },
    { title: 'Hathphool', desc: 'Stunning Hathphool with intricate details and stones.', designs: '40+ Designs', img: hathphoolImg, link: '/product-detail' },
    { title: 'Kamarbandh', desc: 'Royal waist belts that define traditional elegance.', designs: '30+ Designs', img: kamarbandhImg, link: '/product-detail' },
    { title: 'Chokers', desc: 'Close-fitting necklaces with rich heritage designs.', designs: '45+ Designs', img: chokersImg, link: '/product-detail' },
    { title: 'Pochi & Satlada', desc: 'Traditional statement sets with pride and tradition.', designs: '20+ Designs', img: pochiImg, link: '/product-detail' },
    { title: 'Maang Tikka', desc: 'Elegant Maang Tikka to enhance your royal look.', designs: '35+ Designs', img: maangImg, link: '/product-detail' },
    { title: 'Jhumar', desc: 'Graceful Jhumar for weddings and special occasions.', designs: '30+ Designs', img: jhumarImg, link: '/product-detail' },
    { title: 'Challa', desc: 'Traditional hand ornaments for a complete look.', designs: '25+ Designs', img: challaImg, link: '/product-detail' },
    { title: 'Payal', desc: 'Intricately designed Payal for your delicate feet.', designs: '40+ Designs', img: payalImg, link: '/product-detail' },
    { title: 'Other Jewellery', desc: 'Explore more traditional jewellery & accessories.', designs: '20+ Designs', img: otherImg, link: '/product-detail' },
  ];

  return (
    <div className="product-page">
      {/* Banner */}
      <div className="hero-banner category-banner">
        <div className="container">
          <div className="banner-left banner-content text-center" data-aos="zoom-in" data-aos-duration="1500">
            <h1>
              <span className="d-block text-uppercase">our product</span>
              Rajputi Jewellery
            </h1>
            <div className="banner-para">
              <p>A timeless heritage of beauty, elegance and tradition. Explore our exclusive range of handcrafted Rajputi jewellery.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations */}
      <div className="recommendation-main" data-aos="fade-up" data-aos-duration="1500">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-sm-6 col-12 border-end">
              <div className="recommendation-outer d-flex flex-wrap align-items-center">
                <div className="img-outer">
                  <img src={rec1} alt="Royal Heritage" className="img-fluid" />
                </div>
                <div className="content-outer">
                  <h2>Royal Heritage</h2>
                  <p>Traditional handcrafted Rajputi jewellery designs.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-12 border-end">
              <div className="recommendation-outer d-flex flex-wrap align-items-center">
                <div className="img-outer">
                  <img src={rec2} alt="Premium Quality" className="img-fluid" />
                </div>
                <div className="content-outer">
                  <h2>Premium Quality</h2>
                  <p>Finest materials with exceptional finishing.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-12 border-end">
              <div className="recommendation-outer d-flex flex-wrap align-items-center">
                <div className="img-outer">
                  <img src={rec3} alt="Product Information" className="img-fluid" />
                </div>
                <div className="content-outer">
                  <h2>Product Information</h2>
                  <p>Complete details of design, craftsmanship & usage.</p>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-sm-6 col-12">
              <div className="recommendation-outer d-flex flex-wrap align-items-center">
                <div className="img-outer">
                  <img src={rec4} alt="Personal Assistance" className="img-fluid" />
                </div>
                <div className="content-outer">
                  <h2>Personal Assistance</h2>
                  <p>Get expert guidance for choosing the perfect jewellery.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Categories Grid */}
      <div className="main-category">
        <div className="container">
          <div className="section-heading text-center" data-aos="fade-up" data-aos-duration="1500">
            <h2 className="position-relative">
              <span className="d-block text-uppercase">explore by category</span>
              Discover Our Jewellery Product
            </h2>
          </div>
          <div className="main-outer" data-aos="fade-up-right" data-aos-duration="1500">
            <ul className="nav justify-content-center">
              {categories.map((cat, idx) => (
                <li key={idx} className="text-center">
                  <div className="img-outer">
                    <img src={cat.img} alt={cat.title} className="img-fluid" />
                  </div>
                  <div className="content-outer">
                    <h4>{cat.title}</h4>
                    <p>{cat.desc}</p>
                    <Link to={cat.link} className="btn">
                      {cat.designs}
                    </Link>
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
