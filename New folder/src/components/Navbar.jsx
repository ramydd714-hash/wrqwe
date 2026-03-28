import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { lang, toggleLang, isRTL } = useLanguage();
  const tr = t[lang];

  const navLinks = [
    { label: tr.nav_home, path: '/' },
    { label: tr.nav_about, path: '/about' },
    { label: tr.nav_services, path: '/services' },
    { label: tr.nav_pricing, path: '/pricing' },
    { label: tr.nav_gallery, path: '/gallery' },
    { label: tr.nav_contact, path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <img src="https://media.base44.com/images/public/user_69752e88915695937cdeaf39/39cb161bc_WhatsAppImage2026-03-26at15919AM1.jpeg" alt="Mishkat Hub" className="h-11 w-11 rounded-full object-cover shadow-md" />
          </Link>

          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-semibold transition-colors font-montserrat ${
                  location.pathname === link.path ? 'text-orange' : 'text-navy hover:text-orange'
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/booking"
              className="bg-orange text-white px-5 py-2 rounded-full text-sm font-bold font-montserrat hover:bg-orange/90 transition-all shadow-md hover:shadow-lg"
            >
              {tr.nav_book}
            </Link>
            <button
              onClick={toggleLang}
              className="text-sm font-bold text-navy border border-navy rounded-full px-3 py-1 hover:bg-navy hover:text-white transition-all"
            >
              {lang === 'ar' ? 'EN' : 'ع'}
            </button>
          </div>

          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggleLang}
              className="text-sm font-bold text-navy border border-navy rounded-full px-3 py-1 hover:bg-navy hover:text-white transition-all"
            >
              {lang === 'ar' ? 'EN' : 'ع'}
            </button>
            <button className="text-navy" onClick={() => setOpen(!open)}>
              {open ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 flex flex-col gap-4">
          {navLinks.map(link => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`text-sm font-semibold font-montserrat ${
                location.pathname === link.path ? 'text-orange' : 'text-navy'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/booking"
            onClick={() => setOpen(false)}
            className="bg-orange text-white px-5 py-2 rounded-full text-sm font-bold font-montserrat text-center"
          >
            {tr.nav_book}
          </Link>
        </div>
      )}
    </nav>
  );
}