const Footer = () => {
  const navItems = [
    { label: 'Inicio', href: '#hero' },
    { label: 'Quién soy', href: '#about' },
    { label: 'Servicios y productos', href: '#services' },
    { label: 'Galería de trabajos', href: '#gallery' },
    { label: 'Contacto', href: '#contact' }
  ];

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-charcoal text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          {/* Brand */}
          <h3 className="text-2xl font-bold text-gold mb-8">MahoCreativa</h3>

          {/* Navigation */}
          <nav className="mb-8">
            <ul className="flex flex-wrap justify-center gap-6 md:gap-8">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-gray-300 hover:text-gold transition-colors duration-300"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          {/* Separator */}
          <div className="w-24 h-0.5 bg-gold mx-auto mb-8"></div>

          {/* Copyright */}
          <p className="text-gray-400 text-sm">
            © 2025 MahoCreativa. Todos los derechos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;