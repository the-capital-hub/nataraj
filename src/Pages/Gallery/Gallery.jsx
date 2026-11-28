
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import "./Gallery.css";

// Replace these sample paths with your actual public folder image paths.
const galleryImages = [
  {
    id: 1,
    src: "/images/gallery/clinic-1.jpg",
    alt: "Clinic reception",
    category: "Clinic and Facilities",
  },
  {
    id: 2,
    src: "/images/gallery/clinic-2.jpg",
    alt: "Clinic interior",
    category: "Clinic and Facilities",
  },
  {
    id: 3,
    src: "/images/gallery/consultation-1.jpg",
    alt: "Doctor consultation",
    category: "Consultation",
  },
  {
    id: 4,
    src: "/images/gallery/consultation-2.jpg",
    alt: "Patient consultation",
    category: "Consultation",
  },
  {
    id: 5,
    src: "/images/gallery/surgery-1.jpg",
    alt: "Orthopaedic procedure",
    category: "Surgery",
  },
  {
    id: 6,
    src: "/images/gallery/surgery-2.jpg",
    alt: "Surgical care",
    category: "Surgery",
  },
  {
    id: 7,
    src: "/images/gallery/event-1.jpg",
    alt: "Medical event",
    category: "Events and Conferences",
  },
  {
    id: 8,
    src: "/images/gallery/event-2.jpg",
    alt: "Medical conference",
    category: "Events and Conferences",
  },
];

const categories = [
  "All Photos",
  "Clinic and Facilities",
  "Consultation",
  "Surgery",
  "Events and Conferences",
];

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All Photos");
  const [selectedImage, setSelectedImage] = useState(null);

  const filteredImages =
    activeCategory === "All Photos"
      ? galleryImages
      : galleryImages.filter(
          (image) => image.category === activeCategory
        );

  const currentIndex = filteredImages.findIndex(
    (image) => image.id === selectedImage?.id
  );

  const closeLightbox = () => setSelectedImage(null);

  const showNext = () => {
    if (currentIndex < 0) return;

    const nextIndex = (currentIndex + 1) % filteredImages.length;
    setSelectedImage(filteredImages[nextIndex]);
  };

  const showPrevious = () => {
    if (currentIndex < 0) return;

    const previousIndex =
      (currentIndex - 1 + filteredImages.length) %
      filteredImages.length;

    setSelectedImage(filteredImages[previousIndex]);
  };

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowRight") showNext();
      if (event.key === "ArrowLeft") showPrevious();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedImage, currentIndex, filteredImages]);

  return (
    <main className="gallery-page">

      {/* Hero Section */}
      <section className="gallery-hero">
        <div className="gallery-hero-overlay" />

        <div className="gallery-container gallery-hero-content">
          <motion.span
            className="gallery-eyebrow"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            OUR VISUAL JOURNEY
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Gallery
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            A glimpse into our clinic, consultations and
            commitment to orthopaedic care.
          </motion.p>

          <div className="gallery-breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <span>Gallery</span>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="gallery-section">
        <div className="gallery-container">

          <motion.div
            className="gallery-section-heading"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="gallery-eyebrow">
              EXPLORE OUR GALLERY
            </span>

            <h2>Moments That Reflect Our Care</h2>

            <p>
              Explore moments from our clinical environment,
              patient interactions and professional activities.
            </p>
          </motion.div>

          {/* Category Filters */}
          <div className="gallery-filters">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  activeCategory === category ? "active" : ""
                }
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <motion.div layout className="gallery-grid">
            <AnimatePresence mode="popLayout">
              {filteredImages.map((image, index) => (
                <motion.button
                  type="button"
                  className="gallery-card"
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View ${image.alt}`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.visibility = "hidden";
                    }}
                  />

                  <span className="gallery-card-overlay">
                    <span className="gallery-zoom-icon">
                      <ZoomIn size={23} />
                    </span>
                    <span className="gallery-card-label">
                      {image.category}
                    </span>
                  </span>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {filteredImages.length === 0 && (
            <p className="gallery-empty">
              No images available in this category.
            </p>
          )}

        </div>
      </section>

      {/* Appointment CTA */}
      <section className="gallery-cta">
        <div className="gallery-container gallery-cta-content">
          <div>
            <span className="gallery-eyebrow">
              YOUR HEALTH MATTERS
            </span>
            <h2>Take the First Step Towards Better Joint Health</h2>
            <p>
              Connect with our clinic to discuss your
              orthopaedic concerns and consultation options.
            </p>
          </div>

          <a href="/appointment" className="gallery-cta-button">
            <CalendarDays size={18} />
            Book Appointment
            <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="gallery-lightbox-close"
              onClick={closeLightbox}
              aria-label="Close image"
            >
              <X size={25} />
            </button>

            <button
              className="gallery-lightbox-arrow gallery-lightbox-prev"
              onClick={(event) => {
                event.stopPropagation();
                showPrevious();
              }}
              aria-label="Previous image"
            >
              <ChevronLeft size={30} />
            </button>

            <div
              className="gallery-lightbox-content"
              onClick={(event) => event.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
              />
              <p>{selectedImage.alt}</p>
            </div>

            <button
              className="gallery-lightbox-arrow gallery-lightbox-next"
              onClick={(event) => {
                event.stopPropagation();
                showNext();
              }}
              aria-label="Next image"
            >
              <ChevronRight size={30} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

    </main>
  );
};

export default Gallery;
