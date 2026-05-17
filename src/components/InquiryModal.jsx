import React, { useState, useEffect } from 'react';
import { X, Phone, Send, PhoneCall } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function InquiryModal({ isOpen, onClose, initialUnit, lang, t }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    unitType: '',
    message: ''
  });
  const [success, setSuccess] = useState(false);

  // Sync initial type when opened
  useEffect(() => {
    if (isOpen) {
      setFormData({
        name: '',
        phone: '',
        unitType: initialUnit === '2bhk' ? '2 BHK Apartment' :
                  initialUnit === 'room' ? 'Single Room' :
                  initialUnit === 'hall' ? 'Function/Event Hall' : 'General Query',
        message: ''
      });
      setSuccess(false);
      // Disable background scrolling
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, initialUnit]);

  if (!isOpen) return null;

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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden transform transition-all duration-300 scale-100">
        
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-blue-700 to-blue-500 px-6 py-5 text-white flex justify-between items-center">
          <div>
            <h3 className="text-lg font-extrabold">{t.contact.formTitle}</h3>
            <p className="text-xs text-blue-100 font-semibold mt-0.5">{propertyData.buildingName[lang]}</p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          {success ? (
            <div className="py-6 text-center space-y-5 animate-fadeIn">
              <div className="w-14 h-14 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center mx-auto mb-2 animate-bounce">
                <PhoneCall className="w-7 h-7" />
              </div>
              <h4 className="text-xl font-black text-gray-900">
                {lang === 'en' ? 'Thank You!' : 'धन्यवाद!'}
              </h4>
              <p className="text-sm font-semibold text-gray-600 leading-relaxed max-w-sm mx-auto">
                {lang === 'en'
                  ? `Your inquiry for a ${formData.unitType} is recorded. Please call the ${propertyData.owner.name[lang]} directly at ${propertyData.owner.phone} to confirm your booking.`
                  : `आपका ${formData.unitType} के लिए विवरण तैयार है। बुकिंग की पुष्टि के लिए ${propertyData.owner.name[lang]} से सीधे ${propertyData.owner.phone} पर संपर्क करें।`}
              </p>
              <div className="pt-3 max-w-xs mx-auto">
                <a
                  href={`tel:${propertyData.owner.phoneDial}`}
                  className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold shadow-md hover:scale-102 transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.hero.callNow}</span>
                </a>
              </div>
              <button
                onClick={() => setSuccess(false)}
                className="text-xs font-bold text-gray-400 hover:text-blue-600 transition-colors pt-1 block mx-auto underline"
              >
                {lang === 'en' ? 'Go Back' : 'वापस जाएँ'}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Quick Call Row */}
              <div className="p-4 rounded-2xl bg-blue-50/50 border border-blue-100 flex items-center justify-between text-left">
                <div>
                  <h4 className="text-sm font-extrabold text-blue-900">{lang === 'en' ? 'Want to call directly?' : 'सीधे बात करना चाहते हैं?'}</h4>
                  <p className="text-xs font-semibold text-gray-500 mt-1">{t.contact.timingVal}</p>
                </div>
                <a
                  href={`tel:${propertyData.owner.phoneDial}`}
                  className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl text-xs font-bold shadow-md hover:scale-105 transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>{t.hero.callNow}</span>
                </a>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="space-y-1.5">
                  <label htmlFor="modal-name" className="text-xs font-bold text-gray-700">
                    {t.contact.formName} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="modal-name"
                    name="name"
                    required
                    placeholder="Rahul Sharma"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-phone" className="text-xs font-bold text-gray-700">
                    {t.contact.formPhone} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    id="modal-phone"
                    name="phone"
                    required
                    placeholder="+91 99999 88888"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-unitType" className="text-xs font-bold text-gray-700">
                    {t.contact.formUnit} <span className="text-red-500">*</span>
                  </label>
                  <select
                    id="modal-unitType"
                    name="unitType"
                    required
                    value={formData.unitType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold text-gray-700 bg-white transition-all"
                  >
                    <option value="2 BHK Apartment">{t.nav.flats}</option>
                    <option value="Single Room">{t.nav.rooms}</option>
                    <option value="Function/Event Hall">{t.nav.hall}</option>
                    <option value="General Query">{lang === 'en' ? 'General Query' : 'सामान्य पूछताछ'}</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="modal-message" className="text-xs font-bold text-gray-700">
                    {t.contact.formMessage}
                  </label>
                  <textarea
                    id="modal-message"
                    name="message"
                    rows="3"
                    placeholder={lang === 'en' ? "E.g. moving in from next month..." : "जैसे अगले महीने से रहने आना चाहते हैं..."}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-600/20 focus:border-blue-600 text-sm font-semibold transition-all resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-bold text-white shadow-lg bg-blue-600 hover:bg-blue-700 shadow-blue-600/20 hover:shadow-blue-600/35 hover:-translate-y-0.5 transition-all"
                >
                  <Send className="w-4 h-4" />
                  <span>{t.contact.submitBtn}</span>
                </button>
              </form>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
