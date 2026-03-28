import { Check, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function Pricing() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const hourlyPricing = [
  { title: isRTL ? 'مساحة العمل المشتركة' : 'Shared Workspace', hourly: isRTL ? '30 ج.م' : '30 EGP', daily: isRTL ? '100 ج.م' : '100 EGP', color: 'border-teal', features: isRTL ? ['منطقة عمل مفتوحة', 'إنترنت عالي السرعة', 'طباعة محدودة', 'قهوة وشاي'] : ['Open work area', 'High-speed internet', 'Limited printing', 'Coffee & tea'] },
  { title: isRTL ? 'قاعة الاجتماعات' : 'Meeting Room', hourly: isRTL ? '150 ج.م' : '150 EGP', daily: null, color: 'border-orange', features: isRTL ? ['تتسع لـ 10 أشخاص', 'شاشة وسبورة', 'مؤتمرات مرئية', 'تكييف هواء'] : ['Seats 10 people', 'Screen & whiteboard', 'Video conferencing', 'Air conditioning'] },
  { title: isRTL ? 'قاعة التدريب' : 'Training Room', hourly: isRTL ? '100 ج.م' : '100 EGP', daily: null, color: 'border-purple2', features: isRTL ? ['إعداد محاضرات', 'بروجكتور وشاشة', 'تتسع لـ 30 شخصاً', 'مساحة استراحة'] : ['Lecture setup', 'Projector & screen', 'Seats 30 people', 'Break area'] },
  { title: isRTL ? 'المكتب الإداري' : 'Private Office', hourly: isRTL ? '200 ج.م' : '200 EGP', daily: null, color: 'border-blue-400', features: isRTL ? ['مكتب خاص', 'مكتب مخصص', 'مساحة تخزين', 'خدمة الاستقبال'] : ['Private office', 'Dedicated desk', 'Storage space', 'Reception service'] },
  { title: isRTL ? 'حديقة مشكاة الخارجية' : 'Mishkat Outdoor Garden', hourly: isRTL ? '300 ج.م' : '300 EGP', daily: null, color: 'border-orange', popular: true, features: isRTL ? ['تتسع لـ 50 شخصاً', 'تكييفات', 'أجواء طبيعية هادئة', 'مساحة خارجية'] : ['Seats up to 50 people', 'Air conditioning', 'Natural peaceful ambiance', 'Outdoor space'] }];


  const monthlyPricing = [
  { title: isRTL ? 'قاعة التدريب' : 'Training Room', price: isRTL ? '25,000 ج.م' : '25,000 EGP', period: tr.pr_per_month },
  { title: isRTL ? 'المكتب الإداري' : 'Private Office', price: isRTL ? '28,000 ج.م' : '28,000 EGP', period: tr.pr_per_month },
  { title: isRTL ? 'قاعة الاجتماعات' : 'Meeting Room', price: isRTL ? '25,000 ج.م' : '25,000 EGP', period: tr.pr_per_month }];


  const eventPricing = [
  { title: isRTL ? 'ليلة سينما' : 'Movie Night', price: isRTL ? '60 ج.م' : '60 EGP', unit: tr.pr_per_person, note: isRTL ? 'يشمل مشروباً وفشاراً' : 'Includes drink & popcorn', color: 'bg-orange/10', accent: 'text-orange' },
  { title: isRTL ? 'ورشة رسم الخزف' : 'Pottery Workshop', price: isRTL ? '350 ج.م' : '350 EGP', unit: tr.pr_per_person, note: isRTL ? 'جميع المواد مشمولة' : 'All materials included', color: 'bg-teal/10', accent: 'text-teal' },
  { title: isRTL ? 'ورشة رسم المرايا' : 'Mirror Art Workshop', price: isRTL ? '350 ج.م' : '350 EGP', unit: tr.pr_per_person, note: isRTL ? 'جميع المواد مشمولة' : 'All materials included', color: 'bg-purple2/10', accent: 'text-purple2' }];


  return (
    <div className="font-montserrat" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <section className="bg-navy pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://media.base44.com/images/public/69c478b0da34c3cf42268258/668e71138_WhatsAppImage2026-03-27at80312AM.jpg" alt="Pricing" className="w-full h-full object-cover opacity-20" /> alt="Pricing" className="w-full h-full object-cover opacity-20" /> alt="Pricing" className="w-full h-full object-cover opacity-20" /> alt="Pricing" className="w-full h-full object-cover opacity-20" /> alt="Pricing" className="w-full h-full object-cover opacity-20" />
          <div className="bg-navy/70 rounded-xl absolute inset-0"></div>
        </div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-teal/20 rounded-full blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.pr_badge}</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-6">{tr.pr_h1}</h1>
          <p className="text-gray-300 text-xl">{tr.pr_hero_desc}</p>
        </div>
      </section>

      <section className="bg-lightgray py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-orange font-bold text-sm uppercase tracking-widest">{tr.pr_hourly_label}</span>
            <h2 className="text-4xl font-black text-navy mt-2">{tr.pr_hourly_h2}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hourlyPricing.map((plan, i) =>
            <div key={i} className={`bg-white rounded-2xl p-7 shadow-sm border-t-4 ${plan.color} relative ${plan.popular ? 'ring-2 ring-orange shadow-xl' : ''}`}>
                {plan.popular &&
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange text-white text-xs font-bold px-4 py-1 rounded-full">{tr.pr_popular}</span>
              }
                <h3 className="font-black text-navy text-xl mb-3">{plan.title}</h3>
                <div className="mb-1">
                  <span className="text-4xl font-black text-navy">{plan.hourly}</span>
                  <span className="text-gray-400 text-sm"> {tr.pr_per_hour}</span>
                </div>
                {plan.daily &&
              <div className="mb-4">
                    <span className="text-2xl font-bold text-gray-400">{plan.daily}</span>
                    <span className="text-gray-400 text-sm"> {tr.pr_per_day}</span>
                  </div>
              }
                <ul className="space-y-2 mt-6">
                  {plan.features.map((f, j) =>
                <li key={j} className="flex items-center gap-2 text-gray-500 text-sm">
                      <Check size={14} className="text-teal flex-shrink-0" />
                      {f}
                    </li>
                )}
                </ul>
                <Link to="/booking" className="block mt-6 bg-navy text-white text-center py-3 rounded-xl font-bold text-sm hover:bg-orange transition-colors">
                  {tr.pr_book_now}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-purple2 font-bold text-sm uppercase tracking-widest">{tr.pr_monthly_label}</span>
            <h2 className="text-4xl font-black text-navy mt-2">{tr.pr_monthly_h2}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {monthlyPricing.map((plan, i) =>
            <div key={i} className="bg-navy text-white rounded-2xl p-8 text-center hover:scale-105 transition-transform">
                <h3 className="font-bold text-gray-300 text-sm mb-4">{plan.title}</h3>
                <div className="text-3xl font-black text-white mb-1">{plan.price}</div>
                <div className="text-gray-400 text-sm">{plan.period}</div>
                <Link to="/contact" className="block mt-6 bg-orange text-white py-2 rounded-xl font-bold text-sm hover:bg-orange/90 transition-colors">
                  {tr.pr_inquire}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-lightgray py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.pr_events_label}</span>
            <h2 className="text-4xl font-black text-navy mt-2">{tr.pr_events_h2}</h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {eventPricing.map((event, i) =>
            <div key={i} className={`${event.color} rounded-2xl p-8 text-center flex flex-col`}>
                <h3 className="font-black text-navy text-lg mb-3">{event.title}</h3>
                <div className={`text-4xl font-black ${event.accent} mb-1`}>{event.price}</div>
                <div className="text-gray-500 text-sm mb-2">{event.unit}</div>
                <div className="text-gray-400 text-xs mb-5">{event.note}</div>
                <Link to="/contact" className="mt-auto block bg-navy text-white text-center py-2.5 rounded-xl font-bold text-sm hover:bg-orange transition-colors">
                  {tr.pr_inquire}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <div className="w-20 h-20 bg-orange/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <GraduationCap size={40} className="text-orange" />
          </div>
          <h2 className="text-4xl font-black text-white mb-4">{tr.pr_student_h2}</h2>
          <div className="text-7xl font-black text-orange mb-4">40%</div>
          <p className="text-gray-300 text-lg mb-8">{tr.pr_student_desc}</p>
          <Link to="/booking" className="bg-orange text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-orange/90 transition-all">
            {tr.pr_student_btn}
          </Link>
        </div>
      </section>

      <Footer />
    </div>);

}