import { MessageCircle, Instagram, Facebook } from 'lucide-react';
import { CONTACT } from '../utils/constants';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-rose-pastel/20 to-lavender-light/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
          Hablemos de tu idea
        </h2>
        
        <p className="text-xl text-gray-700 mb-12 max-w-2xl mx-auto">
          Cuéntame qué tienes en mente y lo diseñamos juntos.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          {/* WhatsApp - Primary button */}
          <a
            href={CONTACT.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg min-w-[250px]"
          >
            <MessageCircle className="w-6 h-6" />
            WhatsApp Business
          </a>

          {/* Social media buttons */}
          <div className="flex gap-4">
            <a
              href={CONTACT.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
              aria-label="Instagram"
            >
              <Instagram className="w-6 h-6" />
            </a>

            <a
              href={CONTACT.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-all duration-300 transform hover:scale-110 shadow-lg"
              aria-label="Facebook"
            >
              <Facebook className="w-6 h-6" />
            </a>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="mt-16 flex justify-center">
          <div className="w-24 h-0.5 bg-gradient-to-r from-gold to-rose-pastel"></div>
        </div>
      </div>
    </section>
  );
};

export default Contact;