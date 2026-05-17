import React from 'react';
import { Users, PartyPopper, FlameKindling, ShieldAlert, Award, Sparkles, ArrowRight } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function HallSection({ lang, t, onInquireClick }) {
  const hall = propertyData.hallBooking;

  // Suitable events mapped to icons
  const suitableEvents = [
    { name: t.hall.events.birthdays, icon: <PartyPopper className="w-5 h-5 text-pink-500" /> },
    { name: t.hall.events.meetings, icon: <Award className="w-5 h-5 text-indigo-500" /> },
    { name: t.hall.events.engagements, icon: <Sparkles className="w-5 h-5 text-amber-500" /> },
    { name: t.hall.events.functions, icon: <FlameKindling className="w-5 h-5 text-rose-500" /> }
  ];

  // Hall highlights
  const highlights = [
    t.hall.features.power,
    t.hall.features.decor,
    t.hall.features.catering
  ];

  return (
    <section id="hall" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.hall.title}
          </h2>
          <p className="text-lg text-gray-500 font-semibold mt-4">
            {t.hall.subtitle}
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Feature Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Premium Hall Image Card */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-rose-600 to-amber-600 opacity-5 blur-xl -z-10"></div>
            <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl bg-white hover-lift">
              <div className="relative group overflow-hidden aspect-[4/3]">
                <img
                  src={hall.image}
                  alt="Multipurpose Banquet Hall"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Seating Capacity Overlay */}
                <div className="absolute top-4 left-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-md bg-rose-50 text-rose-800 border border-rose-100">
                    <Users className="w-3.5 h-3.5" />
                    {t.hall.capacityVal}
                  </span>
                </div>
              </div>

              {/* Rent details summary footer */}
              <div className="p-6 grid grid-cols-2 gap-4 border-t border-gray-100 bg-gray-50/50">
                <div className="text-left">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{lang === 'en' ? 'Event Rent' : 'इवेंट बुकिंग किराया'}</div>
                  <div className="text-lg font-extrabold text-rose-900 mt-1">{hall.rent[lang]}</div>
                </div>
                <div className="text-left border-l border-gray-200 pl-4">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.hall.deposit}</div>
                  <div className="text-sm font-bold text-gray-700 mt-1.5">{hall.deposit[lang]}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Details & Events */}
          <div className="lg:col-span-6 text-left space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-rose-600 uppercase tracking-widest bg-rose-50 px-3 py-1 rounded-full">
                BANQUET & EVENTS
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                {lang === 'en' ? 'Host Unforgettable Small Events' : 'आयोजित करें अपने छोटे पारिवारिक उत्सव'}
              </h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                {lang === 'en'
                  ? 'Our ground-floor multipurpose hall is beautifully designed to accommodate up to 150 guests. It provides an ideal setting for intimate celebrations with separate catering space and backups.'
                  : 'हमारा ग्राउंड-फ्लोर बहुउद्देशीय हॉल 150 मेहमानों के बैठने की क्षमता के साथ तैयार किया गया है। अलग कैटरिंग क्षेत्र और फुल पावर बैकअप के साथ यह आपके पारिवारिक उत्सवों के लिए उत्तम स्थल है।'}
              </p>
            </div>

            {/* Suitable For */}
            <div className="space-y-4">
              <h4 className="text-base font-bold text-gray-900 uppercase tracking-wide">
                {t.hall.suitableFor}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {suitableEvents.map((evt, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 rounded-xl border border-gray-100 bg-gray-50/20">
                    <div className="p-2 rounded-lg bg-white shadow-sm flex-shrink-0">
                      {evt.icon}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{evt.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Hall Amenities List */}
            <div className="space-y-3 pt-2">
              <div className="flex flex-wrap gap-2.5">
                {highlights.map((highlight, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 bg-gray-100 border border-gray-200/50 px-3 py-1.5 rounded-lg"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600"></span>
                    {highlight}
                  </span>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <div className="pt-2">
              <button
                onClick={() => onInquireClick('hall')}
                className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 text-white px-7 py-3.5 rounded-xl font-bold shadow-lg shadow-rose-600/20 hover:shadow-rose-600/30 hover:scale-102 transition-all group"
              >
                <span>{t.hall.contactBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
