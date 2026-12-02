import { useEffect, useRef, useState } from 'react';
import { CloseIcon, ExpandIcon } from './Icons';
import './LightboxGallery.css';

export default function LightboxGallery({
  images,
  aspect = 'square',
  rounded = true,
  variant = 'default',
  className = '',
}) {
  const dialogRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const openLightbox = (index) => {
    setActiveIndex(index);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  };

  const closeLightbox = () => {
    const dialog = dialogRef.current;
    if (dialog?.open) {
      dialog.close();
    }
    setActiveIndex(null);
  };

  const showPrev = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + images.length) % images.length));
  };

  const showNext = () => {
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
  };

  // Fallback for browsers without native closedby="any" light dismiss + keyboard arrow navigation
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      setActiveIndex(null);
    };

    const handleKeyDown = (e) => {
      if (!dialog.open) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + images.length) % images.length
        );
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % images.length));
      }
    };

    let pressedOutside = false;
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    const handlePointerDown = (e) => {
      if (!('closedBy' in HTMLDialogElement.prototype)) {
        pressedOutside = isOutside(e);
      }
    };
    const handlePointerUp = (e) => {
      if (!('closedBy' in HTMLDialogElement.prototype) && pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('keydown', handleKeyDown);
    dialog.addEventListener('pointerdown', handlePointerDown);
    dialog.addEventListener('pointerup', handlePointerUp);
    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('keydown', handleKeyDown);
      dialog.removeEventListener('pointerdown', handlePointerDown);
      dialog.removeEventListener('pointerup', handlePointerUp);
    };
  }, [images.length]);

  const currentImage = activeIndex !== null ? images[activeIndex] : null;

  return (
    <>
      <div
        className={`aj-gallery aj-gallery--${aspect} aj-gallery--${variant} ${
          rounded ? 'aj-gallery--rounded' : ''
        } ${className}`}
      >
        {images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            className="aj-gallery__item"
            aria-label={`View ${img.caption || `project photo ${idx + 1}`} (${idx + 1} of ${images.length})`}
            onClick={() => openLightbox(idx)}
          >
            <img
              src={img.src}
              alt={img.alt || `AJ Green Team cleaning project ${idx + 1}`}
              className="aj-gallery__img"
              loading="lazy"
            />
            <span className="aj-gallery__overlay" aria-hidden="true">
              <span className="aj-gallery__zoom">
                <ExpandIcon size={18} />
              </span>
              {img.caption && (
                <span className="aj-gallery__caption">
                  <span className="aj-gallery__caption-num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{img.caption}</span>
                </span>
              )}
            </span>
          </button>
        ))}
      </div>

      <dialog
        ref={dialogRef}
        className="aj-lightbox"
        aria-label="Project photo lightbox"
        {...{ closedby: 'any' }}
      >
        <button
          type="button"
          className="aj-lightbox__close"
          aria-label="Close lightbox"
          onClick={closeLightbox}
        >
          <CloseIcon size={20} />
        </button>

        {currentImage && (
          <div className="aj-lightbox__frame">
            <button
              type="button"
              className="aj-lightbox__nav"
              aria-label="Previous image"
              onClick={showPrev}
            >
              ‹
            </button>
            <img
              src={currentImage.src}
              alt={currentImage.alt || `AJ Green Team project ${activeIndex + 1}`}
              className="aj-lightbox__img"
            />
            <button
              type="button"
              className="aj-lightbox__nav"
              aria-label="Next image"
              onClick={showNext}
            >
              ›
            </button>
          </div>
        )}

        {activeIndex !== null && (
          <div className="aj-lightbox__meta">
            {currentImage?.caption && (
              <span className="aj-lightbox__caption">{currentImage.caption}</span>
            )}
            <span className="aj-lightbox__counter">
              {activeIndex + 1} / {images.length}
            </span>
          </div>
        )}
      </dialog>
    </>
  );
}
