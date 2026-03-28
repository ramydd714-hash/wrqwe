import { useState } from 'react';
import { X } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function Gallery() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const categories = [tr.gl_all, tr.gl_cat1, tr.gl_cat2, tr.gl_cat3, tr.gl_cat4];

  const images = [
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/3a3895709_IMG_9938.jpg', cat: tr.gl_cat1, title: isRTL ? 'مساحة العمل المشتركة' : 'Shared Workspace' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/cbe5ad724_IMG_9939.jpg', cat: tr.gl_cat1, title: isRTL ? 'قاعة العمل' : 'Work Area' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/ed6fefece_IMG_9937.jpg', cat: tr.gl_cat1, title: isRTL ? 'مكاتب فردية' : 'Individual Desks' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/5a84b902c_IMG_9960.jpg', cat: tr.gl_cat1, title: isRTL ? 'مكتب خاص' : 'Private Office' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/d0d825a52_IMG_9964.jpg', cat: tr.gl_cat1, title: isRTL ? 'طاولة اجتماعات صغيرة' : 'Small Meeting Table' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/47beeb3fd_IMG_9979.jpg', cat: tr.gl_cat3, title: isRTL ? 'الحديقة الخارجية' : 'Outdoor Garden' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/e0a35f181_IMG_9983.jpg', cat: tr.gl_cat3, title: isRTL ? 'جلسة خارجية' : 'Outdoor Seating' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/f8b9813a0_IMG_9975.jpg', cat: tr.gl_cat3, title: isRTL ? 'حديقة مشكاة' : 'Mishkat Garden' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/7b86e72aa_IMG_9933.jpg', cat: tr.gl_cat1, title: isRTL ? 'منطقة العمل المشتركة' : 'Coworking Area' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/9339bdf66_WhatsAppImage2026-03-27at81845AM.jpg', cat: tr.gl_cat3, title: isRTL ? 'حديقة مشكاة الخارجية' : 'Mishkat Outdoor Garden' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/388240d0b_WhatsAppImage2026-03-27at82224AM1.jpg', cat: tr.gl_cat2, title: isRTL ? 'قاعة التدريب' : 'Training Room' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/c9c8d2dd6_WhatsAppImage2026-03-27at82224AM.jpg', cat: tr.gl_cat2, title: isRTL ? 'قاعة الاجتماعات' : 'Meeting Room' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/ad5a28588_WhatsAppImage2026-03-27at82217AM.jpg', cat: tr.gl_cat4, title: isRTL ? 'فعالية أطفال' : 'Kids Event' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/8d5164831_WhatsAppImage2026-03-27at82218AM.jpg', cat: tr.gl_cat4, title: isRTL ? 'فعالية ترفيهية' : 'Entertainment Event' },
  { src: 'https://media.base44.com/images/public/69c478b0da34c3cf42268258/94624be79_WhatsAppImage2026-03-27at82220AM.jpg', cat: tr.gl_cat4, title: isRTL ? 'ليلة سينما' : 'Movie Night' },
  ];


  const [active, setActive] = useState(tr.gl_all);
  const [lightbox, setLightbox] = useState(null);

  const filtered = active === tr.gl_all ? images : images.filter((img) => img.cat === active);

  return (
    <div className="font-montserrat" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <section className="bg-navy pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-purple2/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="text-purple2 font-bold text-sm uppercase tracking-widest">{tr.gl_badge}</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4">{tr.gl_h1}</h1>
          <p className="text-gray-300 text-xl">{tr.gl_hero_desc}</p>
        </div>
      </section>

      <section className="bg-lightgray py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((cat) =>
            <button key={cat} onClick={() => setActive(cat)} className={`px-6 py-2 rounded-full font-bold text-sm transition-all ${active === cat ? 'bg-orange text-white shadow-lg' : 'bg-white text-navy hover:bg-gray-100 shadow-sm'}`}>
                {cat}
              </button>
            )}
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {filtered.map((img, i) =>
            <div key={i} className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-2xl shadow-sm hover:shadow-xl transition-all" onClick={() => setLightbox(img)}>
                <img src={img.src} alt={img.title} className="w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-navy/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-5">
                  <span className="text-white font-bold text-sm">{img.title}</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {lightbox &&
      <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white hover:text-orange transition-colors" onClick={() => setLightbox(null)}>
            <X size={32} />
          </button>
          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={lightbox.src} alt={lightbox.title} className="w-full rounded-2xl shadow-2xl" />
            <p className="text-white text-center mt-4 font-bold">{lightbox.title}</p>
          </div>
        </div>
      }

      <Footer />
    </div>);

}