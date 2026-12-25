import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import ImageUpload from '../components/ImageUpload';
import necklacesbg1Image from '../assets/images/necklaces-bg1.jpg';
import rightarrow1Image from '../assets/images/right-arrow1.png';

export default function EditProduct() {
  const [notice, setNotice] = useState('');

  return (
    <>
      <header className="main-header">
        <div className="container-fluid p-0">
          <div className="row align-items-center">
            <div className="col-8">
              <div className="header-left">
                <h1>
                  Edit Product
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
                      <Link to="/products">
                        Products
                      </Link>
                    </li>
                    <li>
                      <img src={rightarrow1Image} alt="" className="img-fluid" />
                    </li>
                    <li>
                      <p>
                        Edit Product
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
              <div className="step-count">
                <h2>
                  Step 1
                </h2>
              </div>
              <form onSubmit={(event) => { event.preventDefault(); setNotice('This is a frontend preview. Saving requires a backend connection.'); }}>
                <div className="row">
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-1">
                        Product Name
                      </label>
                      <input id="edit-product-field-1" type="text" name="field-1" className="form-control" placeholder="Royal Polki Necklaces Set" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-2">
                        Product Code
                      </label>
                      <input id="edit-product-field-2" type="text" name="field-2" className="form-control" placeholder="Enter your product code" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-3">
                        Category
                      </label>
                      <select id="edit-product-field-3" className="form-control form-select" name="field-3">
                        <option>
                          Necklace
                        </option>
                        <option>
                          Ring
                        </option>
                        <option>
                          Maang Tikka
                        </option>
                        <option>
                          Bracelet
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-4">
                        Product Meterial
                      </label>
                      <input id="edit-product-field-4" type="text" name="field-4" className="form-control" placeholder="Enter your product code" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-5">
                        Product Stone
                      </label>
                      <input id="edit-product-field-5" type="text" name="field-5" className="form-control" placeholder="Enter your product code" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-6">
                        Product Color
                      </label>
                      <input id="edit-product-field-6" type="text" name="field-6" className="form-control" placeholder="Enter your product code" />
                    </div>
                  </div>
                  <div className="col-md-3 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-7">
                        Original Price
                      </label>
                      <input id="edit-product-field-7" type="number" name="field-7" className="form-control" placeholder="Enter Product Original Price" />
                    </div>
                  </div>
                  <div className="col-md-3 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-8">
                        Discounted Price
                      </label>
                      <input id="edit-product-field-8" type="number" name="field-8" className="form-control" placeholder="Enter Product Discounted Price" />
                    </div>
                  </div>
                  <div className="col-md-2 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-9">
                        Rating Digit
                      </label>
                      <input id="edit-product-field-9" type="number" name="field-9" className="form-control" placeholder="Rating Digit" />
                    </div>
                  </div>
                  <div className="col-md-4 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-10">
                        Review
                      </label>
                      <input id="edit-product-field-10" type="text" name="field-10" className="form-control" placeholder="Enter Total Review" />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-11">
                        Short Description
                      </label>
                      <textarea id="edit-product-field-11" className="form-control" placeholder="Enter Product Description" name="field-11">

                      </textarea>
                    </div>
                  </div>
                </div>
              </form>
              <div className="step-count step-more">
                <h2>
                  Step 2
                </h2>
              </div>
              <form onSubmit={(event) => { event.preventDefault(); setNotice('This is a frontend preview. Saving requires a backend connection.'); }}>
                <div className="row">
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-12">
                        Product Return
                      </label>
                      <input id="edit-product-field-12" type="text" name="field-12" className="form-control" placeholder="Enter Product Return Days" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-13">
                        Product Comfortable
                      </label>
                      <input id="edit-product-field-13" type="text" name="field-13" className="form-control" placeholder="Skin Friendly" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-14">
                        Product Delivery
                      </label>
                      <input id="edit-product-field-14" type="text" name="field-14" className="form-control" placeholder="Free Delivery" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-product-field-15">
                        Product Transaction
                      </label>
                      <select className="form-control form-select" id="edit-product-field-15" name="field-15">
                        <option>
                          Cash on Delivery
                        </option>
                        <option>
                          UPI
                        </option>
                      </select>
                    </div>
                  </div>
                </div>
              </form>
            </div>
          </div>
          <div className="col-md-4 col-sm-6 col-12">
            <ImageUpload initialImage={necklacesbg1Image} label="Change Images" hint="Recommended Size : 800px*800px" />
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
