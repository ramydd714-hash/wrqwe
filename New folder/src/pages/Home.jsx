import { Link } from 'react-router-dom';
import { Users, Briefcase, Video, BookOpen, Calendar, FileText, Globe, ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function Home() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const services = [
  { icon: Users, title: tr.svc1_title, desc: tr.svc1_desc, color: 'text-teal', bg: 'bg-teal/10' },
  { icon: Briefcase, title: tr.svc2_title, desc: tr.svc2_desc, color: 'text-purple2', bg: 'bg-purple2/10' },
  { icon: Video, title: tr.svc3_title, desc: tr.svc3_desc, color: 'text-orange', bg: 'bg-orange/10' },
  { icon: BookOpen, title: tr.svc4_title, desc: tr.svc4_desc, color: 'text-teal', bg: 'bg-teal/10' },
  { icon: Calendar, title: tr.svc5_title, desc: tr.svc5_desc, color: 'text-purple2', bg: 'bg-purple2/10' },
  { icon: FileText, title: tr.svc6_title, desc: tr.svc6_desc, color: 'text-orange', bg: 'bg-orange/10' },
  { icon: Globe, title: tr.svc7_title, desc: tr.svc7_desc, color: 'text-teal', bg: 'bg-teal/10' }];


  const stats = [
  { value: '+500', label: tr.stat_members },
  { value: '8', label: tr.stat_workspaces },
  { value: '+5', label: tr.stat_rooms },
  { value: '+100', label: tr.stat_events }];


  const Arrow = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="font-montserrat" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-screen flex items-center bg-navy overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://media.base44.com/images/public/69c478b0da34c3cf42268258/defcc942f_WhatsAppImage2026-03-28at21149AM.jpg" alt="Mishkat Hub" className="w-full h-full object-cover opacity-30" /> alt="Mishkat Hub" className="w-full h-full object-cover opacity-30" /> alt="Mishkat Hub" className="w-full h-full object-cover opacity-30" /> alt="Mishkat Hub" className="w-full h-full object-cover opacity-20" /> alt="Mishkat Hub" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-navy/60"></div>
        </div>
        <div className="absolute inset-0">
          <div className="absolute top-20 left-0 w-96 h-96 bg-teal/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-80 h-80 bg-purple2/20 rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-orange/10 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-teal animate-pulse"></span>
              <span className="text-teal text-sm font-semibold">{tr.hero_badge}</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              {tr.hero_h1_1} <span className="text-orange">•</span> {tr.hero_h1_2} <span className="text-teal">•</span><br />
              {tr.hero_h1_3} <span className="text-purple2">•</span> {tr.hero_h1_4}
            </h1>
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed mb-10 max-w-2xl">
              {tr.hero_desc}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/booking" className="bg-orange text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-orange/90 transition-all shadow-xl hover:shadow-orange/30 hover:-translate-y-0.5">
                {tr.hero_book}
              </Link>
              <Link to="/services" className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all backdrop-blur-sm">
                {tr.hero_services}
              </Link>
              <Link to="/contact" className="bg-teal text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-teal/90 transition-all">
                {tr.hero_contact}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) =>
            <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-black text-navy mb-2">{s.value}</div>
                <div className="text-gray-500 font-semibold">{s.label}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="bg-lightgray py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.services_label}</span>
            <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 mb-4">{tr.services_h2}</h2>
            <p className="text-gray-500 max-w-xl mx-auto text-lg">{tr.services_desc}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {services.map((s, i) =>
            <div key={i} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 group cursor-pointer">
                <div className={`w-12 h-12 rounded-xl ${s.bg} flex items-center justify-center mb-4`}>
                  <s.icon size={22} className={s.color} />
                </div>
                <h3 className="font-bold text-navy text-lg mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            )}
          </div>
          <div className="text-center mt-12">
            <Link to="/services" className="inline-flex items-center gap-2 text-orange font-bold hover:gap-3 transition-all">
              {tr.services_link} <Arrow size={18} />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Us */}
      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.why_label}</span>
              <h2 className="text-4xl md:text-5xl font-black text-navy mt-3 mb-6 whitespace-pre-line">{tr.why_h2}</h2>
              <p className="text-gray-500 text-lg mb-8">{tr.why_desc}</p>
              <ul className="space-y-4">
                {[tr.why_f1, tr.why_f2, tr.why_f3, tr.why_f4, tr.why_f5].map((item, i) =>
                <li key={i} className="flex items-start gap-3">
                    <CheckCircle size={20} className="text-teal flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{item}</span>
                  </li>
                )}
              </ul>
              <Link to="/about" className="inline-flex items-center gap-2 mt-8 bg-navy text-white px-8 py-4 rounded-full font-bold hover:bg-navy/90 transition-all">
                {tr.why_link} <Arrow size={18} />
              </Link>
            </div>
            <div className="relative">
              <img src="https://media.base44.com/images/public/69c478b0da34c3cf42268258/647338392_WhatsApp_Image_2026-03-27_at_82220_AM.jpeg" alt="Coworking" className="rounded-3xl shadow-2xl w-full object-cover h-96" />
              <div className="absolute -bottom-6 -right-6 bg-orange text-white rounded-2xl p-6 shadow-xl">
                <div className="text-3xl font-black">25%</div>
                <div className="text-sm font-semibold">{isRTL ? 'خصم الطلاب' : 'Student Discount'}</div>
              </div>
              <div className="absolute -top-6 -left-6 bg-teal text-white rounded-2xl p-4 shadow-xl">
                <div className="text-2xl font-black">30 {isRTL ? 'ج.م' : 'EGP'}</div>
                <div className="text-xs font-semibold">{isRTL ? 'في الساعة' : 'per hour'}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">{tr.cta_h2}</h2>
          <p className="text-gray-300 text-lg mb-10">{tr.cta_desc}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/booking" className="bg-orange text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-orange/90 transition-all shadow-xl">
              {tr.cta_book}
            </Link>
            <Link to="/pricing" className="bg-white/10 border border-white/20 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all">
              {tr.cta_pricing}
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>);

}