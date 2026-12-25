import React, { useState } from 'react';

import g1 from '../assets/images/gallery-img1.jpg';
import g2 from '../assets/images/gallery-img2.jpg';
import g3 from '../assets/images/gallery-img3.jpg';
import g4 from '../assets/images/gallery-img4.jpg';
import g5 from '../assets/images/gallery-img5.jpg';
import g6 from '../assets/images/gallery-img6.jpg';
import g7 from '../assets/images/gallery-img7.jpg';
import g8 from '../assets/images/gallery-img8.jpg';

import g9 from '../assets/images/gallery-img9.jpg';
import g10 from '../assets/images/gallery-img10.jpg';
import g11 from '../assets/images/gallery-img11.jpg';
import g12 from '../assets/images/gallery-img12.jpg';
import g13 from '../assets/images/gallery-img13.jpg';
import g14 from '../assets/images/gallery-img14.jpg';
import g15 from '../assets/images/gallery-img15.jpg';
import g16 from '../assets/images/gallery-img16.jpg';

import g17 from '../assets/images/gallery-img17.jpg';
import g18 from '../assets/images/gallery-img18.jpg';
import g19 from '../assets/images/gallery-img19.jpg';
import g20 from '../assets/images/gallery-img20.jpg';
import g21 from '../assets/images/gallery-img21.jpg';
import g22 from '../assets/images/gallery-img22.jpg';
import g23 from '../assets/images/gallery-img23.jpg';
import g24 from '../assets/images/gallery-img24.jpg';

export default function Gallery() {
  const col1 = [g1, g2, g3, g4, g5, g6, g7, g8];
  const col2 = [g9, g10, g11, g12, g13, g14, g15, g16];
  const col3 = [g17, g18, g19, g20, g21, g22, g23, g24];

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="gallery-page">
      {/* Banner */}
      <div className="hero-banner category-banner">
        <div className="container">
          <div className="banner-left banner-content text-center" data-aos="zoom-in" data-aos-duration="1500">
            <h1>Gallery</h1>
            <div className="banner-para">
              <p>A glimpse of our timeless creations, crafted with heritage, passion and perfection.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Main */}
      <div className="gallery-main">
        <div className="container">
          <div className="gallery-outer d-flex flex-wrap">
            <ul data-aos="fade-up-right" data-aos-duration="1500">
              {col1.map((img, idx) => (
                <li key={idx} onClick={() => setSelectedImg(img)} style={{ cursor: 'pointer' }}>
                  <img src={img} alt={`Gallery 1-${idx}`} className="img-fluid" />
                </li>
              ))}
            </ul>
            <ul data-aos="zoom-in-up" data-aos-duration="1500">
              {col2.map((img, idx) => (
                <li key={idx} onClick={() => setSelectedImg(img)} style={{ cursor: 'pointer' }}>
                  <img src={img} alt={`Gallery 2-${idx}`} className="img-fluid" />
                </li>
              ))}
            </ul>
            <ul data-aos="fade-up-left" data-aos-duration="1500">
              {col3.map((img, idx) => (
                <li key={idx} onClick={() => setSelectedImg(img)} style={{ cursor: 'pointer' }}>
                  <img src={img} alt={`Gallery 3-${idx}`} className="img-fluid" />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImg && (
        <div
          className="modal fade show d-block"
          style={{ backgroundColor: 'rgba(0,0,0,0.85)', zIndex: 1055 }}
          onClick={() => setSelectedImg(null)}
        >
          <div className="modal-dialog modal-dialog-centered modal-lg" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content bg-transparent border-0">
              <div className="modal-body text-center position-relative">
                <button
                  type="button"
                  className="btn-close btn-close-white position-absolute top-0 end-0 m-2"
                  onClick={() => setSelectedImg(null)}
                ></button>
                <img src={selectedImg} alt="Enlarged gallery item" className="img-fluid rounded shadow" style={{ maxHeight: '85vh' }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
