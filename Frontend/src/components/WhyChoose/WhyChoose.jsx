import React from 'react';
import choose1 from '../../assets/images/choose-img1.png';
import choose2 from '../../assets/images/choose-img2.png';
import choose3 from '../../assets/images/choose-img3.png';
import choose4 from '../../assets/images/choose-img4.png';

export default function WhyChoose() {
  const features = [
    {
      id: 1,
      title: 'Heritage of Trust',
      desc: 'Inspired by timeless tradition built on unwavering trust.',
      img: choose1,
      aos: 'zoom-in-right',
    },
    {
      id: 2,
      title: 'Exquisite Craftsmanship',
      desc: 'Every piece is a blend of skilled artistry and modern elegance',
      img: choose2,
      aos: 'zoom-in-left',
    },
    {
      id: 3,
      title: 'Ethically Sourced',
      desc: 'Responsibly sourced diamonds and materials with care of our planet.',
      img: choose3,
      aos: 'zoom-in-right',
    },
    {
      id: 4,
      title: 'Luxury Experience',
      desc: 'Premium packaging and thoughtful service for a royal experience.',
      img: choose4,
      aos: 'zoom-in-left',
    },
  ];

  return (
    <div className="why-choose">
      <div className="container">
        <div className="section-heading text-center" data-aos="fade-up" data-aos-duration="1500">
          <h2 className="position-relative">
            <span className="d-block">Why Choose Gulabi Chori</span>
            Crafted for You, Chosen for a Lifetime
          </h2>
        </div>
        <div className="choose-main">
          <div className="row">
            {features.map((f) => (
              <div key={f.id} className="col-lg-3 col-sm-6 col-12 more-space" data-aos={f.aos} data-aos-duration="1500">
                <div className="choose-outer">
                  <div className="img-outer">
                    <img src={f.img} alt={f.title} className="img-fluid" />
                  </div>
                  <div className="content-outer">
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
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
