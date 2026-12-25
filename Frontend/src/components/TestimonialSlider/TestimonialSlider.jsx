import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import comaIcon from '../../assets/images/coma-icon1.png';
import client1 from '../../assets/images/client-img1.jpg';
import client2 from '../../assets/images/client-img2.jpg';
import client3 from '../../assets/images/client-img3.jpg';

export default function TestimonialSlider() {
  const testimonials = [
    {
      id: 1,
      quote:
        'Gulabi Chori Jewels is my go-to for timeless pieces. The quality, the packaging, everything speaks luxury. I feel like royalty every time I wear their jewellery.',
      name: 'Nisha Malhotra',
      image: client1,
    },
    {
      id: 2,
      quote:
        'From the moment I opened the box, I knew this was special. The craftsmanship is exquisite and truly worth every penny.',
      name: 'Sikha Kanwar',
      image: client2,
    },
    {
      id: 3,
      quote:
        "Elegant, authentic and absolutely stunning! I've received so many compliments on my Gulabi Chori bracelet.",
      name: 'Priya Sharma',
      image: client3,
    },
    {
      id: 4,
      quote:
        'From the moment I opened the box, I knew this was special. The craftsmanship is exquisite and truly worth every penny.',
      name: 'Pooja Mishra',
      image: client2,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div className="testimonial-main py-5">
      <div className="container">
        <div className="testimonial-outer" data-aos="fade-up-left" data-aos-duration="1500">
          <div className="section-heading text-center mb-4">
            <h2 className="position-relative">
              <span className="d-block text-uppercase">what our client says</span>
              Stories of Trust & Elegance
            </h2>
          </div>

          <div className="testimonial-slider-container position-relative overflow-hidden">
            <div
              className="row flex-nowrap"
              style={{
                transform: `translateX(-${currentIndex * 100}%)`,
                transition: 'transform 0.5s ease-in-out',
              }}
            >
              {testimonials.map((t) => (
                <div key={t.id} className="col-12 flex-shrink-0">
                  <div className="testimonial-slide mx-auto" style={{ maxWidth: '750px' }}>
                    <div className="content-outer text-center p-4 rounded shadow-sm bg-white">
                      <img src={comaIcon} alt="Quote" className="img-fluid mb-3" style={{ width: '32px' }} />
                      <p className="fst-italic fs-5 mb-4">{t.quote}</p>
                      <div className="client-detail d-flex flex-wrap align-items-center justify-content-center">
                        <div className="client-img me-3">
                          <img
                            src={t.image}
                            alt={t.name}
                            className="img-fluid rounded-circle"
                            style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                          />
                        </div>
                        <div className="client-name text-start">
                          <h4 className="mb-0 fw-bold">{t.name}</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Slider Dots */}
            <div className="d-flex justify-content-center gap-2 mt-4">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`btn p-0 rounded-circle ${currentIndex === idx ? 'bg-danger' : 'bg-secondary'}`}
                  style={{ width: '12px', height: '12px', opacity: currentIndex === idx ? 1 : 0.4 }}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>
          </div>

          <div className="explore-btn text-center mt-4">
            <Link to="/product" className="btn btn-primary">
              <span>Explore Product</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
