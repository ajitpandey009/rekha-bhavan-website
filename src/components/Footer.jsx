import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';
import { propertyData } from '../data/mockData';

export default function Footer({ lang, t }) {
  const quickLinks = [
    { name: t.nav.home, href: "#home" },
    { name: t.nav.flats, href: "#flats" },
    { name: t.nav.rooms, href: "#rooms" },
    { name: t.nav.hall, href: "#hall" },
    { name: t.nav.gallery, href: "#gallery" },
    { name: t.nav.contact, href: "#contact" }
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      targetElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-blue-950 text-gray-300 pt-16 pb-8 border-t border-blue-900/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-blue-900/40 text-left">
          
          {/* Column 1: Property Logo & Description */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-blue-600 to-blue-400 flex items-center justify-center text-white font-extrabold text-lg">
                A
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                {propertyData.buildingName[lang]}
              </span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed font-medium max-w-sm">
              {t.footer.desc}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm text-gray-400 hover:text-white transition-colors font-semibold"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact details summary */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-sm font-extrabold text-white uppercase tracking-wider">
              {t.footer.contactDetails}
            </h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-sm text-gray-400 font-semibold">
                <Phone className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href={`tel:${propertyData.owner.phoneDial}`} className="hover:text-white transition-colors">
                  {propertyData.owner.phone}
                </a>
              </li>
              <li className="flex items-center gap-3 text-sm text-gray-400 font-semibold">
                <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
                <a href={`mailto:${propertyData.owner.email}`} className="hover:text-white transition-colors">
                  {propertyData.owner.email}
                </a>
              </li>
              <li className="flex items-start gap-3 text-sm text-gray-400 font-semibold">
                <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  {propertyData.owner.address[lang]}
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500 font-semibold text-center sm:text-left">
            &copy; {new Date().getFullYear()} {propertyData.buildingName[lang]}. {t.footer.rights}
          </p>
          <div className="flex gap-4 text-xs font-semibold text-gray-500">
            <span>Manendragarh</span>
            <span>&bull;</span>
            <span>Chhattisgarh</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
