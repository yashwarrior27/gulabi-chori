import React from 'react';
import { Link } from 'react-router-dom';

export default function ProductCard({ image, title, price, originalPrice, link = "/product-detail" }) {
  return (
    <div className="all-product-inner">
      <div className="img-outer">
        <img src={image} alt={title} className="img-fluid" />
      </div>
      <div className="content-outer">
        <h3>{title}</h3>
        <div className="view-btn d-flex align-items-center justify-content-between">
          <p className="mb-0">
            {price} {originalPrice && <s>{originalPrice}</s>}
          </p>
          <Link to={link} className="btn btn-primary">
            <span>View Detail</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
