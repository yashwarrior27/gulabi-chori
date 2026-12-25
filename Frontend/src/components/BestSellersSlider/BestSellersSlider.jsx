import React from 'react';
import best1 from '../../assets/images/best-img1.png';
import best2 from '../../assets/images/best-img2.png';
import best3 from '../../assets/images/best-img3.png';
import best4 from '../../assets/images/best-img4.png';
import best5 from '../../assets/images/best-img5.png';
import best6 from '../../assets/images/best-img6.png';
import best7 from '../../assets/images/best-img7.png';
import best8 from '../../assets/images/best-img8.png';
import ratingImg from '../../assets/images/rating-img1.png';

export default function BestSellersSlider() {
  const items = [
    { id: 1, title: 'Necklaces', price: '₹6,200', originalPrice: '8,999', image: best1 },
    { id: 2, title: 'Tika', price: '₹6,200', originalPrice: '8,999', image: best2 },
    { id: 3, title: 'Earrings', price: '₹6,200', originalPrice: '8,999', image: best3 },
    { id: 4, title: 'Jadau Aad', price: '₹6,200', originalPrice: '8,999', image: best4 },
    { id: 5, title: 'Mathapatti', price: '₹6,200', originalPrice: '8,999', image: best5 },
    { id: 6, title: 'Fish Nath', price: '₹6,200', originalPrice: '8,999', image: best6 },
    { id: 7, title: 'Hasli', price: '₹6,200', originalPrice: '8,999', image: best7 },
    { id: 8, title: 'Nath', price: '₹6,200', originalPrice: '8,999', image: best8 },
  ];

  return (
    <div className="best-seller py-5">
      <div className="container">
        <div className="section-heading text-center mb-4" data-aos="fade-up" data-aos-duration="1500">
          <h2 className="position-relative">
            <span className="d-block text-uppercase">best sellers</span>
            Customer Favorites
          </h2>
        </div>
        <div className="best-slider-grid" data-aos="zoom-out" data-aos-duration="1500">
          <div className="row g-4">
            {items.map((item) => (
              <div key={item.id} className="col-xl-3 col-lg-4 col-sm-6 col-12">
                <div className="best-slide position-relative shadow-sm rounded overflow-hidden">
                  <img src={item.image} alt={item.title} className="img-fluid w-100" style={{ height: '320px', objectFit: 'cover' }} />
                  <div className="content-outer position-absolute bottom-0 start-0 end-0 p-3 bg-dark bg-opacity-75 text-white">
                    <h3 className="d-flex flex-wrap align-items-center justify-content-between fs-5 mb-1 text-white">
                      {item.title}
                      <span className="fs-6 text-warning">
                        {item.price} <s className="text-white-50 fs-6 ms-1">{item.originalPrice}</s>
                      </span>
                    </h3>
                    <div className="rating-img">
                      <img src={ratingImg} alt="Rating" className="img-fluid" style={{ maxWidth: '80px' }} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
