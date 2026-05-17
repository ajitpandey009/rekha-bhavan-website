import React from 'react';
import { Bed, ShowerHead, CheckCircle2, ShieldCheck, HelpCircle, ArrowRight } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function RoomSection({ lang, t, onInquireClick }) {
  const room = propertyData.singleRoom;

  const roomSpecs = [
    { label: t.rooms.furnished, val: t.rooms.furnishedVal, icon: <Bed className="w-5 h-5 text-indigo-600" /> },
    { label: t.rooms.bathroom, val: t.rooms.bathroomVal, icon: <ShowerHead className="w-5 h-5 text-teal-600" /> }
  ];

  return (
    <section id="rooms" className="py-20 bg-gray-50/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.rooms.title}
          </h2>
          <p className="text-lg text-gray-500 font-semibold mt-4">
            {t.rooms.subtitle}
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Feature Split Layout (Inverted for balance) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Information & Features */}
          <div className="lg:col-span-6 text-left space-y-8 order-2 lg:order-1">
            <div className="space-y-4">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-3 py-1 rounded-full">
                SINGLE ROOM
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                {lang === 'en' ? 'Convenient & Budget-Friendly Stays' : 'सुविधाजनक और किफायती रहने का स्थान'}
              </h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                {lang === 'en'
                  ? 'Designed specifically for independent students and working professionals. Get a clean, quiet, and fully ventilated single room equipped with an attached bathroom and standard conveniences.'
                  : 'विशेष रूप से स्वतंत्र छात्रों और कामकाजी पेशेवरों के लिए डिज़ाइन किया गया। अटैच्ड बाथरूम और मानक सुविधाओं से लैस एक साफ, शांत और पूरी तरह हवादार कमरा प्राप्त करें।'}
              </p>
            </div>

            {/* Quick Specs List */}
            <div className="space-y-4">
              {roomSpecs.map((spec, i) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-gray-100 shadow-sm hover:border-indigo-100 hover:shadow-md transition-all">
                  <div className="p-2.5 rounded-xl bg-gray-50 flex-shrink-0 mt-0.5">
                    {spec.icon}
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-gray-900 leading-tight">{spec.label}</h4>
                    <p className="text-sm font-semibold text-gray-500 mt-1">{spec.val}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Contact CTA */}
            <div className="pt-4">
              <button
                onClick={() => onInquireClick('room')}
                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-7 py-3.5 rounded-xl font-bold shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 hover:scale-102 transition-all group"
              >
                <span>{t.rooms.contactBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Side: Interactive Room Card */}
          <div className="lg:col-span-6 relative order-1 lg:order-2">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-indigo-600 to-purple-600 opacity-5 blur-xl -z-10"></div>
            <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl bg-white hover-lift">
              <div className="relative group overflow-hidden aspect-[4/3]">
                <img
                  src={room.image}
                  alt="Cozy Single Room Interior"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Availability Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-md ${
                    room.status === 'available'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                      : 'bg-rose-50 text-rose-800 border border-rose-100'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${room.status === 'available' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    {room.status === 'available' ? t.rooms.available : t.rooms.occupied}
                  </span>
                </div>
              </div>

              {/* Quick Summary Bar */}
              <div className="p-6 grid grid-cols-2 gap-4 border-t border-gray-100 bg-gray-50/50">
                <div className="text-left">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.rooms.rent}</div>
                  <div className="text-lg font-extrabold text-indigo-900 mt-1">{room.rent[lang]}</div>
                </div>
                <div className="text-left border-l border-gray-200 pl-4">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{lang === 'en' ? 'Deposit' : 'जमानत राशि'}</div>
                  <div className="text-sm font-bold text-gray-700 mt-1.5">{room.deposit[lang]}</div>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
