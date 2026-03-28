import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function Contact() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);

  return (
    <div className="font-montserrat" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <section className="bg-navy pt-32 pb-20 relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.ct_badge}</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4">{tr.ct_h1}</h1>
          <p className="text-gray-300 text-xl">{tr.ct_hero_desc}</p>
        </div>
      </section>

      <section className="bg-lightgray py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-black text-navy mb-8">{tr.ct_find_us}</h2>

              <div className="space-y-5 mb-10">
                <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="w-12 h-12 bg-teal/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={22} className="text-teal" />
                  </div>
                  <div>
                    <div className="font-bold text-navy mb-1">{tr.ct_location}</div>
                    <div className="text-gray-500">{tr.footer_address}</div>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="w-12 h-12 bg-orange/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={22} className="text-orange" />
                  </div>
                  <div>
                    <div className="font-bold text-navy mb-1">{tr.ct_phone}</div>
                    <a href="tel:+201034700041" className="text-gray-500 hover:text-orange transition-colors">+20 10 3470 0041</a>
                  </div>
                </div>

                <div className="flex items-start gap-4 bg-white rounded-2xl p-5 shadow-sm">
                  <div className="w-12 h-12 bg-purple2/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={22} className="text-purple2" />
                  </div>
                  <div>
                    <div className="font-bold text-navy mb-1">{tr.ct_email}</div>
                    <a href="mailto:info@mishkacompany.com" className="text-gray-500 hover:text-purple2 transition-colors">info@mishkacompany.com</a>
                  </div>
                </div>
              </div>

              <a href="https://wa.me/201034700041" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-green-500 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-green-600 transition-all shadow-xl w-full justify-center mb-8">
                <MessageCircle size={22} />
                {tr.ct_whatsapp}
              </a>

              <div className="rounded-2xl overflow-hidden shadow-sm h-64">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1726.1!2d31.3303088!3d30.0431246!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14583f007b400bab:0x8676d4e584b273fa!2sMISHKAT+HUB!5e0!3m2!1sar!2seg!4v1234567890"
                  width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Mishkat Hub Location"
                />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 shadow-sm">
              {sent ? (
                <div className="flex flex-col items-center justify-center h-full text-center py-12">
                  <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle size={40} className="text-teal" />
                  </div>
                  <h3 className="text-2xl font-black text-navy mb-3">{tr.ct_success_h3}</h3>
                  <p className="text-gray-500 mb-6">{tr.ct_success_p}</p>
                  <button onClick={() => { setSent(false); setForm({ name:'',email:'',phone:'',message:'' }); }} className="bg-navy text-white px-8 py-3 rounded-full font-bold hover:bg-orange transition-colors">
                    {tr.ct_send_another}
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-3xl font-black text-navy mb-8">{tr.ct_send_h2}</h2>
                  <form onSubmit={e => { e.preventDefault(); setSent(true); }} className="space-y-5">
                    <div>
                      <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.ct_fullname}</label>
                      <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder={tr.ct_name_ph} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy focus:border-orange outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.ct_email_label}</label>
                      <input type="email" required value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="your@email.com" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy focus:border-orange outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.ct_phone_label}</label>
                      <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="+20 ..." className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy focus:border-orange outline-none transition-colors" />
                    </div>
                    <div>
                      <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.ct_message}</label>
                      <textarea required rows={5} value={form.message} onChange={e => setForm({...form, message: e.target.value})} placeholder={tr.ct_message_ph} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy focus:border-orange outline-none transition-colors resize-none" />
                    </div>
                    <button type="submit" className="w-full bg-orange text-white py-4 rounded-xl font-black text-lg hover:bg-orange/90 transition-all shadow-lg">
                      {tr.ct_send_btn}
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}