import { useEffect, useRef, useState } from 'react'

export default function ImageLightbox({ title, images, children }) {
  const [activeImageIndex, setActiveImageIndex] = useState(null)
  const lightboxRef = useRef(null)
  const closeButtonRef = useRef(null)
  const triggerRef = useRef(null)
  const isOpen = activeImageIndex !== null

  useEffect(() => {
    if (!isOpen || images.length === 0) return undefined

    const previousOverflow = document.body.style.overflow
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        setActiveImageIndex(null)
      } else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        const direction = event.key === 'ArrowRight' ? 1 : -1
        setActiveImageIndex((currentIndex) => (
          currentIndex === null ? null : (currentIndex + direction + images.length) % images.length
        ))
      } else if (event.key === 'Tab') {
        const buttons = lightboxRef.current?.querySelectorAll('button:not([disabled])')
        if (!buttons?.length) return
        const firstButton = buttons[0]
        const lastButton = buttons[buttons.length - 1]

        if (event.shiftKey && document.activeElement === firstButton) {
          event.preventDefault()
          lastButton.focus()
        } else if (!event.shiftKey && document.activeElement === lastButton) {
          event.preventDefault()
          firstButton.focus()
        }
      }
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    closeButtonRef.current?.focus()

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
      if (triggerRef.current?.isConnected) triggerRef.current.focus()
    }
  }, [images.length, isOpen])

  const openImage = (index, event) => {
    triggerRef.current = event.currentTarget
    setActiveImageIndex(index)
  }

  const moveImage = (direction) => {
    setActiveImageIndex((currentIndex) => (
      currentIndex === null ? null : (currentIndex + direction + images.length) % images.length
    ))
  }

  return (
    <>
      {children(openImage)}
      {isOpen && (
        <div
          className="image-lightbox"
          ref={lightboxRef}
          role="dialog"
          aria-modal="true"
          aria-label={`${title} image gallery`}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveImageIndex(null)
          }}
        >
          <button
            className="lightbox-close"
            type="button"
            aria-label="Close image viewer"
            ref={closeButtonRef}
            onClick={() => setActiveImageIndex(null)}
          >
            <span aria-hidden="true">×</span>
          </button>
          <button
            className="lightbox-arrow lightbox-previous"
            type="button"
            aria-label="Previous image"
            onClick={() => moveImage(-1)}
          >
            <span aria-hidden="true">‹</span>
          </button>
          <div className="lightbox-frame">
            <img
              src={images[activeImageIndex]}
              alt={`${title}, image ${activeImageIndex + 1} of ${images.length}`}
            />
          </div>
          <span className="visually-hidden" aria-live="polite">
            Image {activeImageIndex + 1} of {images.length}
          </span>
          <button
            className="lightbox-arrow lightbox-next"
            type="button"
            aria-label="Next image"
            onClick={() => moveImage(1)}
          >
            <span aria-hidden="true">›</span>
          </button>
        </div>
      )}
    </>
  )
}
