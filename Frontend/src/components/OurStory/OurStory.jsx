import React from 'react';
import { Link } from 'react-router-dom';
import storyImg from '../../assets/images/story-img1.jpg';

export default function OurStory() {
  return (
    <div className="our-story">
      <div className="container">
        <div className="story-main" data-aos="zoom-out-left" data-aos-duration="1500">
          <div className="row align-items-center">
            <div className="col-md-4 col-12">
              <div className="story-left">
                <img src={storyImg} alt="Our Story" className="img-fluid" />
              </div>
            </div>
            <div className="col-md-8 col-12">
              <div className="story-right">
                <h2>
                  <span className="d-block text-uppercase">our story</span>
                  Designed to Celebrate Life's Precious Moments
                </h2>
                <div className="para-outer">
                  <p>
                    At Gulabi Chori Jewels, every piece is a reflection of love, crafted with precision and passion. We believe jewellery is more than beauty - it's your story, your sparkle.
                  </p>
                </div>
                <div className="discover-btn">
                  <Link to="/about-us" className="btn btn-primary">
                    <span>Discover Our Story</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
