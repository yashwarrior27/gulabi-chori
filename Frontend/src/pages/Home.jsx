import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

// Component imports
import BestSellersSlider from '../components/BestSellersSlider/BestSellersSlider';
import TestimonialSlider from '../components/TestimonialSlider/TestimonialSlider';
import WhyChoose from '../components/WhyChoose/WhyChoose';
import OurStory from '../components/OurStory/OurStory';

// Image imports
import bannerImg1 from '../assets/images/banner-img1.jpg';
import bannerImg2 from '../assets/images/banner-img2.png';
import bannerImg3 from '../assets/images/banner-img3.png';

import rec1 from '../assets/images/recommendation-img1.png';
import rec2 from '../assets/images/recommendation-img2.png';
import rec3 from '../assets/images/recommendation-img3.png';
import rec4 from '../assets/images/recommendation-img4.png';

import prodBg1 from '../assets/images/product-bg1.png';
import prodImg1 from '../assets/images/product-img1.png';
import prodImg2 from '../assets/images/product-img2.png';
import prodImg3 from '../assets/images/product-img3.png';
import prodImg4 from '../assets/images/product-img4.png';
import prodImg5 from '../assets/images/product-img5.png';
import prodImg6 from '../assets/images/product-img6.png';
import prodImg7 from '../assets/images/product-img7.png';
import prodImg8 from '../assets/images/product-img8.png';

import prodIcon1 from '../assets/images/product-icon1.png';
import prodIcon2 from '../assets/images/product-icon2.png';
import chooseImg2 from '../assets/images/choose-img2.png';
import chooseImg4 from '../assets/images/choose-img4.png';

import kundanNecklace from '../assets/images/kundan-necklace1.png';
import traditionalNath from '../assets/images/traditional-nath1.png';
import rajputiKada from '../assets/images/rajputi-kada1.png';
import bridalChoker from '../assets/images/bridal-choker1.png';

import necklacesIcon from '../assets/images/necklaces-icon1.png';
import ringBg from '../assets/images/ring-bg1.jpg';
import ringIcon from '../assets/images/ring-icon1.png';
import earringBg from '../assets/images/earring-bg1.jpg';
import earringIcon from '../assets/images/earring-icon1.png';
import banglesBg from '../assets/images/bangles-bg1.jpg';
import banglesIcon from '../assets/images/bangles-icon1.png';
import braceletBg from '../assets/images/bracelet-bg1.jpg';
import braceletIcon from '../assets/images/bracelet-icon1.png';
import crownIcon from '../assets/images/crown-icon1.png';

import collectionBg from '../assets/images/collection-bg1.jpg';

export default function Home() {
  const [activeTab, setActiveTab] = useState('all');
  const [heroSlide, setHeroSlide] = useState(0);
  const [pickSlide, setPickSlide] = useState(0);

  const heroBanners = [bannerImg1, bannerImg2, bannerImg3];

  useEffect(() => {
    const heroTimer = setInterval(() => {
      setHeroSlide((prev) => (prev + 1) % heroBanners.length);
    }, 3500);
    return () => clearInterval(heroTimer);
  }, [heroBanners.length]);

  const categories = [
    { id: 'all', label: 'All' },
    { id: 'necklaces', label: 'Necklaces' },
    { id: 'rings', label: 'Rings' },
    { id: 'earrings', label: 'Earrings' },
    { id: 'bangles', label: 'Bangles' },
    { id: 'bracelets', label: 'Bracelets' },
    { id: 'anklets', label: 'Anklets' },
    { id: 'bridal-sets', label: 'Bridal Sets' },
    { id: 'maang-tikka', label: 'Maang Tikka' },
    { id: 'nath', label: 'Nath' },
    { id: 'kamarbandh', label: 'Kamarbandh' },
  ];

  const allProducts = [
    { id: 1, title: 'Royal Kundan Necklace', category: 'necklaces', desc: 'Traditional Rajputi Jewellery', price: '₹22,999', originalPrice: '₹26,999', img: kundanNecklace, link: '/product-single-detail' },
    { id: 2, title: 'Traditional Nath', category: 'nath', desc: 'Handcrafted Heritage Design', price: '₹22,999', originalPrice: '₹26,999', img: traditionalNath, link: '/product-single-detail' },
    { id: 3, title: 'Rajputi Kada', category: 'bangles', desc: 'Inspired by Royal Rajasthan', price: '₹22,999', originalPrice: '₹26,999', img: rajputiKada, link: '/product-single-detail' },
    { id: 4, title: 'Bridal Choker', category: 'bridal-sets', desc: 'Premium Bridal Collection', price: '₹22,999', originalPrice: '₹26,999', img: bridalChoker, link: '/product-single-detail' },
    { id: 5, title: 'Jadau Earrings', category: 'earrings', desc: 'Traditional Rajputi Jewellery', price: '₹22,999', originalPrice: '₹26,999', img: prodImg1, link: '/product-single-detail' },
    { id: 6, title: 'Pearl Jhumka', category: 'earrings', desc: 'Handcrafted Heritage Design', price: '₹22,999', originalPrice: '₹26,999', img: prodImg2, link: '/product-single-detail' },
    { id: 7, title: 'Meenakari Necklace', category: 'necklaces', desc: 'Inspired by Royal Rajasthan', price: '₹22,999', originalPrice: '₹26,999', img: prodImg3, link: '/product-single-detail' },
    { id: 8, title: 'Bajuband', category: 'bangles', desc: 'Vintage Collection', price: '₹22,999', originalPrice: '₹26,999', img: prodImg4, link: '/product-single-detail' },
    { id: 9, title: 'Polki Ring', category: 'rings', desc: 'Traditional Rajputi Jewellery', price: '₹22,999', originalPrice: '₹26,999', img: prodImg5, link: '/product-single-detail' },
    { id: 10, title: 'Kundan Maang Tikka', category: 'maang-tikka', desc: 'Handcrafted Heritage Design', price: '₹22,999', originalPrice: '₹26,999', img: prodImg6, link: '/product-single-detail' },
    { id: 11, title: 'Gemstone Bracelet', category: 'bracelets', desc: 'Inspired by Royal Rajasthan', price: '₹22,999', originalPrice: '₹26,999', img: prodImg7, link: '/product-single-detail' },
    { id: 12, title: 'Jadau Aad', category: 'necklaces', desc: 'Premium Bridal Collection', price: '₹22,999', originalPrice: '₹26,999', img: prodImg8, link: '/product-single-detail' },
  ];

  const filteredProducts = activeTab === 'all'
    ? allProducts
    : allProducts.filter(p => p.category === activeTab);

  return (
    <div className="home-page">
      {/* Hero Banner */}
      <div className="hero-banner">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-8 col-12 order-1">
              <div className="banner-left" data-aos="fade-right" data-aos-duration="1500">
                <h1>
                  <span className="d-block text-uppercase">Timeless Beauty</span>
                  Jewellery That Tells Your Story
                </h1>
                <div className="banner-para">
                  <p>Elegant design crafted to celebrate every moment, made to be loved forever.</p>
                </div>
                <div className="explore-btn">
                  <Link to="/product" className="btn btn-primary">
                    <span>Explore Now</span>
                  </Link>
                </div>
              </div>
            </div>
            <div className="col-md-4 col-12 order-2">
              <div className="hero-slider mb-0 banner-right" data-aos="fade-left" data-aos-duration="1500">
                <div className="banner-slide rounded overflow-hidden shadow">
                  <img src={heroBanners[heroSlide]} alt={`Hero Banner ${heroSlide + 1}`} className="img-fluid w-100" style={{ transition: 'all 0.5s ease-in-out' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommendations Bar */}
      <div className="recommendation-main" data-aos="fade-up" data-aos-duration="1500">
        <div className="container">
          <div className="row">
            <div className="col-lg-3 col-sm-6 col-12 border-end">
              <div className="recommendation-outer d-flex flex-wrap align-items-center">
                <div className="img-outer me-2">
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
                <div className="img-outer me-2">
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
                <div className="img-outer me-2">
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
                <div className="img-outer me-2">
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

      {/* Pick of the Moment */}
      <div className="our-product py-5">
        <div className="container">
          <div className="section-heading text-center mb-4" data-aos="fade-down" data-aos-duration="1500">
            <h2 className="position-relative">
              <span className="d-block text-uppercase">our pick of the moment</span>
              Our Products
            </h2>
          </div>
          <div className="product-main" data-aos="fade-down" data-aos-duration="1500">
            <div className="row align-items-center">
              <div className="col-xl-8 col-12 border-end">
                <div className="home-product">
                  <div className="product-slide d-flex flex-wrap align-items-center">
                    <div className="img-outer me-4">
                      <img src={prodBg1} alt="Jadau Aad" className="img-fluid rounded" style={{ maxWidth: '280px' }} />
                    </div>
                    <div className="content-outer flex-grow-1">
                      <h3>{pickSlide === 0 ? 'Jadau Aad' : 'Heritage Heart Gold Pendant'}</h3>
                      <p>Inspired by timeless romance, this pendant features a brilliant gold framed in vintage elegance.</p>
                      <ul className="list-unstyled">
                        <li className="d-flex flex-wrap align-items-center justify-content-between py-1 border-bottom">
                          <b>Metal</b>
                          <span>{pickSlide === 0 ? '24K Gold' : '18K Rose Gold'}</span>
                        </li>
                        <li className="d-flex flex-wrap align-items-center justify-content-between py-1 border-bottom">
                          <b>Stone</b>
                          <span>Natural Gold</span>
                        </li>
                        <li className="d-flex flex-wrap align-items-center justify-content-between py-1 border-bottom">
                          <b>Collection</b>
                          <span>Heritage Collection</span>
                        </li>
                        <li className="d-flex flex-wrap align-items-center justify-content-between py-1">
                          <b>Craftsmanship</b>
                          <span>Vintage Inspired</span>
                        </li>
                      </ul>
                      <div className="d-flex gap-2 mt-3">
                        <button onClick={() => setPickSlide(0)} className={`btn btn-sm ${pickSlide === 0 ? 'btn-primary' : 'btn-outline-secondary'}`}>Option 1</button>
                        <button onClick={() => setPickSlide(1)} className={`btn btn-sm ${pickSlide === 1 ? 'btn-primary' : 'btn-outline-secondary'}`}>Option 2</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xl-4 col-12 ps-xl-4 mt-4 mt-xl-0">
                <div className="product-right">
                  <ul className="list-unstyled">
                    <li className="d-flex flex-wrap align-items-center mb-3">
                      <div className="img-outer me-3">
                        <img src={prodIcon1} alt="Design" className="img-fluid" style={{ width: '40px' }} />
                      </div>
                      <div className="content-outer">
                        <h4 className="fs-6 fw-bold mb-0">Elegant Heritage Design</h4>
                        <p className="small text-muted mb-0">A blend of vintage charm and modern grace.</p>
                      </div>
                    </li>
                    <li className="d-flex flex-wrap align-items-center mb-3">
                      <div className="img-outer me-3">
                        <img src={prodIcon2} alt="Symbolism" className="img-fluid" style={{ width: '40px' }} />
                      </div>
                      <div className="content-outer">
                        <h4 className="fs-6 fw-bold mb-0">Timeless Symbolism</h4>
                        <p className="small text-muted mb-0">The heart represents love, strength and cherished bonds.</p>
                      </div>
                    </li>
                    <li className="d-flex flex-wrap align-items-center mb-3">
                      <div className="img-outer me-3">
                        <img src={chooseImg2} alt="Craftsmanship" className="img-fluid" style={{ width: '40px' }} />
                      </div>
                      <div className="content-outer">
                        <h4 className="fs-6 fw-bold mb-0">Fine Craftsmanship</h4>
                        <p className="small text-muted mb-0">Meticulously crafted by skilled artisans</p>
                      </div>
                    </li>
                    <li className="d-flex flex-wrap align-items-center mb-3">
                      <div className="img-outer me-3">
                        <img src={chooseImg4} alt="Keepsake" className="img-fluid" style={{ width: '40px' }} />
                      </div>
                      <div className="content-outer">
                        <h4 className="fs-6 fw-bold mb-0">Timeless Keepsake</h4>
                        <p className="small text-muted mb-0">A piece to cherish today and forever.</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Explore Category Grid */}
          <div className="category-main py-5">
            <div className="section-heading text-center mb-4" data-aos="fade-up" data-aos-duration="1500">
              <h2 className="position-relative">
                <span className="text-uppercase d-block">explore our category</span>
                Find Your Perfect Piece
              </h2>
              <p>Discover timeless designs crafted with heritage, love and perfection. Each piece has a story, just like yours.</p>
            </div>
            <div className="category-outer">
              <div className="row g-4">
                <div className="col-md-6 col-12" data-aos="fade-right" data-aos-duration="1500">
                  <div className="category-inner category-left-top category-one p-4 rounded shadow-sm">
                    <div className="img-outer mb-3">
                      <img src={necklacesIcon} alt="Necklaces" className="img-fluid" style={{ width: '60px' }} />
                    </div>
                    <h2 className="position-relative mb-2">Necklaces</h2>
                    <div className="para-outer mb-3">
                      <p>Grace that sits close to your heart.</p>
                    </div>
                    <div className="collection-btn">
                      <Link to="/product-detail" className="btn btn-primary">
                        Explore Product
                      </Link>
                    </div>
                  </div>
                </div>

                <div className="col-md-6 col-12" data-aos="fade-left" data-aos-duration="1500">
                  <div className="row g-3">
                    <div className="col-12">
                      <div className="category-inner category-right-top category-two d-flex align-items-center p-3 rounded shadow-sm">
                        <div className="img-outer me-3">
                          <img src={ringBg} alt="Rings" className="img-fluid rounded" style={{ width: '90px', height: '90px', objectFit: 'cover' }} />
                        </div>
                        <div className="content-outer">
                          <h3 className="position-relative fs-5 fw-bold">Rings</h3>
                          <p className="small text-muted mb-2">Grace that sits close to your heart.</p>
                          <Link to="/product" className="btn btn-sm btn-outline-primary">Explore</Link>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="category-inner category-right-top category-three d-flex align-items-center p-3 rounded shadow-sm">
                        <div className="img-outer me-3">
                          <img src={earringBg} alt="Earrings" className="img-fluid rounded" style={{ width: '90px', height: '90px', objectFit: 'cover' }} />
                        </div>
                        <div className="content-outer">
                          <h3 className="position-relative fs-5 fw-bold">Earrings</h3>
                          <p className="small text-muted mb-2">Grace that sits close to your heart.</p>
                          <Link to="/product" className="btn btn-sm btn-outline-primary">Explore</Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-3 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="1500">
                  <div className="category-inner category-left-bottom category-four p-3 text-center rounded shadow-sm">
                    <img src={banglesBg} alt="Bangles" className="img-fluid rounded mb-2 w-100" style={{ height: '140px', objectFit: 'cover' }} />
                    <h3 className="fs-6 fw-bold">Bangles</h3>
                    <Link to="/product" className="btn btn-sm btn-outline-primary mt-1">Explore</Link>
                  </div>
                </div>

                <div className="col-lg-3 col-sm-6 col-12" data-aos="fade-up" data-aos-duration="1500">
                  <div className="category-inner category-left-bottom category-five p-3 text-center rounded shadow-sm">
                    <img src={braceletBg} alt="Bracelets" className="img-fluid rounded mb-2 w-100" style={{ height: '140px', objectFit: 'cover' }} />
                    <h3 className="fs-6 fw-bold">Bracelets</h3>
                    <Link to="/product" className="btn btn-sm btn-outline-primary mt-1">Explore</Link>
                  </div>
                </div>

                <div className="col-md-6 col-12" data-aos="fade-up" data-aos-duration="1500">
                  <div className="category-inner category-right-bottom category-six p-4 text-center rounded shadow-sm bg-dark text-white">
                    <img src={crownIcon} alt="Bridal Collection" className="img-fluid mb-2" style={{ width: '50px' }} />
                    <h2 className="fs-4 text-white">Bridal Collection</h2>
                    <p className="small text-white-50">Grace that sits close to your heart.</p>
                    <Link to="/product" className="btn btn-primary btn-sm">Explore Product</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Collection Teaser Banner */}
          <div className="our-collection py-4">
            <div className="container">
              <div className="collection-main p-5 rounded text-white shadow" data-aos="fade-down-right" data-aos-duration="1500" style={{ backgroundImage: `url(${collectionBg})`, backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="content-outer text-center text-md-start">
                  <h2 className="text-white">
                    <span className="d-block text-uppercase small text-warning">Our Collection</span>
                    Timeless Designs, Modern Elegance
                  </h2>
                  <p className="text-white-50">Discover our curated collection of fine jewellery. Crafted with passion and perfection.</p>
                  <div className="collection-btn mt-3">
                    <Link to="/collection" className="btn btn-primary">
                      <span>Explore Collection</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Filter Tabs */}
          <div className="section-heading text-center mt-5" data-aos="fade-down" data-aos-duration="1500">
            <h2 className="position-relative">
              <span className="d-block text-uppercase">our products</span>
              Explore Our Products
            </h2>
          </div>

          <div className="all-product-main" data-aos="fade-up-right" data-aos-duration="1500">
            <nav>
              <div className="nav nav-tabs mb-3 flex-nowrap overflow-auto" id="nav-tab" role="tablist">
                {categories.map(cat => (
                  <button
                    key={cat.id}
                    className={`nav-link ${activeTab === cat.id ? 'active' : ''}`}
                    type="button"
                    onClick={() => setActiveTab(cat.id)}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </nav>

            <div className="all-product-outer mt-4">
              <div className="row g-4">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map(prod => (
                    <div key={prod.id} className="col-lg-3 col-md-4 col-sm-6 col-12">
                      <div className="all-product-inner p-3 rounded shadow-sm bg-white h-100 d-flex flex-column justify-content-between">
                        <div className="img-outer text-center mb-3">
                          <img src={prod.img} alt={prod.title} className="img-fluid" style={{ maxHeight: '200px', objectFit: 'contain' }} />
                        </div>
                        <div className="content-outer">
                          <h3 className="fs-6 fw-bold mb-1">{prod.title}</h3>
                          <p className="small text-muted mb-2">{prod.desc}</p>
                          <div className="view-btn d-flex flex-wrap align-items-center justify-content-between pt-2 border-top">
                            <p className="mb-0 fw-bold text-danger">
                              {prod.price} {prod.originalPrice && <s className="text-muted small ms-1">{prod.originalPrice}</s>}
                            </p>
                            <Link to={prod.link} className="btn btn-sm btn-primary">
                              <span>View Details</span>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="col-12 text-center py-5">
                    <h4>No products found in this category yet.</h4>
                  </div>
                )}
              </div>
            </div>

            <div className="collection-btn text-center mt-4" data-aos="fade-up" data-aos-duration="1500">
              <Link to="/product" className="btn btn-primary">
                <span>Explore All</span>
              </Link>
            </div>
          </div>

        </div>
      </div>

      {/* Best Sellers */}
      <BestSellersSlider />

      {/* Testimonials */}
      <TestimonialSlider />

      {/* Why Choose */}
      <WhyChoose />

      {/* Our Story */}
      <OurStory />
    </div>
  );
}
