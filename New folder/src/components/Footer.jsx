import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function Footer() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const navItems = [
    { label: tr.nav_home, path: '/' },
    { label: tr.nav_about, path: '/about' },
    { label: tr.nav_services, path: '/services' },
    { label: tr.nav_pricing, path: '/pricing' },
    { label: tr.nav_gallery, path: '/gallery' },
    { label: tr.nav_contact, path: '/contact' },
  ];

  return (
    <footer className="bg-navy text-white" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-2">
            <img src="https://media.base44.com/images/public/user_69752e88915695937cdeaf39/39cb161bc_WhatsAppImage2026-03-26at15919AM1.jpeg" alt="Mishkat Hub" className="h-14 w-14 rounded-full object-cover mb-4 shadow-lg" />
            <p className="text-gray-300 text-sm leading-relaxed max-w-xs font-montserrat">
              {tr.footer_desc}
            </p>
            <div className="flex gap-4 mt-6">
              <a href="https://www.facebook.com/share/17NNyNNpzf/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Facebook size={16} />
              </a>
              <a href="https://www.instagram.com/mishkat.hub/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-orange transition-colors">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-teal mb-4 font-montserrat">{tr.footer_links}</h4>
            <ul className="space-y-2">
              {navItems.map(item => (
                <li key={item.path}>
                  <Link to={item.path} className="text-gray-300 text-sm hover:text-orange transition-colors font-montserrat">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-sm uppercase tracking-widest text-teal mb-4 font-montserrat">{tr.footer_contact}</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-300 text-sm font-montserrat">
                <MapPin size={16} className="text-teal mt-0.5 flex-shrink-0" />
                <a href="https://www.google.com/maps/place/MISHKAT+HUB/@30.0432011,31.3328726,18z/data=!4m6!3m5!1s0x14583f007b400bab:0x8676d4e584b273fa!8m2!3d30.0431246!4d31.3328837!16s%2Fg%2F11yf5mckph?entry=ttu" target="_blank" rel="noopener noreferrer" className="hover:text-teal transition-colors">{tr.footer_address}</a>
              </li>
              <li className="flex items-center gap-2 text-gray-300 text-sm font-montserrat">
                <Phone size={16} className="text-teal flex-shrink-0" />
                +20 10 3470 0041
              </li>
              <li className="flex items-center gap-2 text-gray-300 text-sm font-montserrat">
              <Mail size={16} className="text-teal flex-shrink-0" />
              info@mishkacompany.com
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 text-center text-gray-400 text-xs font-montserrat">
          {tr.footer_copy.replace('{year}', new Date().getFullYear())}
        </div>
      </div>
    </footer>
  );
}