import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import Modal from '../components/Modal';
import collectionimg3Image from '../assets/images/collection-img3.png';
import deleteicon1Image from '../assets/images/delete-icon1.png';
import editicon1Image from '../assets/images/edit-icon1.png';
import rightarrow1Image from '../assets/images/right-arrow1.png';

export default function Collection() {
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
                  Collections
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
                        Collection
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-12 order-2">
              <div className="header-right text-end">
                <Link className="btn btn-primary" to="/add-collection">
                  <span>
                    + Add Collection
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
                Collection Name
              </th>
              <th>
                Description
              </th>
              <th>
                Status
              </th>
              <th>
                Action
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(0); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="inactive">
                  Inactive
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(1); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(2); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(3); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(4); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(5); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(6); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(7); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(8); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(9); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(10); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(11); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </td>
            </tr>
            )}
            {!deleted.includes(12) && (
            <tr>
              <td>
                <img src={collectionimg3Image} alt="" className="img-fluid" />
              </td>
              <td>
                Rajputi Heritage
              </td>
              <td>
                Traditional Rajputi Jewellery
              </td>
              <td>
                <p className="active">
                  Active
                </p>
              </td>
              <td>
                <div className="action">
                  <Link to="/edit-collection" aria-label="Edit item">
                    <img src={editicon1Image} alt="" className="img-fluid" />
                  </Link>
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(12); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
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
    </>
  );
}
