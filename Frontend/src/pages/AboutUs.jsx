import React from 'react';
import { Link } from 'react-router-dom';
import TestimonialSlider from '../components/TestimonialSlider/TestimonialSlider';
import WhyChoose from '../components/WhyChoose/WhyChoose';

import aboutBanner from '../assets/images/about-banner1.png';
import storyImg from '../assets/images/story-img1.jpg';
import detail1 from '../assets/images/detail-icon1.png';
import detail2 from '../assets/images/detail-icon2.png';
import detail3 from '../assets/images/detail-icon3.png';
import detail4 from '../assets/images/detail-icon4.png';
import collectionBg from '../assets/images/collection-bg1.jpg';

import phil1 from '../assets/images/philosophy-icon1.png';
import phil2 from '../assets/images/philosophy-icon2.png';
import phil3 from '../assets/images/philosophy-icon3.png';
import phil4 from '../assets/images/philosophy-icon4.png';
import philImg from '../assets/images/philosophy-img1.png';

export default function AboutUs() {
  return (
    <div className="about-us-page">
      {/* Banner */}
      <div className="hero-banner about-banner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 col-12 order-1">
              <div className="banner-left" data-aos="fade-right" data-aos-duration="1500">
                <h1>
                  <span className="d-block text-uppercase">our heritage</span>
                  About Gulabi Chori
                  <small className="d-block">Jewellery Inspired by Rajasthan, Crafted With Love.</small>
                </h1>
                <div className="banner-para">
                  <p>Every ornament at Gulabi Chori celebrates the timeless beauty of Rajasthan. We blend traditional artistry with elegant craftsmanship to create jewellery that tells stories of culture, grace and modern elegance.</p>
                </div>
                <div className="explore-btn">
                  <Link to="/product" className="btn btn-primary">
                    <span>Explore Product</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-12 order-2">
              <div className="banner-right" data-aos="fade-left" data-aos-duration="1500">
                <img src={aboutBanner} alt="About Gulabi Chori" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* About Main Section */}
      <div className="about-main">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-6 col-12" data-aos="flip-left" data-aos-duration="1500">
              <div className="about-right">
                <img src={storyImg} alt="Story" className="img-fluid" />
              </div>
            </div>
            <div className="col-lg-6 col-12" data-aos="flip-right" data-aos-duration="1500">
              <div className="about-left">
                <h2>
                  <span className="d-block text-uppercase">about us</span>
                  Where Tradition Meets Timeless Elegance
                </h2>
                <div className="para-outer">
                  <p>Founded with a passion for preserving Rajasthan's royal jewellery heritage, Gulabi Chori brings handcrafted designs inspired by generations of skilled artisans. Every collection reflects elegance, authenticity, and attention to detail.</p>
                </div>
                <div className="about-detail">
                  <div className="row">
                    <div className="col-md-3 col-sm-6 col-12 more-space">
                      <div className="detail-inner text-center">
                        <div className="img-outer">
                          <img src={detail1} alt="Years" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>10+</h3>
                          <p>Years Heritage</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3 col-sm-6 col-12 more-space">
                      <div className="detail-inner text-center">
                        <div className="img-outer">
                          <img src={detail2} alt="Designs" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>500+</h3>
                          <p>Unique Designs</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3 col-sm-6 col-12 more-space">
                      <div className="detail-inner text-center">
                        <div className="img-outer">
                          <img src={detail3} alt="Handcrafted" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>100%</h3>
                          <p>Handcrafted Inspiration</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-3 col-sm-6 col-12 more-space">
                      <div className="detail-inner text-center">
                        <div className="img-outer">
                          <img src={detail4} alt="Visitors" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>1000+</h3>
                          <p>Happy Visitors</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Collection Teaser Banner */}
      <div className="our-collection">
        <div className="container">
          <div className="collection-main" data-aos="fade-down-right" data-aos-duration="1500" style={{ backgroundImage: `url(${collectionBg})` }}>
            <div className="content-outer">
              <h2>
                <span className="d-block text-uppercase">Our Collection</span>
                Timeless Designs, Modern Elegance
              </h2>
              <p>Discover our curated collection of fine jewellery. Crafted with passion and perfection.</p>
              <div className="collection-btn">
                <Link to="/collection" className="btn btn-primary">
                  <span>Explore Collection</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Philosophy Section */}
      <div className="our-philosophy">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-12 order-1" data-aos="zoom-in" data-aos-duration="1500">
              <div className="philosophy-left">
                <h2>
                  <span className="d-block text-uppercase">our philosophy</span>
                  Crafted With Purpose
                </h2>
                <div className="philosophy-outer">
                  <div className="row">
                    <div className="col-sm-6 col-12 more-space">
                      <div className="philosophy-inner d-flex flex-wrap">
                        <div className="img-outer">
                          <img src={phil1} alt="Heritage" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>Heritage</h3>
                          <p>Inspired by Rajasthan's rich royal traditions.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6 col-12 more-space">
                      <div className="philosophy-inner d-flex flex-wrap">
                        <div className="img-outer">
                          <img src={phil2} alt="Quality" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>Quality</h3>
                          <p>Premium craftsmanship with attention to every detail.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6 col-12 more-space">
                      <div className="philosophy-inner d-flex flex-wrap">
                        <div className="img-outer">
                          <img src={phil3} alt="Elegance" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>Elegance</h3>
                          <p>Jewellery designed for every beautiful moment.</p>
                        </div>
                      </div>
                    </div>
                    <div className="col-sm-6 col-12 more-space">
                      <div className="philosophy-inner d-flex flex-wrap">
                        <div className="img-outer">
                          <img src={phil4} alt="Trust" className="img-fluid" />
                        </div>
                        <div className="content-outer">
                          <h3>Trust</h3>
                          <p>Committed to authenticity and customer satisfaction.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-6 col-12 order-2" data-aos="zoom-in-left" data-aos-duration="1500">
              <div className="philosophy-right">
                <img src={philImg} alt="Philosophy" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Why Choose */}
      <WhyChoose />
    </div>
  );
}
