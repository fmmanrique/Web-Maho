import { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { IMAGES } from '../utils/constants';
import LazyImage from '../components/LazyImage.tsx';

const Gallery = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev + 1) % IMAGES.gallery.length);
      setIsTransitioning(false);
    }, 150);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex((prev) => (prev - 1 + IMAGES.gallery.length) % IMAGES.gallery.length);
      setIsTransitioning(false);
    }, 150);
  };

  const goToSlide = (index: number) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentIndex(index);
      setIsTransitioning(false);
    }, 150);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
  };

  const nextLightboxImage = () => {
    setLightboxIndex((prev) => (prev + 1) % IMAGES.gallery.length);
  };

  const prevLightboxImage = () => {
    setLightboxIndex((prev) => (prev - 1 + IMAGES.gallery.length) % IMAGES.gallery.length);
  };

  // Handle keyboard navigation in lightbox
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (!isLightboxOpen) return;
      
      if (e.key === 'ArrowLeft') {
        prevLightboxImage();
      } else if (e.key === 'ArrowRight') {
        nextLightboxImage();
      } else if (e.key === 'Escape') {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isLightboxOpen]);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Mis creaciones destacadas
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Una selección de trabajos que representan la calidad y variedad de nuestros productos
          </p>
        </div>

        {/* Main Carousel */}
        <div className="relative max-w-6xl mx-auto mb-8">
          <div className="relative overflow-hidden rounded-2xl shadow-2xl">
            {/* Main Image Container */}
            <div className="relative h-96 md:h-[500px] lg:h-[600px]">
              <div
                className={`absolute inset-0 transition-all duration-500 ease-in-out cursor-pointer ${
                  isTransitioning ? 'opacity-0 scale-105' : 'opacity-100 scale-100'
                }`}
                onClick={() => openLightbox(currentIndex)}
              >
                {IMAGES.gallery.length > 0 && (
                  <LazyImage
                    src={IMAGES.gallery[currentIndex].src}
                    alt={IMAGES.gallery[currentIndex].title}
                    className="w-full h-full"
                  />
                )}
                
                {/* Zoom overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <ZoomIn className="w-12 h-12 text-white" />
                </div>
              </div>
            </div>

            {/* Navigation buttons */}
            <button
              onClick={prevSlide}
              disabled={isTransitioning}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-charcoal p-4 rounded-full shadow-lg transition-all duration-300 z-20 disabled:opacity-50"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            
            <button
              onClick={nextSlide}
              disabled={isTransitioning}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-charcoal p-4 rounded-full shadow-lg transition-all duration-300 z-20 disabled:opacity-50"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Image Title */}
          <div className="text-center mt-6">
            <h3 className={`text-xl md:text-2xl font-semibold text-charcoal transition-all duration-500 ${
              isTransitioning ? 'opacity-0 transform translate-y-2' : 'opacity-100 transform translate-y-0'
            }`}>
              {IMAGES.gallery.length > 0 ? IMAGES.gallery[currentIndex].title : 'Cargando...'}
            </h3>
          </div>
        </div>

        {/* Thumbnail Navigation */}
        <div className="flex justify-center mb-8">
          <div className="flex gap-3 overflow-x-auto pb-2 max-w-full">
            {IMAGES.gallery.map((image, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-lg overflow-hidden transition-all duration-300 ${
                  index === currentIndex 
                    ? 'ring-4 ring-gold shadow-lg scale-110' 
                    : 'ring-2 ring-gray-200 hover:ring-gold/50 opacity-70 hover:opacity-100'
                }`}
                aria-label={`Ver ${image.title}`}
              >
                <LazyImage
                  src={image.src}
                  alt={image.title}
                  className="w-full h-full"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Dots indicator for mobile */}
        <div className="flex justify-center md:hidden mb-8">
          <div className="flex gap-2">
            {IMAGES.gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-3 h-3 rounded-full transition-colors duration-300 ${
                  index === currentIndex ? 'bg-gold' : 'bg-gray-300'
                }`}
                aria-label={`Ir a imagen ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Call to action */}
        <div className="text-center">
          <p className="text-lg text-gray-700 mb-6 italic max-w-2xl mx-auto">
            "Cada creación es única y hecha con dedicación. ¿Quieres la tuya? Escríbeme y lo diseñamos juntos."
          </p>
        </div>
      </div>

      {/* Lightbox */}
      {isLightboxOpen && (
        <div className="fixed inset-0 bg-black/95 z-50 flex flex-col">
          {/* Header with title and close button */}
          <div className="flex justify-between items-center p-6 text-white">
            <h3 className="text-xl md:text-2xl font-semibold">
              {IMAGES.gallery.length > 0 ? IMAGES.gallery[lightboxIndex].title : 'Cargando...'}
            </h3>
            <button
              onClick={closeLightbox}
              className="text-white hover:text-gray-300 p-2 rounded-full hover:bg-white/10 transition-colors duration-300"
              aria-label="Cerrar galería"
            >
              <X className="w-8 h-8" />
            </button>
          </div>

          {/* Main image area */}
          <div className="flex-1 flex items-center justify-center p-4 relative">
            <button
              onClick={prevLightboxImage}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 p-3 rounded-full hover:bg-white/10 transition-colors duration-300 z-10"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>

            <img
              src={IMAGES.gallery[lightboxIndex].src}
              alt={IMAGES.gallery[lightboxIndex].title}
              className="max-w-full max-h-full object-contain"
            />

            <button
              onClick={nextLightboxImage}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white hover:text-gray-300 p-3 rounded-full hover:bg-white/10 transition-colors duration-300 z-10"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>

          {/* Footer with counter and thumbnails */}
          <div className="p-6">
            {/* Image counter */}
            <div className="text-center mb-4">
              <span className="text-white bg-black/50 px-4 py-2 rounded-full text-sm">
                {IMAGES.gallery.length > 0 ? `${lightboxIndex + 1} / ${IMAGES.gallery.length}` : 'Cargando...'}
              </span>
            </div>

            {/* Thumbnail navigation */}
            <div className="flex justify-center">
              <div className="flex gap-2 overflow-x-auto pb-2 max-w-full">
                {IMAGES.gallery.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setLightboxIndex(index)}
                    className={`flex-shrink-0 w-12 h-12 rounded-lg overflow-hidden transition-all duration-300 ${
                      index === lightboxIndex 
                        ? 'ring-2 ring-gold' 
                        : 'ring-1 ring-gray-400 opacity-60 hover:opacity-100'
                    }`}
                    aria-label={`Ver ${image.title}`}
                  >
                    <LazyImage
                      src={image.src}
                      alt={image.title}
                      className="w-full h-full"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Gallery;