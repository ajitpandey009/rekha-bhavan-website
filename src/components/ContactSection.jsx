import React, { useState } from 'react';
import { User, Phone, MapPin, Clock, Send, PhoneCall } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function ContactSection({ lang, t }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    unitType: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.unitType) {
      alert(lang === 'en' ? 'Please fill all required fields.' : 'कृपया सभी आवश्यक फ़ील्ड भरें।');
      return;
    }
    setSuccess(true);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            {t.contact.title}
          </h2>
          <p className="text-lg text-gray-500 font-semibold mt-4">
            {t.contact.subtitle}
          </p>
          <div className="w-20 h-1 bg-blue-600 mx-auto mt-6 rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contacts & Maps */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <div className="bg-gray-50/50 p-8 rounded-3xl border border-gray-100 shadow-sm space-y-6">
              
              <h3 className="text-xl font-extrabold text-gray-900">
                {lang === 'en' ? 'Owner Details' : 'मालिक का विवरण'}
              </h3>

              {/* Owner card */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-blue-600 flex-shrink-0">
                  <User className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.contact.owner}</div>
                  <div className="text-base font-extrabold text-gray-900 mt-0.5">{propertyData.owner.name[lang]}</div>
                </div>
              </div>

              {/* Call details */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-green-50 flex items-center justify-center text-green-600 flex-shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.contact.phone}</div>
                  <a
                    href={`tel:${propertyData.owner.phoneDial}`}
                    className="text-base font-extrabold text-gray-900 hover:text-blue-600 transition-colors mt-0.5 block"
                  >
                    {propertyData.owner.phone}
                  </a>
                </div>
              </div>

              {/* Address details */}
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 flex-shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.contact.address}</div>
                  <div className="text-sm font-semibold text-gray-700 mt-1 leading-relaxed">
                    {propertyData.owner.address[lang]}
                  </div>
                </div>
              </div>

              {/* Timing details */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-amber-50 flex items-center justify-center text-amber-600 flex-shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">{t.contact.timing}</div>
                  <div className="text-sm font-bold text-gray-700 mt-0.5">{t.contact.timingVal}</div>
                </div>
              </div>

            </div>

            {/* Quick Contact Action CTAs */}
            <div className="flex gap-4">
              <a
                href={`tel:${propertyData.owner.phoneDial}`}
                className="flex-1 flex items-center justify-center gap-2 bg-blue-50 border border-blue-200 hover:bg-blue-100 text-blue-800 py-3.5 rounded-2xl font-bold transition-all shadow-sm"
              >
                <PhoneCall className="w-4 h-4" />
                <span>{t.contact.callOwnerBtn}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Direct Inquiry Form or Success State */}
          <div className="lg:col-span-7">
            {success ? (
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6 text-center py-12 animate-fadeIn">
                <div className="w-16 h-16 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-4 animate-bounce">
                  <PhoneCall className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-black text-gray-900">
                  {lang === 'en' ? 'Thank You!' : 'धन्यवाद!'}
                </h3>
                <p className="text-sm font-semibold text-gray-600 leading-relaxed max-w-sm mx-auto">
                  {lang === 'en' 
                    ? `Your inquiry for a ${formData.unitType} is ready! Please call the ${propertyData.owner.name[lang]} directly at ${propertyData.owner.phone} to confirm details and schedule a viewing.`
                    : `आपका ${formData.unitType} के लिए पूछताछ विवरण तैयार है! विवरण की पुष्टि करने और देखने का समय तय करने के लिए कृपया ${propertyData.owner.name[lang]} से सीधे ${propertyData.owner.phone} पर संपर्क करें।`}
                </p>
                <div className="pt-4 max-w-xs mx-auto">
                  <a
                    href={`tel:${propertyData.owner.phoneDial}`}
                    className="flex items-center justify-center gap-2.5 w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold shadow-xl shadow-blue-600/30 hover:scale-[1.02] transition-all"
                  >
                    <Phone className="w-5 h-5" />
                    <span>{t.contact.callOwnerBtn}</span>
                  </a>
                </div>
                <button
                  onClick={() => setSuccess(false)}
                  className="text-xs font-bold text-gray-400 hover:text-blue-600 transition-colors pt-2 block mx-auto underline"
                >
                  {lang === 'en' ? 'Go Back' : 'वापस जाएँ'}
                </button>
              </div>
            ) : (
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-xl space-y-6">
                
                <h3 className="text-xl font-extrabold text-gray-900 text-left border-b border-gray-50 pb-4">
                  {t.contact.formTitle}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-5 text-left">
                  
                  {/* Row: Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label htmlFor="name" className="text-sm font-bold text-gray-700">
                        {t.contact.formName} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        required
                        placeholder="e.g. Rahul Sharma"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-sm font-bold text-gray-700">
                        {t.contact.formPhone} <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        placeholder="e.g. +91 99999 88888"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold transition-all"
                      />
                    </div>
                  </div>

                  {/* Dropdown selection */}
                  <div className="space-y-1.5">
                    <label htmlFor="unitType" className="text-sm font-bold text-gray-700">
                      {t.contact.formUnit} <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="unitType"
                      name="unitType"
                      required
                      value={formData.unitType}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold text-gray-700 bg-white transition-all"
                    >
                      <option value="" disabled>{t.contact.selectPlaceholder}</option>
                      <option value="2 BHK Apartment">{t.nav.flats}</option>
                      <option value="Single Room">{t.nav.rooms}</option>
                      <option value="Function/Event Hall">{t.nav.hall}</option>
                      <option value="General Query">{lang === 'en' ? 'General Query' : 'सामान्य पूछताछ'}</option>
                    </select>
                  </div>

                  {/* Message TextArea */}
                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-sm font-bold text-gray-700">
                      {t.contact.formMessage}
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows="4"
                      placeholder={lang === 'en' ? "Please describe your preferred move-in date or party function date details..." : "कृपया अपनी स्थानांतरित होने की तारीख या पार्टी समारोह विवरण लिखें..."}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold transition-all resize-none"
                    ></textarea>
                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2.5 py-4 rounded-xl font-extrabold text-white shadow-lg bg-blue-600 hover:bg-blue-700 shadow-blue-600/20 hover:shadow-blue-600/35 hover:-translate-y-0.5 transition-all"
                  >
                    <Send className="w-5 h-5" />
                    <span>{t.contact.submitBtn}</span>
                  </button>

                </form>
              </div>
            )}
          </div>

        </div>

        {/* Full-width Map Section */}
        <div className="mt-16 rounded-3xl overflow-hidden shadow-xl border border-gray-100/60 h-96 relative">
          <iframe
            src={propertyData.owner.googleMapsEmbed}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Google Maps Rekha Bhavan"
            className="w-full h-full"
          ></iframe>
        </div>

      </div>
    </section>
  );
}
