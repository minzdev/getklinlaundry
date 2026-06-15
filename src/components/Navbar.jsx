import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import logoImg from '../assets/logo.png';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#beranda', label: 'Beranda' },
    { href: '#layanan', label: 'Layanan' },
    { href: '#harga', label: 'Harga' },
    { href: '#keunggulan', label: 'Keunggulan' },
    { href: '#testimoni', label: 'Testimoni' },
    { href: '#kontak', label: 'Kontak' },
  ];

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl nav-shadow py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative">
              <img src={logoImg} alt="Getklin Logo" className="w-10 h-10 object-contain transform group-hover:scale-110 transition-transform duration-300" />
            </div>
            <span className={`font-extrabold text-xl tracking-tight transition-colors duration-500 ${scrolled ? 'text-primary-500' : 'text-white'}`}>
              Getklin <span className={`font-semibold transition-colors duration-500 ${scrolled ? 'text-gray-700' : 'text-white/80'}`}>Laundry Express</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300 ${scrolled ? 'text-gray-600 hover:text-primary-500 hover:bg-primary-50' : 'text-white/80 hover:text-white hover:bg-white/10'}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-3">
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              id="navbar-cta"
              className={`inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-full transform hover:scale-105 transition-all duration-300 ${scrolled ? 'bg-primary-500 text-white hover:bg-primary-600 hover:shadow-lg hover:shadow-primary-500/25' : 'bg-white text-primary-700 hover:bg-white/90 hover:shadow-lg hover:shadow-white/20'}`}
            >
              <img src={logoImg} alt="" className="w-5 h-5 object-contain" />
              Pesan Sekarang
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'}`}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-500 ${
            isOpen ? 'max-h-[500px] mt-4' : 'max-h-0'
          }`}
        >
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-4 py-3 text-gray-600 hover:text-primary-500 hover:bg-primary-50 rounded-xl transition-all duration-300 text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="block px-4 py-3 bg-primary-500 text-white text-center rounded-xl font-semibold text-sm mt-2 hover:bg-primary-600 transition-colors"
            >
              Pesan Sekarang
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
