import { Facebook, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import logoImage from '../../imports/Art_1.png';
import tiktokLogo from '../../imports/image-3.png';

interface FooterNewProps {
  onNavigate?: (page: string) => void;
}

export function FooterNew({ onNavigate }: FooterNewProps) {
  const footerLinks = {
    'Company': [
      { name: 'About', page: 'about' },
      { name: 'Services', page: 'services' },
      { name: 'Rates', page: 'rates' },
      { name: 'Location', page: 'location' },
    ],
    'Support': [
      { name: 'Contact', page: 'contact' },
      { name: 'FAQ', page: 'faq' },
    ],
    'Legal': [
      { name: 'Legal & Compliance', page: 'legal' },
    ],
  };

  const handleLinkClick = (page: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate(page);
      window.scrollTo(0, 0);
    }
  };

  return (
    <footer className="relative bg-white border-t border-gray-200 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <img
                src={logoImage}
                alt="Money Home"
                className="h-10 w-auto object-contain"
              />
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed max-w-sm">
              Fast, transparent currency exchange backed by 20+ years of experience. Safe, convenient, and reliable.
            </p>
            
            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-600 hover:text-[#DA291C] transition-colors">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">Timor-Leste</span>
              </div>
              <div className="flex items-center gap-3 text-gray-600 hover:text-[#DA291C] transition-colors">
                <Mail className="w-4 h-4" />
                <span className="text-sm">admin@moneyhomeexc.com</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-black font-medium mb-4">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <a
                      href={`/${link.page}`}
                      onClick={(e) => handleLinkClick(link.page, e)}
                      className="text-sm text-gray-600 hover:text-[#DA291C] transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200" />

        {/* Footer Tagline */}
        <div className="py-6 text-center border-b border-gray-200">
          <p className="text-sm text-gray-600">
            Money Home is upgrading systems and expanding partnerships —{' '}
            <a
              href="/about#our-future"
              onClick={(e) => {
                e.preventDefault();
                if (onNavigate) {
                  onNavigate('about');
                  // Wait for navigation, then scroll to section
                  setTimeout(() => {
                    const element = document.getElementById('our-future');
                    if (element) {
                      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }, 100);
                }
              }}
              className="text-[#DA291C] hover:text-[#8F0202] underline underline-offset-2 transition-colors duration-300"
            >
              see our future plans
            </a>
            .
          </p>
        </div>

        {/* Bottom Footer */}
        <div className="py-8 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <p className="text-sm text-gray-500">
            @2026 Money Home Remit LDA All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#DA291C] hover:bg-gray-50 hover:border-[#DA291C]/30 transition-all duration-300"
            >
              <Facebook className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#DA291C] hover:bg-gray-50 hover:border-[#DA291C]/30 transition-all duration-300"
            >
              <Instagram className="w-4 h-4" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-xl bg-gray-100 border border-gray-200 flex items-center justify-center text-gray-600 hover:text-[#DA291C] hover:bg-gray-50 hover:border-[#DA291C]/30 transition-all duration-300"
            >
              <img src={tiktokLogo} alt="TikTok" className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
