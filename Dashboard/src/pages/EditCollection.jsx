import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import ImageUpload from '../components/ImageUpload';
import necklacesbg1Image from '../assets/images/necklaces-bg1.jpg';
import rightarrow1Image from '../assets/images/right-arrow1.png';

export default function EditCollection() {
  const [notice, setNotice] = useState('');

  return (
    <>
      <header className="main-header">
        <div className="container-fluid p-0">
          <div className="row align-items-center">
            <div className="col-8">
              <div className="header-left">
                <h1>
                  Edit Collection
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
                      <Link to="/collection">
                        Collection
                      </Link>
                    </li>
                    <li>
                      <img src={rightarrow1Image} alt="" className="img-fluid" />
                    </li>
                    <li>
                      <p>
                        Edit Collection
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
                      <label htmlFor="edit-collection-field-1">
                        Product Name
                      </label>
                      <input id="edit-collection-field-1" type="text" name="field-1" className="form-control" placeholder="Royal Polki Necklaces Set" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-collection-field-2">
                        Product Code
                      </label>
                      <input id="edit-collection-field-2" type="text" name="field-2" className="form-control" placeholder="Enter your product code" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-collection-field-3">
                        Category
                      </label>
                      <select id="edit-collection-field-3" className="form-control form-select" name="field-3">
                        <option>
                          Heritage Collection
                        </option>
                        <option>
                          Bridal Collection
                        </option>
                        <option>
                          Polki Collection
                        </option>
                        <option>
                          Gold Collection
                        </option>
                        <option>
                          Other Collection
                        </option>
                      </select>
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-collection-field-4">
                        Product Includes
                      </label>
                      <input id="edit-collection-field-4" type="text" name="field-4" className="form-control" placeholder="Enter your includes items" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-collection-field-5">
                        Product Price
                      </label>
                      <input id="edit-collection-field-5" type="number" name="field-5" className="form-control" placeholder="Enter Product Price" />
                    </div>
                  </div>
                  <div className="col-md-6 col-12">
                    <div className="form-group">
                      <label htmlFor="edit-collection-field-6">
                        Product Rating
                      </label>
                      <input id="edit-collection-field-6" type="file" name="field-6" className="form-control" placeholder="Product Rating" />
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="form-group">
                      <label htmlFor="edit-collection-field-7">
                        Short Description
                      </label>
                      <textarea id="edit-collection-field-7" className="form-control" placeholder="Enter Product Description" name="field-7">

                      </textarea>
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
