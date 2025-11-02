import { MessageCircle, Camera } from 'lucide-react';
import { CONTACT, CONTENT } from '../utils/constants';
import { useFirestoreImages } from '../hooks/useFirestoreImages';
import LazyImage from './LazyImage';

const Hero = () => {
  const { images, loading } = useFirestoreImages();

  const scrollToGallery = () => {
    const element = document.querySelector('#gallery');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <LazyImage
          src={images.hero.background}
          alt="MahoCreativa productos"
          className="w-full h-full"
        />
        <div className="absolute inset-0 bg-black/40"></div>
      </div>

      {/* Content */}
      <div className={`relative z-10 text-center text-white max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 transition-opacity duration-500 ${
        loading ? 'opacity-0' : 'opacity-100'
      }`}>
        <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
          {CONTENT.hero.slogan}
        </h1>
        
        <p className="text-xl md:text-2xl mb-12 text-gray-100 max-w-3xl mx-auto leading-relaxed">
          {CONTENT.hero.subtitle}
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <MessageCircle className="w-6 h-6" />
            Escríbeme por WhatsApp
          </a>

          <button
            onClick={scrollToGallery}
            className="inline-flex items-center gap-3 bg-gold hover:bg-yellow-600 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg"
          >
            <Camera className="w-6 h-6" />
            Ver mis creaciones
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default Hero;