import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import MenuToggle from '../components/MenuToggle';
import Modal from '../components/Modal';
import GalleryPreview from '../components/GalleryPreview';
import challaimg1Image from '../assets/images/challa-img1.jpg';
import chokerimg1Image from '../assets/images/choker-img1.jpg';
import chokersimg1Image from '../assets/images/chokers-img1.jpg';
import deleteicon1Image from '../assets/images/delete-icon1.png';
import rightarrow1Image from '../assets/images/right-arrow1.png';

export default function Gallery() {
  const [modal, setModal] = useState(null);
  const [deleted, setDeleted] = useState([]);
  const [pendingDelete, setPendingDelete] = useState(null);
  const [preview, setPreview] = useState(null);

  const [uploads, setUploads] = useState([]);
  const uploadUrls = useRef([]);
  const [notice, setNotice] = useState('');
  const images = [challaimg1Image, chokerimg1Image, chokersimg1Image,
    challaimg1Image, chokerimg1Image, chokerimg1Image, challaimg1Image,
    challaimg1Image, chokersimg1Image, chokerimg1Image, ...uploads];

  useEffect(() => () => uploadUrls.current.forEach(URL.revokeObjectURL), []);

  function handleUpload(event) {
    const files = Array.from(event.target.files);
    if (files.some((file) => !['image/jpeg', 'image/png'].includes(file.type))) {
      setNotice('Choose JPG or PNG images.');
      return;
    }
    const urls = files.map((file) => URL.createObjectURL(file));
    uploadUrls.current.push(...urls);
    setUploads([...uploads, ...urls]);
    event.target.value = '';
  }

  return (
    <>
      <header className="main-header inner-header">
        <div className="container-fluid p-0">
          <div className="row">
            <div className="col-lg-9 col-12 order-1">
              <div className="header-left">
                <h1>
                  Gallery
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
                        Gallery
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="col-lg-3 col-12 order-2">
              <div className="header-right text-end">
                <label className="btn btn-primary gallery-upload">
                  <span>
                    + Add Images
                  </span>
                  <input type="file" accept="image/jpeg,image/png" multiple aria-label="Add gallery images" onChange={handleUpload} className="form-control" />
                </label>
                <div className="menu-btn">
                  <MenuToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
      <div className="dash-detail-inner gallery-outer">
        <div className="detail-inner">
          <ul className="nav">
            {images.map((image, index) => !deleted.includes(index) && (
              <li className="position-relative" key={index}>
                <a href="#" aria-label={`Preview image ${index + 1}`} onClick={(event) => { event.preventDefault(); setPreview(index); }}>
                  <img src={image} alt="" className="img-fluid" />
                </a>
                <div className="delete-img position-absolute">
                  <a href="#" aria-label="Delete item" onClick={(event) => { event.preventDefault(); setPendingDelete(index); setModal('delete-popup'); }}>
                    <img src={deleteicon1Image} alt="" className="img-fluid" />
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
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
      <GalleryPreview image={preview === null ? null : images[preview]} onClose={() => setPreview(null)} onPrevious={() => {
        const visible = images.map((_, index) => index).filter((index) => !deleted.includes(index));
        setPreview(visible[(visible.indexOf(preview) - 1 + visible.length) % visible.length]);
      }} onNext={() => {
        // Find by index so repeated sample photographs remain separate items.
        const visible = images.map((_, index) => index).filter((index) => !deleted.includes(index));
        setPreview(visible[(visible.indexOf(preview) + 1) % visible.length]);
      }} />
      {notice && <div className="preview-notice" role="status">{notice}<button type="button" aria-label="Dismiss message" onClick={() => setNotice('')}>×</button></div>}
    </>
  );
}
