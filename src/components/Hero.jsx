import React from 'react';
import { Phone, ShieldCheck, Bed, Compass, CalendarCheck2 } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function Hero({ lang, t, onInquireClick }) {
  const statsList = [
    { label: t.hero.stats.flats, icon: <ShieldCheck className="w-5 h-5 text-blue-600" />, value: "2 BHK" },
    { label: t.hero.stats.rooms, icon: <Bed className="w-5 h-5 text-indigo-600" />, value: "Single" },
    { label: t.hero.stats.hall, icon: <CalendarCheck2 className="w-5 h-5 text-teal-600" />, value: "150 pax" },
    { label: t.hero.stats.parking, icon: <Compass className="w-5 h-5 text-sky-600" />, value: "Covered" }
  ];

  return (
    <section id="home" className="relative bg-gradient-to-b from-blue-50/50 via-white to-white pt-24 pb-16 lg:pt-36 lg:pb-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-left space-y-6 md:space-y-8 max-w-2xl">
            {/* Super Tagline */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 border border-blue-100 text-xs md:text-sm font-bold text-blue-800 tracking-wide uppercase">
              <span className="w-2 h-2 rounded-full bg-blue-600 animate-ping"></span>
              {t.hero.tagline}
            </div>

            {/* Main Premium Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 leading-tight tracking-tight">
              {t.hero.title} <br />
              <span className="gradient-text">{propertyData.buildingName[lang]}</span>
            </h1>

            {/* Paragraph Description */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed font-medium">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a
                href={`tel:${propertyData.owner.phoneDial}`}
                className="flex items-center justify-center gap-2.5 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl text-base font-bold shadow-xl shadow-blue-600/25 hover:shadow-blue-600/35 hover:-translate-y-0.5 transition-all"
              >
                <Phone className="w-5 h-5" />
                <span>{t.hero.callNow}</span>
              </a>

              <button
                onClick={() => onInquireClick('general')}
                className="flex items-center justify-center gap-2.5 bg-white border-2 border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-2xl text-base font-bold hover:-translate-y-0.5 transition-all"
              >
                <span>{lang === 'en' ? 'Quick Inquiry' : 'त्वरित पूछताछ'}</span>
              </button>
            </div>

            {/* Quick Feature/Stat Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-gray-100">
              {statsList.map((stat, i) => (
                <div key={i} className="bg-white p-3 rounded-xl border border-gray-100/80 shadow-sm flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gray-50 flex-shrink-0">
                    {stat.icon}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-gray-900 leading-none">{stat.value}</div>
                    <div className="text-xs font-semibold text-gray-500 mt-1">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>

          </div>

          {/* Right Image/Banner Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Subtle background glow decorator */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 opacity-20 blur-2xl -z-10 animate-pulse"></div>
              
              {/* Outer image frame with shadow and custom lift */}
              <div className="overflow-hidden rounded-3xl border-4 border-white shadow-2xl bg-white aspect-[4/3] sm:aspect-square lg:aspect-[4/5] object-cover group">
                <img
                  src="/images/building_exterior.png"
                  alt="Rekha Bhavan Building Exterior"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>

              {/* Overlapping Info Card */}
              <div className="absolute bottom-6 -left-6 sm:-left-8 bg-white/95 backdrop-blur px-5 py-4 rounded-2xl shadow-xl border border-gray-100 max-w-[240px] hidden sm:flex items-center gap-3.5 hover:scale-105 transition-all">
                <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600">
                  <Compass className="w-6 h-6 animate-spin-slow" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Modern Living</h4>
                  <p className="text-xs font-semibold text-gray-500 mt-0.5">Manendragarh, Chhattisgarh</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
