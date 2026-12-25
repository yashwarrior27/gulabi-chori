import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import ImageUpload from '../components/ImageUpload';
import necklacesbg1Image from '../assets/images/necklaces-bg1.jpg';
import rightarrow1Image from '../assets/images/right-arrow1.png';

export default function EditTestimonials() {
  const [notice, setNotice] = useState('');

  return (
    <>
      <header className="main-header">
        <div className="container-fluid p-0">
          <div className="row align-items-center">
            <div className="col-8">
              <div className="header-left">
                <h1>
                  Edit Testimonial
                </h1>
                <div className="breadcrumbs-outer">
                  <ul className="nav align-items-center">
                    <li>
                      <Link to="/">
                        Dashboard
                      </Link>
                    </li>
                    <li>
                      <img src={rightarrow1Image} alt="" className="img-fluid" />
                    </li>
                    <li>
                      <Link to="/testimonials">
                        Testimonial
                      </Link>
                    </li>
                    <li>
                      <img src={rightarrow1Image} alt="" className="img-fluid" />
                    </li>
                    <li>
                      <p>
                        Edit Testimonial
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-4 text-end">
              <div className="menu-btn">
                <MenuToggle />
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="add-edit dash-detail-inner">
        <div className="row">
          <div className="col-md-8 col-sm-6 col-12">
            <div className="detail-inner">
              <form onSubmit={(event) => { event.preventDefault(); setNotice('This is a frontend preview. Saving requires a backend connection.'); }}>
                <div className="row">
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-testimonials-field-1">
                        Customer Name
                      </label>
                      <input id="edit-testimonials-field-1" type="text" name="field-1" className="form-control" placeholder="Royal Polki Necklaces Set" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-testimonials-field-2">
                        Status
                      </label>
                      <select className="form-control form-select" id="edit-testimonials-field-2" name="field-2">
                        <option>
                          Active
                        </option>
                        <option>
                          Deactivate
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <label htmlFor="edit-testimonials-field-3">
                        Review
                      </label>
                      <textarea id="edit-testimonials-field-3" className="form-control" placeholder="Enter Your Review" name="field-3">

                      </textarea>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-md-4 col-sm-6 col-12">
            <ImageUpload initialImage={necklacesbg1Image} label="Change Image" hint="Recommended Size : 800px*800px" />
          </div>
          <div className="col-12">
            <div className="save-btn text-end">
              <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setNotice('This is a frontend preview. Publishing requires a backend connection.'); }}>
                <span>
                  Save &amp; Publish
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
      {notice && <div className="preview-notice" role="status">{notice}<button type="button" aria-label="Dismiss message" onClick={() => setNotice('')}>×</button></div>}
    </>
  );
}
