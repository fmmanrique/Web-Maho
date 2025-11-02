import { IMAGES, CONTENT } from '../utils/constants';
import LazyImage from './LazyImage';
import { useFirestoreImages } from '../hooks/useFirestoreImages';

const About = () => {
  const { images } = useFirestoreImages();

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                MahoCreativa
              </h2>
              
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>{CONTENT.about.paragraph1}</p>
                
                {/* Decorative separator */}
                <div className="flex justify-center my-6">
                  <div className="w-12 h-0.5 bg-gold"></div>
                </div>
                
                <p>{CONTENT.about.paragraph2}</p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="lg:order-first">
            <div className="relative">
              {images.misc?.['about-owner'] && (
                <LazyImage
                  src={images.misc['about-owner']}
                  alt="Propietaria de MahoCreativa trabajando en sus diseños"
                  className="w-full h-96 md:h-[500px] rounded-2xl shadow-2xl"
                />
              )}
              
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold/20 rounded-full -z-10"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-rose-pastel/30 rounded-full -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;