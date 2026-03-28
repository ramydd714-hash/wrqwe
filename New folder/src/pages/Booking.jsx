import { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { CheckCircle } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLanguage } from '../hooks/useLanguage';
import { t } from '../lib/translations';

export default function Booking() {
  const { lang, isRTL } = useLanguage();
  const tr = t[lang];

  const rooms = [
    { id: 'shared', label: isRTL ? 'مساحة العمل المشتركة' : 'Shared Workspace', pricePerHour: 30, dailyPrice: 100 },
    { id: 'meeting', label: isRTL ? 'قاعة الاجتماعات' : 'Meeting Room', pricePerHour: 150 },
    { id: 'training', label: isRTL ? 'قاعة التدريب' : 'Training Room', pricePerHour: 100 },
    { id: 'office', label: isRTL ? 'المكتب الإداري' : 'Private Office', pricePerHour: 200 },
    { id: 'garden', label: isRTL ? 'حديقة مشكاة الخارجية' : 'Mishkat Outdoor Garden', pricePerHour: 300 },
  ];

  const paymentMethods = [
    { id: 'vodafone', label: isRTL ? 'فودافون كاش' : 'Vodafone Cash', icon: '📱' },
    { id: 'instapay', label: 'InstaPay', icon: '💳' },
    { id: 'fawry', label: 'Fawry', icon: '🏪' },
    { id: 'credit', label: isRTL ? 'بطاقة ائتمانية' : 'Credit Card', icon: '💰' },
    { id: 'cash', label: isRTL ? 'كاش في مشكاة هب' : 'Cash at Mishkat Hub', icon: '🏢' },
  ];

  const timeSlots = [
    { value: '10:00', label: '10:00 AM' },
    { value: '11:00', label: '11:00 AM' },
    { value: '12:00', label: '12:00 PM' },
    { value: '13:00', label: '1:00 PM' },
    { value: '14:00', label: '2:00 PM' },
    { value: '15:00', label: '3:00 PM' },
    { value: '16:00', label: '4:00 PM' },
    { value: '17:00', label: '5:00 PM' },
    { value: '18:00', label: '6:00 PM' },
    { value: '19:00', label: '7:00 PM' },
    { value: '20:00', label: '8:00 PM' },
    { value: '21:00', label: '9:00 PM' },
    { value: '22:00', label: '10:00 PM' },
    { value: '23:00', label: '11:00 PM' },
    { value: '00:00', label: '12:00 AM' },
  ];

  const [form, setForm] = useState({ room: '', date: '', time: '', hours: 1, people: 1, name: '', phone: '', email: '', isStudent: false, payment: '' });
  const [submitted, setSubmitted] = useState(false);

  const selectedRoom = rooms.find(r => r.id === form.room);
  const basePrice = selectedRoom ? selectedRoom.pricePerHour * form.hours : 0;
  const discount = form.isStudent ? basePrice * 0.4 : 0;
  const total = basePrice - discount;

  function handleChange(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    await base44.entities.Booking.create({
      ...form,
      total,
    });
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="font-montserrat min-h-screen bg-lightgray" dir={isRTL ? 'rtl' : 'ltr'}>
        <Navbar />
        <div className="flex items-center justify-center min-h-screen">
          <div className="bg-white rounded-3xl p-12 shadow-xl text-center max-w-md w-full mx-4">
            <div className="w-20 h-20 bg-teal/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={40} className="text-teal" />
            </div>
            <h2 className="text-3xl font-black text-navy mb-4">{tr.bk_success_h2}</h2>
            <p className="text-gray-500 mb-2">{tr.bk_success_p1} <strong>{form.name}</strong>!</p>
            <p className="text-gray-500 mb-6">{tr.bk_success_p2} <strong>{selectedRoom?.label}</strong> {tr.bk_success_p3}</p>
            <div className="bg-lightgray rounded-2xl p-5 text-right mb-6">
              <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">{tr.bk_room}</span><span className="font-bold text-navy">{selectedRoom?.label}</span></div>
              <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">{tr.bk_date}</span><span className="font-bold text-navy">{form.date}</span></div>
              <div className="flex justify-between text-sm mb-2"><span className="text-gray-500">{tr.bk_time}</span><span className="font-bold text-navy">{form.time} ({form.hours} {tr.bk_hour})</span></div>
              <div className="flex justify-between text-sm border-t pt-2 mt-2"><span className="font-bold text-navy">{tr.bk_total}</span><span className="font-black text-orange text-lg">{total} {tr.bk_egp}</span></div>
            </div>
            <button onClick={() => { setSubmitted(false); setForm({ room:'',date:'',time:'',hours:1,people:1,name:'',phone:'',email:'',isStudent:false,payment:'' }); }} className="bg-navy text-white px-8 py-3 rounded-full font-bold hover:bg-orange transition-colors">
              {tr.bk_book_another}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="font-montserrat" dir={isRTL ? 'rtl' : 'ltr'}>
      <Navbar />

      <section className="bg-navy pt-32 pb-20 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-80 h-80 bg-orange/10 rounded-full blur-3xl"></div>
        <div className="relative max-w-4xl mx-auto px-4 text-center">
          <span className="text-orange font-bold text-sm uppercase tracking-widest">{tr.bk_badge}</span>
          <h1 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4">{tr.bk_h1}</h1>
          <p className="text-gray-300 text-xl">{tr.bk_hero_desc}</p>
        </div>
      </section>

      <section className="bg-lightgray py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">

              {/* Room */}
              <div className="bg-white rounded-2xl p-7 shadow-sm">
                <h3 className="font-black text-navy text-xl mb-5 flex items-center gap-2">
                  <span className="w-8 h-8 bg-teal/10 rounded-full flex items-center justify-center text-teal text-sm font-bold">1</span>
                  {tr.bk_step1}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {rooms.map(room => (
                    <button key={room.id} type="button" onClick={() => handleChange('room', room.id)} className={`p-4 rounded-xl border-2 text-right transition-all ${form.room === room.id ? 'border-orange bg-orange/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      <div className="font-bold text-navy text-sm">{room.label}</div>
                      <div className="text-orange text-xs font-semibold mt-1">{room.pricePerHour} {tr.bk_egp}{tr.pr_per_hour}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Date & Time */}
              <div className="bg-white rounded-2xl p-7 shadow-sm">
                <h3 className="font-black text-navy text-xl mb-5 flex items-center gap-2">
                  <span className="w-8 h-8 bg-orange/10 rounded-full flex items-center justify-center text-orange text-sm font-bold">2</span>
                  {tr.bk_step2}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.bk_date}</label>
                    <input type="date" required min={new Date().toISOString().split('T')[0]} value={form.date} onChange={e => handleChange('date', e.target.value)} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy font-semibold focus:border-orange outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.bk_time}</label>
                    <select required value={form.time} onChange={e => handleChange('time', e.target.value)} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy font-semibold focus:border-orange outline-none transition-colors">
                      <option value="">{tr.bk_choose_time}</option>
                      {timeSlots.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.bk_hours}</label>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => handleChange('hours', Math.max(1, form.hours - 1))} className="w-10 h-10 rounded-full bg-lightgray font-bold text-navy hover:bg-gray-200 transition-colors">-</button>
                      <span className="text-2xl font-black text-navy w-8 text-center">{form.hours}</span>
                      <button type="button" onClick={() => handleChange('hours', Math.min(12, form.hours + 1))} className="w-10 h-10 rounded-full bg-lightgray font-bold text-navy hover:bg-gray-200 transition-colors">+</button>
                    </div>
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-2">{isRTL ? 'عدد الأشخاص' : 'Number of People'}</label>
                    <div className="flex items-center gap-3">
                      <button type="button" onClick={() => handleChange('people', Math.max(1, form.people - 1))} className="w-10 h-10 rounded-full bg-lightgray font-bold text-navy hover:bg-gray-200 transition-colors">-</button>
                      <span className="text-2xl font-black text-navy w-8 text-center">{form.people}</span>
                      <button type="button" onClick={() => handleChange('people', Math.min(50, form.people + 1))} className="w-10 h-10 rounded-full bg-lightgray font-bold text-navy hover:bg-gray-200 transition-colors">+</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Personal Info */}
              <div className="bg-white rounded-2xl p-7 shadow-sm">
                <h3 className="font-black text-navy text-xl mb-5 flex items-center gap-2">
                  <span className="w-8 h-8 bg-purple2/10 rounded-full flex items-center justify-center text-purple2 text-sm font-bold">3</span>
                  {tr.bk_step3}
                </h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.bk_name}</label>
                    <input required value={form.name} onChange={e => handleChange('name', e.target.value)} placeholder={tr.bk_name_ph} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy focus:border-orange outline-none transition-colors" />
                  </div>
                  <div>
                    <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.bk_phone}</label>
                    <input required value={form.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="+20 ..." className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy focus:border-orange outline-none transition-colors" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-sm font-semibold text-gray-600 block mb-2">{tr.bk_email}</label>
                    <input type="email" required value={form.email} onChange={e => handleChange('email', e.target.value)} placeholder="your@email.com" className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-navy focus:border-orange outline-none transition-colors" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input type="checkbox" checked={form.isStudent} onChange={e => handleChange('isStudent', e.target.checked)} className="w-5 h-5 rounded accent-orange" />
                      <span className="text-sm font-semibold text-gray-600">{tr.bk_student}</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-2xl p-7 shadow-sm">
                <h3 className="font-black text-navy text-xl mb-5 flex items-center gap-2">
                  <span className="w-8 h-8 bg-teal/10 rounded-full flex items-center justify-center text-teal text-sm font-bold">4</span>
                  {tr.bk_step4}
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {paymentMethods.map(pm => (
                    <button key={pm.id} type="button" onClick={() => handleChange('payment', pm.id)} className={`p-4 rounded-xl border-2 text-right flex items-center gap-3 transition-all ${form.payment === pm.id ? 'border-teal bg-teal/5' : 'border-gray-200 hover:border-gray-300'}`}>
                      <span className="text-2xl">{pm.icon}</span>
                      <span className="font-semibold text-navy text-sm">{pm.label}</span>
                    </button>
                  ))}
                </div>
                {(form.payment === 'vodafone' || form.payment === 'instapay') && (
                  <div className="mt-4 bg-orange/10 border-2 border-orange rounded-xl p-4 flex items-center gap-3">
                    <span className="text-2xl">{form.payment === 'vodafone' ? '📱' : '💳'}</span>
                    <div>
                      <div className="font-bold text-navy text-sm">{form.payment === 'vodafone' ? (isRTL ? 'رقم فودافون كاش' : 'Vodafone Cash Number') : (isRTL ? 'رقم InstaPay' : 'InstaPay Number')}</div>
                      <div className="text-orange font-black text-lg tracking-widest">01034700041</div>
                      <div className="text-gray-500 text-xs mt-1">{isRTL ? 'يرجى التحويل وإرسال إيصال الدفع عبر واتساب' : 'Please transfer and send payment receipt via WhatsApp'}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl p-7 shadow-sm sticky top-24">
                <h3 className="font-black text-navy text-xl mb-6">{tr.bk_summary}</h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-sm"><span className="text-gray-500">{tr.bk_room}</span><span className="font-semibold text-navy">{selectedRoom?.label || '—'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">{tr.bk_date}</span><span className="font-semibold text-navy">{form.date || '—'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">{tr.bk_time}</span><span className="font-semibold text-navy">{form.time || '—'}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">{tr.bk_duration}</span><span className="font-semibold text-navy">{form.hours} {tr.bk_hour}</span></div>
                  <div className="flex justify-between text-sm"><span className="text-gray-500">{tr.bk_price}</span><span className="font-semibold text-navy">{selectedRoom?.pricePerHour || 0} {tr.bk_egp}{tr.pr_per_hour}</span></div>
                  {form.isStudent && <div className="flex justify-between text-sm"><span className="text-green-600 font-semibold">{tr.bk_student_disc}</span><span className="font-semibold text-green-600">-{discount} {tr.bk_egp}</span></div>}
                  <div className="border-t pt-4 flex justify-between">
                    <span className="font-black text-navy">{tr.bk_total}</span>
                    <span className="font-black text-orange text-2xl">{total} {tr.bk_egp}</span>
                  </div>
                </div>
                <button type="submit" disabled={!form.room || !form.date || !form.time || !form.payment} className="w-full bg-orange text-white py-4 rounded-xl font-black text-lg hover:bg-orange/90 transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg">
                  {tr.bk_confirm}
                </button>
                <p className="text-xs text-gray-400 text-center mt-3">{tr.bk_whatsapp_note}</p>
              </div>
            </div>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}