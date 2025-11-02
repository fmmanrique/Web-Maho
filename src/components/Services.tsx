import { IMAGES, CONTENT } from '../utils/constants';
import LazyImage from './LazyImage';

const Services = () => {
  return (
    <section id="services" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
            Servicios y Productos
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Transformamos tus ideas en creaciones únicas para cada ocasión especial
          </p>
        </div>

        <div className="space-y-16">
          {CONTENT.services.map((service, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''
              }`}
            >
              {/* Content */}
              <div className={index % 2 === 1 ? 'lg:col-start-2' : ''}>
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <span className="text-4xl">{service.icon}</span>
                    <h3 className="text-2xl md:text-3xl font-bold text-charcoal">
                      {service.title}
                    </h3>
                  </div>
                  
                  <p className="text-lg text-gray-700 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Images Gallery */}
              <div className={index % 2 === 1 ? 'lg:col-start-1' : ''}>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {IMAGES.services[service.images as keyof typeof IMAGES.services].map((image, imgIndex) => (
                    <div
                      key={imgIndex}
                      className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                    >
                      <LazyImage
                        src={image}
                        alt={`${service.title} ${imgIndex + 1}`}
                        className="w-full h-32 md:h-40 group-hover:scale-110 transition-transform duration-300"
                      />
                      
                      {/* Hover overlay */}
                      <div className="absolute inset-0 bg-gold/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                        <span className="text-white font-medium text-sm text-center px-2">
                          {service.title}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;