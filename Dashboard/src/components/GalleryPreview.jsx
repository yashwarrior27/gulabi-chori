import React from 'react';
import Modal from './Modal';

export default function GalleryPreview({ image, onClose, onPrevious, onNext }) {
  return (
    <Modal open={Boolean(image)} onClose={onClose} label="Gallery image">
      <div className="modal-dialog modal-dialog-centered modal-lg">
        <div className="modal-content">
          <div className="modal-body text-center">
            {image && <img src={image} alt="Gallery preview" className="img-fluid" />}
            <div className="d-flex justify-content-center gap-2 mt-3">
              <button type="button" className="btn btn-primary" onClick={onPrevious}>Previous</button>
              <button type="button" className="btn btn-primary" onClick={onClose}>Close</button>
              <button type="button" className="btn btn-primary" onClick={onNext}>Next</button>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
}
