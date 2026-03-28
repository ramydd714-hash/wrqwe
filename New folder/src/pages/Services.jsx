import { Users, Monitor, Video, BookOpen, Calendar, Film, Palette, Globe, FileText, Flag, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

function ServiceCard({ service }) {
  return (
    <div className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 border border-gray-50">
      <div className={`w-12 h-12 rounded-xl ${service.bg} flex items-center justify-center mb-5`}>
        <service.icon size={22} className={service.color} />
      </div>
      <h3 className="font-bold text-navy text-xl mb-3">{service.title}</h3>
      <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.desc}</p>
      {service.price && (
        <span className="inline-block bg-lightgray text-navy text-xs font-bold px-3 py-1 rounded-full">{service.price}</span>
      )}
    </div>
  );
}

export default function Services() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const workspaceServices = [
    { icon: Users, title: tr.svc1_title, desc: lang === 'ar' ? 'منطقة كوورك مفتوحة مع إنترنت عالي السرعة ومقاعد مريحة وأجواء منتجة. مثالية للمستقلين والعاملين عن بُعد والطلاب.' : 'Open coworking area with high-speed internet, comfortable seating, and productive atmosphere. Ideal for freelancers, remote workers, and students.', color: 'text-teal', bg: 'bg-teal/10', price: lang === 'ar' ? 'من 30 ج.م/ساعة' : 'From 30 EGP/hr' },
    { icon: Monitor, title: lang === 'ar' ? 'المكاتب الإدارية' : 'Private Offices', desc: lang === 'ar' ? 'مكاتب خاصة للأفراد أو الفرق الصغيرة التي تحتاج إلى مساحة هادئة ومخصصة للعمل المركّز واجتماعات العملاء.' : 'Private offices for individuals or small teams needing a quiet, dedicated space for focused work and client meetings.', color: 'text-purple2', bg: 'bg-purple2/10', price: lang === 'ar' ? 'من 200 ج.م/ساعة' : 'From 200 EGP/hr' },
    { icon: Video, title: tr.svc3_title, desc: lang === 'ar' ? 'قاعات اجتماعات احترافية مجهزة بشاشات وسبورات وأنظمة مؤتمرات مرئية للعروض ومكالمات العملاء.' : 'Professional meeting rooms equipped with screens, whiteboards, and video conferencing systems for presentations and client calls.', color: 'text-orange', bg: 'bg-orange/10', price: lang === 'ar' ? '150 ج.م/ساعة' : '150 EGP/hr' },
    { icon: BookOpen, title: tr.svc4_title, desc: lang === 'ar' ? 'قاعات محاضرات وتدريب مجهزة بالكامل للتدريب المؤسسي وورش العمل والجلسات الأكاديمية.' : 'Fully equipped lecture and training halls for corporate training, workshops, and academic sessions.', color: 'text-teal', bg: 'bg-teal/10', price: lang === 'ar' ? '100 ج.م/ساعة' : '100 EGP/hr' },
    { icon: Leaf, title: lang === 'ar' ? 'حديقة مشكاة الخارجية' : 'Mishkat Outdoor Garden', desc: lang === 'ar' ? 'مساحة خارجية رائعة تتسع لحد أقصى 50 شخصاً، مزودة بتكييفات وأجواء طبيعية هادئة — مثالية للفعاليات والاجتماعات في الهواء الطلق.' : 'A wonderful outdoor space accommodating up to 50 people, equipped with AC units, natural ambiance, and peaceful surroundings — perfect for outdoor events and meetings.', color: 'text-green-600', bg: 'bg-green-50', price: lang === 'ar' ? '300 ج.م/ساعة' : '300 EGP/hr' },
  ];

  const eventServices = [
    { icon: Calendar, title: tr.svc5_title, desc: lang === 'ar' ? 'استضف فعالياتك المؤسسية وإطلاق منتجاتك وورش العمل الاحترافية في مساحاتنا متعددة الأغراض.' : 'Host your corporate events, product launches, and professional workshops in our versatile spaces.', color: 'text-purple2', bg: 'bg-purple2/10' },
    { icon: Film, title: lang === 'ar' ? 'ليالي السينما' : 'Movie Nights', desc: lang === 'ar' ? 'استمتع بليالي أفلام مختارة مع الفشار والمشروبات. تجربة مجتمعية ممتعة كل شهر.' : 'Enjoy curated movie nights with popcorn and drinks. A fun community experience every month.', color: 'text-orange', bg: 'bg-orange/10', price: lang === 'ar' ? '60 ج.م/شخص (مشروب + فشار)' : '60 EGP/person (drink + popcorn)' },
    { icon: Palette, title: lang === 'ar' ? 'ورش الفنون' : 'Art Workshops', desc: lang === 'ar' ? 'ورش عمل إبداعية تشمل رسم الخزف ورسم المرايا وأنشطة فنية أخرى لجميع المستويات.' : 'Creative workshops including pottery painting, mirror art, and other artistic activities for all skill levels.', color: 'text-teal', bg: 'bg-teal/10', price: lang === 'ar' ? '350 ج.م/شخص' : '350 EGP/person' },
  ];

  const businessServices = [
    { icon: Globe, title: tr.svc7_title, desc: lang === 'ar' ? 'احصل على عنوان أعمال احترافي في مدينة نصر لتسجيل الشركة واستلام البريد والحضور المهني.' : 'Get a professional business address in Nasr City for company registration, mail reception, and professional presence.', color: 'text-orange', bg: 'bg-orange/10' },
    { icon: FileText, title: lang === 'ar' ? 'تأسيس شركة في مصر' : 'Company Formation in Egypt', desc: lang === 'ar' ? 'دعم قانوني كامل لتسجيل وتأسيس شركتك في مصر مع معالجة جميع الأوراق الحكومية المطلوبة.' : 'Full legal support to register and establish your company in Egypt with complete government paperwork processing.', color: 'text-teal', bg: 'bg-teal/10' },
    { icon: Flag, title: lang === 'ar' ? 'تأسيس شركة في أمريكا' : 'Company Formation in USA', desc: lang === 'ar' ? 'سجّل شركة LLC أو Corporation في الولايات المتحدة الأمريكية مع خدمات تأسيس الأعمال الاحترافية.' : 'Register an LLC or Corporation in the USA with our professional business formation services.', color: 'text-purple2', bg: 'bg-purple2/10' },
    { icon: Flag, title: lang === 'ar' ? 'تأسيس شركة في كندا' : 'Company Formation in Canada', desc: lang === 'ar' ? 'أسّس أعمالك في كندا مع دعم إداري وقانوني كامل من فريقنا المتخصص.' : 'Establish your business in Canada with full administrative and legal support from our specialized team.', color: 'text-orange', bg: 'bg-orange/10' },
    { icon: Flag, title: lang === 'ar' ? 'تأسيس شركة في بريطانيا' : 'Company Formation in UK', desc: lang === 'ar' ? 'أنشئ شركة محدودة في المملكة المتحدة مع خدمات التأسيس المبسّطة لدينا.' : 'Set up a limited company in the United Kingdom with our streamlined formation services.', color: 'text-teal', bg: 'bg-teal/10' },
  ];

  return (
    <div className="font-montserrat" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <section className="bg-navy pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src="https://media.base44.com/images/public/69c478b0da34c3cf42268258/a7b416218_.jpg" alt="Services" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-navy/70"></div>
        </div>
        <div className="absolute top-0 left-0 w-96 h-96 bg-orange/10 rounded-full blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="text-orange font-bold text-sm uppercase tracking-widest">{tr.sp_badge}</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-6">{tr.sp_h1}</h1>
          <p className="text-gray-300 text-xl">{tr.sp_hero_desc}</p>
        </div>
      </section>

      <section className="bg-lightgray py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-teal font-bold text-sm uppercase tracking-widest">{tr.sp_ws_label}</span>
            <h2 className="text-3xl font-black text-navy mt-2">{tr.sp_ws_h2}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {workspaceServices.map((s, i) => <ServiceCard key={i} service={s} />)}
          </div>
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-purple2 font-bold text-sm uppercase tracking-widest">{tr.sp_ev_label}</span>
            <h2 className="text-3xl font-black text-navy mt-2">{tr.sp_ev_h2}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {eventServices.map((s, i) => <ServiceCard key={i} service={s} />)}
          </div>
        </div>
      </section>

      <section className="bg-lightgray py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-orange font-bold text-sm uppercase tracking-widest">{tr.sp_biz_label}</span>
            <h2 className="text-3xl font-black text-navy mt-2">{tr.sp_biz_h2}</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {businessServices.map((s, i) => <ServiceCard key={i} service={s} />)}
          </div>
        </div>
      </section>

      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-black text-white mb-4">{tr.sp_cta_h2}</h2>
          <p className="text-gray-300 text-lg mb-8">{tr.sp_cta_desc}</p>
          <Link to="/booking" className="bg-orange text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-orange/90 transition-all">
            {tr.sp_cta_btn}
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}