import React, { useEffect, useState } from 'react';

export default function ImageUpload({ initialImage, label, hint }) {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(initialImage);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  function handleChange(event) {
    const selected = event.target.files[0];
    if (!selected) return;
    if (!['image/jpeg', 'image/png'].includes(selected.type) || (hint.includes('2MB') && selected.size > 2 * 1024 * 1024)) {
      setError('Choose a JPG or PNG image' + (hint.includes('2MB') ? ' under 2MB.' : '.'));
      event.target.value = '';
      return;
    }
    setError('');
    setFile(selected);
  }

  return (
    <div className="detail-inner">
      <div className="product-img"><img src={preview} alt="Selected image preview" className="img-fluid" /></div>
      <div className="change-img position-relative">
        <p>{label}</p>
        <input type="file" accept="image/jpeg,image/png" aria-label={label} onChange={handleChange} className="form-control position-absolute top-0 start-0 z-0" />
      </div>
      <div className="img-size"><span>{hint}</span></div>
      {error && <p role="alert">{error}</p>}
    </div>
  );
}
