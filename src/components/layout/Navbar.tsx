import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useScrollPosition } from '@/hooks/useScrollPosition';

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/courses', label: 'Courses' },
  { to: '/free-trial', label: 'Free Trial' },
  { to: '/contact', label: 'Contact' },
];

export function Navbar() {
  const isScrolled = useScrollPosition(100);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        isScrolled || isMenuOpen
          ? 'bg-navy/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <img
              src="/images/logo.png"
              alt="Global Quran Academy"
              className="h-16 w-auto rounded-lg"
            />
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative font-body text-sm font-medium uppercase tracking-[1px] transition-colors duration-300 ${
                  isActive(link.to) ? 'text-gold' : 'text-white hover:text-gold'
                }`}
              >
                {link.label}
                <span
                  className={`absolute -bottom-1 left-0 h-[2px] bg-gold transition-transform duration-300 origin-center ${
                    isActive(link.to) ? 'w-full scale-x-100' : 'w-full scale-x-0 hover:scale-x-100'
                  }`}
                />
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <Link
            to="/free-trial"
            className="hidden lg:inline-flex items-center px-6 py-2.5 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-full hover:bg-gold-light hover:-translate-y-0.5 transition-all duration-300"
          >
            Book Free Trial
          </Link>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-white"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="lg:hidden bg-navy overflow-hidden"
          >
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setIsMenuOpen(false)}
                  className={`block font-display text-2xl ${
                    isActive(link.to) ? 'text-gold' : 'text-white hover:text-gold'
                  } transition-colors duration-300`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/free-trial"
                onClick={() => setIsMenuOpen(false)}
                className="inline-block mt-4 px-6 py-3 bg-gold text-navy font-body text-sm font-medium uppercase tracking-[1px] rounded-full"
              >
                Book Free Trial
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
