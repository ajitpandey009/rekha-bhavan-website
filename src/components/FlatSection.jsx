import React from 'react';
import { Bed, ChefHat, Bath, Car, Droplets, Grid, DollarSign, ShieldAlert, ArrowRight } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function FlatSection({ lang, t, onInquireClick }) {
  const flat = propertyData.flat2BHK;

  // Facility items mapped to beautiful Lucide icons
  const facilities = [
    { label: t.flats.items.bedrooms, icon: <Bed className="w-5 h-5 text-blue-600" /> },
    { label: t.flats.items.kitchen, icon: <ChefHat className="w-5 h-5 text-indigo-600" /> },
    { label: t.flats.items.bathrooms, icon: <Bath className="w-5 h-5 text-teal-600" /> },
    { label: t.flats.items.parking, icon: <Car className="w-5 h-5 text-sky-600" /> },
    { label: t.flats.items.water, icon: <Droplets className="w-5 h-5 text-blue-500" /> },
    { label: t.flats.items.balcony, icon: <Grid className="w-5 h-5 text-emerald-600" /> }
  ];

  return (
    <section id="flats" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.flats.title}
          </h2>
          <p className="text-lg text-gray-500 font-semibold mt-4">
            {t.flats.subtitle}
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        {/* Feature Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Side: Interactive Premium Card */}
          <div className="lg:col-span-6 relative">
            <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 opacity-5 blur-xl -z-10"></div>
            <div className="overflow-hidden rounded-3xl border border-gray-100 shadow-xl bg-white hover-lift">
              <div className="relative group overflow-hidden aspect-[4/3]">
                <img
                  src={flat.image}
                  alt="2 BHK Flat Interior"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Availability Badge */}
                <div className="absolute top-4 left-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold shadow-md ${
                    flat.status === 'available'
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-100'
                      : 'bg-rose-50 text-rose-800 border border-rose-100'
                  }`}>
                    <span className={`w-2 h-2 rounded-full ${flat.status === 'available' ? 'bg-emerald-500' : 'bg-rose-500'}`}></span>
                    {flat.status === 'available' ? t.flats.available : t.flats.occupied}
                  </span>
                </div>
              </div>

              {/* Quick Summary Bar */}
              <div className="p-6 grid grid-cols-2 gap-4 border-t border-gray-100 bg-gray-50/50">
                <div className="text-left">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.flats.rent}</div>
                  <div className="text-lg font-extrabold text-blue-900 mt-1">{flat.rent[lang]}</div>
                </div>
                <div className="text-left border-l border-gray-200 pl-4">
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.flats.securityDeposit}</div>
                  <div className="text-sm font-bold text-gray-700 mt-1.5">{flat.deposit[lang]}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Information & Facilities */}
          <div className="lg:col-span-6 text-left space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-3 py-1 rounded-full">
                2 BHK APARTMENT
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-gray-900 leading-tight">
                {lang === 'en' ? 'Spacious Family Living Spaces' : 'परिवार के लिए हवादार और विशाल फ्लैट्स'}
              </h3>
              <p className="text-gray-600 leading-relaxed font-medium">
                {lang === 'en'
                  ? 'Our premium 2 BHK flats offer ample natural light, cross-ventilation, and modern fittings. Perfectly tailored for families who value safety, privacy, and accessibility.'
                  : 'हमारे प्रीमियम 2 BHK फ्लैट्स प्रचुर प्राकृतिक प्रकाश, क्रॉस-वेंटिलेशन और आधुनिक फिटिंग्स से लैस हैं। यह परिवारों के लिए पूरी तरह से सुरक्षित, निजी और सुलभ रहने का विकल्प है।'}
              </p>
            </div>

            {/* Facilities Grid */}
            <div className="space-y-4">
              <h4 className="text-base font-bold text-gray-900 uppercase tracking-wide">
                {t.flats.facilities}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {facilities.map((fac, i) => (
                  <div key={i} className="flex items-center gap-3.5 p-3 rounded-xl border border-gray-100/70 hover:border-blue-100 hover:bg-blue-50/10 transition-all">
                    <div className="p-2 rounded-lg bg-gray-50 flex-shrink-0">
                      {fac.icon}
                    </div>
                    <span className="text-sm font-semibold text-gray-700">{fac.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact CTA */}
            <div className="pt-4">
              <button
                onClick={() => onInquireClick('2bhk')}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-xl font-bold shadow-lg shadow-blue-600/20 hover:shadow-blue-600/30 hover:scale-102 transition-all group"
              >
                <span>{t.flats.contactBtn}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
