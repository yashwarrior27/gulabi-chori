import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import Modal from '../components/Modal';
import closeicon1Image from '../assets/images/close-icon1.png';
import collectionimg3Image from '../assets/images/collection-img3.png';
import deleteicon1Image from '../assets/images/delete-icon1.png';
import editicon1Image from '../assets/images/edit-icon1.png';
import menuicon6Image from '../assets/images/menu-icon6.png';
import popupicon1Image from '../assets/images/popup-icon1.png';
import popupicon2Image from '../assets/images/popup-icon2.png';
import popupicon3Image from '../assets/images/popup-icon3.png';
import popupicon4Image from '../assets/images/popup-icon4.png';
import popupicon6Image from '../assets/images/popup-icon6.png';
import rightarrow1Image from '../assets/images/right-arrow1.png';

export default function Products() {
  const [modal, setModal] = useState(null);
  const [deleted, setDeleted] = useState([]);
  const [pendingDelete, setPendingDelete] = useState(null);

  return (
    <>
      <header className="main-header inner-header">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-lg-9 col-12 order-1">
              <div className="header-left">
                <h1>
                  Products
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
                      <p>
                        Products
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-12 order-2">
              <div className="header-right text-end">
                <Link className="btn btn-primary" to="/add-product">
                  <span>
                    + Add Products
                  </span>
                </Link>
                <div className="menu-btn">
                  <MenuToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="admin-table dash-detail-inner table-responsive">
        <table>
          <thead>
            <tr>
              <th>
                Image
              </th>
              <th>
                Product Name
              </th>
              <th>
                Product Code
              </th>
              <th>
                Category
              </th>
              <th>
                Product Original Price
              </th>
              <th>
                Product Discounted Price
              </th>
              <th>
                Status
              </th>
              <th>
                Action
              </th>
              <th>
                More Details
              </th>
            </tr>
          </thead>
          <tbody>
            {!deleted.includes(0) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(0); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(1) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(1); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(2) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(2); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(3) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(3); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(4) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(4); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(5) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(5); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(6) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(6); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(7) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(7); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(8) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(8); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(9) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(9); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(10) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(10); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
            {!deleted.includes(11) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                GC235478
              </td>
              <td>
                Nacklace
              </td>
              <td>
                ₹32,500
              </td>
              <td>
                ₹24,500
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-product">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(11); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
              <td>
                <a href="#" className="btn btn-primary" onClick={(event) => { event.preventDefault(); setModal('more-details'); }}>
                  <span>
                    Details
                  </span>
                </a>
              </td>
            </tr>
            )}
          </tbody>
        </table>
      </div>
      <Modal className="delete-popup" open={modal === 'delete-popup'} onClose={() => setModal(null)} label={'Confirm'}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body text-center">
              <h3>
                Confirm
              </h3>
              <p>
                Are you sure you want to delete this item?
              </p>
              <div className="popup-btn">
                <button type="button" className="btn btn-primary" onClick={() => setModal(null)}>
                  <span>
                    Cancel
                  </span>
                </button>
                <button type="button" className="btn btn-primary" onClick={() => { setDeleted([...deleted, pendingDelete]); setModal(null); }}>
                  <span>
                    Delete
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </Modal>
      <Modal className="more-details" open={modal === 'more-details'} onClose={() => setModal(null)} label={'Product Details'}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content">
            <div className="modal-body">
              <h4 className="text-center position-relative mb-0">
                Product Details
              </h4>
              <div className="popup-detail">
                <div className="row">
                  <div className="col-sm-6 col-12 more-space">
                    <div className="detail-inner d-flex flex-wrap">
                      <div className="img-outer">
                        <img src={popupicon1Image} alt="" className="img-fluid" />
                      </div>
                      <div className="content-outer">
                        <p>
                          <b className="d-block">
                            Product Meterial
                          </b>
                          Gold Plated
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-6 col-12 more-space">
                    <div className="detail-inner d-flex flex-wrap">
                      <div className="img-outer">
                        <img src={popupicon2Image} alt="" className="img-fluid" />
                      </div>
                      <div className="content-outer">
                        <p>
                          <b className="d-block">
                            Product Stone
                          </b>
                          Natural Gold
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-4 col-12 more-space">
                    <div className="detail-inner d-flex flex-wrap">
                      <div className="img-outer">
                        <img src={popupicon3Image} alt="" className="img-fluid" />
                      </div>
                      <div className="content-outer">
                        <p>
                          <b className="d-block">
                            Product Color
                          </b>
                          Gold, Red, Green
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-4 col-12 more-space">
                    <div className="detail-inner d-flex flex-wrap">
                      <div className="img-outer">
                        <img src={popupicon4Image} alt="" className="img-fluid" />
                      </div>
                      <div className="content-outer">
                        <p>
                          <b className="d-block">
                            Product Rating
                          </b>
                          4.8
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-sm-4 col-12 more-space">
                    <div className="detail-inner d-flex flex-wrap">
                      <div className="img-outer">
                        <img src={menuicon6Image} alt="" className="img-fluid" />
                      </div>
                      <div className="content-outer">
                        <p>
                          <b className="d-block">
                            Total Review
                          </b>
                          120 Review
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-12 more-space">
                    <div className="detail-inner d-flex flex-wrap description-detail">
                      <div className="img-outer">
                        <img src={popupicon6Image} alt="" className="img-fluid" />
                      </div>
                      <div className="content-outer">
                        <p>
                          <b className="d-block">
                            Description
                          </b>
                          A masterpiece of Rajputi craftsmanship, the Royal Heritage Necklace Set is adorned with polki stones, pearls and rich meenakari work. Inspired by the regal jewellery of Rajasthan, this set adds a touch of royalty to every occasion.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="col-12">
                    <div className="close-btn text-center mx-auto">
                      <button type="button" className="btn btn-primary" onClick={() => setModal(null)}>
                        <span>
                          Close
                          <img src={closeicon1Image} alt="" className="img-fluid" />
                        </span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
}
