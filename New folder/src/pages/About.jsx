import { Users, Zap, Heart, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function About() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const values = [
  { icon: Users, title: tr.about_v1_title, desc: tr.about_v1_desc, color: 'text-teal', bg: 'bg-teal/10' },
  { icon: Zap, title: tr.about_v2_title, desc: tr.about_v2_desc, color: 'text-orange', bg: 'bg-orange/10' },
  { icon: Heart, title: tr.about_v3_title, desc: tr.about_v3_desc, color: 'text-purple2', bg: 'bg-purple2/10' },
  { icon: Globe, title: tr.about_v4_title, desc: tr.about_v4_desc, color: 'text-teal', bg: 'bg-teal/10' }];


  const serveItems = [tr.about_s1, tr.about_s2, tr.about_s3, tr.about_s4, tr.about_s5, tr.about_s6];

  return (
    <div className="font-montserrat" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <section className="bg-navy pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-96 h-96 bg-teal/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-purple2/20 rounded-full blur-3xl"></div>
        </div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.about_badge}</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-6">{tr.about_h1}</h1>
          <p className="text-gray-300 text-xl leading-relaxed">{tr.about_hero_desc}</p>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img src="https://media.base44.com/images/public/69c478b0da34c3cf42268258/5f19b820d_ChatGPTImage27202607_43_20.png" alt="About" className="rounded-3xl shadow-2xl w-full object-cover h-96" />
            </div>
            <div>
              <span className="text-orange font-bold text-sm uppercase tracking-widest">{tr.about_mission_label}</span>
              <h2 className="text-4xl font-black text-navy mt-3 mb-6">{tr.about_mission_h2}</h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">{tr.about_mission_p1}</p>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">{tr.about_mission_p2}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-lightgray rounded-2xl p-5">
                  <div className="text-3xl font-black text-navy">2024</div>
                  <div className="text-gray-500 text-sm font-semibold">{tr.about_founded}</div>
                </div>
                <div className="bg-lightgray rounded-2xl p-5">
                  <div className="text-3xl font-black text-navy">+500</div>
                  <div className="text-gray-500 text-sm font-semibold">{tr.about_members}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-lightgray py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.about_values_label}</span>
            <h2 className="text-4xl font-black text-navy mt-3">{tr.about_values_h2}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) =>
            <div key={i} className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-lg transition-all">
                <div className={`w-12 h-12 rounded-xl ${v.bg} flex items-center justify-center mb-5`}>
                  <v.icon size={22} className={v.color} />
                </div>
                <h3 className="font-bold text-navy text-lg mb-3">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange font-bold text-sm uppercase tracking-widest">{tr.about_serve_label}</span>
            <h2 className="text-4xl font-black text-navy mt-3">{tr.about_serve_h2}</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {serveItems.map((item, i) =>
            <div key={i} className="bg-navy text-white rounded-2xl p-6 text-center hover:bg-orange transition-all cursor-default">
                <div className="font-bold">{item}</div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-teal py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4">{tr.about_cta_h2}</h2>
          <p className="text-white/80 text-lg mb-8">{tr.about_cta_desc}</p>
          <Link to="/contact" className="bg-white text-navy px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-all">
            {tr.about_cta_btn}
          </Link>
        </div>
      </section>

      <Footer />
    </div>);

}