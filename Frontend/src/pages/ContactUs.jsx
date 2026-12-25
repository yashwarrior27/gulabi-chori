import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import TestimonialSlider from '../components/TestimonialSlider/TestimonialSlider';
import WhyChoose from '../components/WhyChoose/WhyChoose';

import contactBanner from '../assets/images/contact-banner1.png';
import studioImg from '../assets/images/studio-img1.png';
import locationIcon from '../assets/images/location-icon1.png';
import collectionBg from '../assets/images/collection-bg1.jpg';

export default function ContactUs() {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', message: '' });
    }, 3000);
  };

  return (
    <div className="contact-us-page">
      {/* Banner */}
      <div className="hero-banner about-banner contact-banner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 col-12 order-1">
              <div className="banner-left" data-aos="fade-right" data-aos-duration="1500">
                <h1>
                  <span className="d-block text-uppercase">get in touch</span>
                  Contact Us
                  <small className="d-block">We'd Love to Hear From You!</small>
                </h1>
                <div className="banner-para">
                  <p>Have a question, suggestion, or just want to say hello? Our Team is here to assist you with anything you need. Let's connect and make your jewellery journey extra special.</p>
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
                <img src={contactBanner} alt="Contact Us" className="img-fluid" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Form & Studio */}
      <div className="contact-main">
        <div className="container">
          <div className="row">
            <div className="col-md-8 col-12 more-space">
              <div className="contact-inner contact-left" data-aos="flip-left" data-aos-duration="1500">
                <h2>
                  <span className="d-block text-uppercase">send us a message</span>
                  We're Here to Help
                </h2>
                <p>Fill out the form and our team will get back to you as soon as possible.</p>
                {submitted ? (
                  <div className="alert alert-success mt-3">
                    Thank you! Your message has been sent successfully.
                  </div>
                ) : (
                  <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-group mb-3">
                      <input
                        type="text"
                        placeholder="Enter Your Name"
                        className="form-control"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <input
                        type="email"
                        placeholder="Enter Your Email"
                        className="form-control"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <input
                        type="number"
                        placeholder="Enter Your Phone Number"
                        className="form-control"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="form-group mb-3">
                      <textarea
                        className="form-control"
                        placeholder="Message"
                        rows="4"
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        required
                      ></textarea>
                    </div>
                    <div className="send-btn">
                      <button type="submit" className="btn btn-primary">
                        <span>Send Message</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            <div className="col-md-4 col-12">
              <div className="contact-inner contact-right text-center" data-aos="flip-right" data-aos-duration="1500">
                <h2>
                  <span className="d-block text-uppercase">Visit Our Studio</span>
                  Come Say Hello
                </h2>
                <p>We would love to welcome you to our studio. Discover our collection and experience the elegance in person.</p>
                <div className="studio-img my-3">
                  <img src={studioImg} alt="Studio" className="img-fluid rounded" />
                </div>
                <div className="address-outer d-flex flex-wrap align-items-center text-start">
                  <div className="img-outer me-2">
                    <img src={locationIcon} alt="Location" className="img-fluid" />
                  </div>
                  <div className="content-outer">
                    <h6>Gulabi Chori Studio</h6>
                    <p className="mb-2">D-56, Pink City Trade Center, Mansarovar, Jaipur, Rajasthan - 302020, India</p>
                    <div className="direction-btn">
                      <a
                        href="https://maps.google.com"
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-primary"
                      >
                        <span>Get Directions</span>
                      </a>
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
          <div
            className="collection-main"
            data-aos="fade-down-right"
            data-aos-duration="1500"
            style={{ backgroundImage: `url(${collectionBg})` }}
          >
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

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Why Choose */}
      <WhyChoose />
    </div>
  );
}
