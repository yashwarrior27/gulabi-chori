import React from 'react';
import { Link } from 'react-router-dom';
import collection1 from '../assets/images/collection-img1.jpg';
import collection2 from '../assets/images/collection-img2.jpg';

export default function Collection() {
  const collections = [
    {
      num: '01',
      title: 'Heritage Collection',
      desc: 'Inspired by royal traditions, crafted with intricate detailing and timeless elegance.',
      img: collection1,
    },
    {
      num: '02',
      title: 'Bridal Collection',
      desc: 'Designed for your special day. Where every piece tells a story of grace and grandeur.',
      img: collection2,
    },
    {
      num: '03',
      title: 'Diamond Collection',
      desc: 'A classic expression of brilliance and sophistication for every occasion.',
      img: collection1,
    },
    {
      num: '04',
      title: 'Contemporary Collection',
      desc: 'Modern designs with a blend of elegance and everyday sophistication.',
      img: collection2,
    },
    {
      num: '05',
      title: 'Polki Collection',
      desc: 'Uncut diamonds, unmatched craftsmanship and regal charm.',
      img: collection1,
    },
    {
      num: '06',
      title: 'Gemstone Collection',
      desc: 'The beauty of real gemstones that bring color, positive energy and elegance together.',
      img: collection2,
    },
  ];

  return (
    <div className="collection-page">
      {/* Banner */}
      <div className="hero-banner category-banner collection-banner">
        <div className="container">
          <div className="banner-left banner-content text-center" data-aos="zoom-in" data-aos-duration="1500">
            <h1>
              <span className="d-block text-uppercase">our exclusive</span>
              Collections
            </h1>
            <div className="banner-para">
              <p>Handcrafted with passion, inspired by heritage. Each collection reflects timeless beauty and fine artistry.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Collection Grid */}
      <div className="main-collection">
        <div className="container">
          {[0, 2, 4].map((startIndex, rowIdx) => (
            <div
              key={rowIdx}
              className="collection-outer"
              data-aos={rowIdx % 2 === 0 ? 'fade-right' : 'fade-left'}
              data-aos-duration="1500"
            >
              <div className="row">
                {collections.slice(startIndex, startIndex + 2).map((col) => (
                  <div key={col.num} className="col-sm-6 col-12">
                    <div className="collection-inner">
                      <div className="row align-items-center">
                        <div className="col-lg-6 col-md-5 col-12">
                          <div className="collection-img">
                            <img src={col.img} alt={col.title} className="img-fluid" />
                          </div>
                        </div>
                        <div className="col-lg-6 col-md-7 col-12">
                          <div className="collection-detail">
                            <div className="heading-outer">
                              <span>{col.num}</span>
                              <h3 className="position-relative">{col.title}</h3>
                            </div>
                            <p>{col.desc}</p>
                            <div className="view-btn">
                              <Link to="/collection-single-detail" className="btn btn-primary">
                                <span>View Collection</span>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
