import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Mail, Phone, MapPin, ShieldCheck, Heart } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="relative mt-20 border-t border-[#E8E1D6] bg-offwhite-dark pt-16 pb-8">
      {/* Decorative gold line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-royal to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-offwhite flex items-center justify-center border border-[#E8E1D6] text-royal shadow-sm">
                <svg className="w-5.5 h-5.5 stroke-current" viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  {/* House outline */}
                  <path d="M3 10.5L12 3l9 7.5v9.5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-9.5z" />
                  {/* Window with 4 panes */}
                  <rect x="9" y="11" width="6" height="6" rx="0.5" />
                  <path d="M12 11v6" />
                  <path d="M9 14h6" />
                  {/* WiFi signal on top right */}
                  <path d="M17 5a3 3 0 0 1 3-3" strokeWidth="1.5" />
                  <path d="M15 7a6 6 0 0 1 6-6" strokeWidth="1.5" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-extrabold tracking-wider text-navy leading-none">
                  SmartNest
                </span>
                <span className="text-[7.5px] font-bold text-navy-light uppercase tracking-widest mt-1.5 leading-none">
                  Smart Living, Simplified
                </span>
              </div>
            </div>
            <p className="text-navy-light text-sm leading-relaxed">
              Elevating standard homes into premium, secure, luxury automated spaces. We integrate advanced technology with high-end architecture for seamless control.
            </p>
            <div className="flex items-center gap-2 text-royal text-sm font-semibold">
              <ShieldCheck size={16} />
              <span>Certified Installations & Support</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-navy text-sm font-bold uppercase tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/home" className="text-navy-light hover:text-royal transition">Home</Link>
              </li>
              <li>
                <Link to="/products" className="text-navy-light hover:text-royal transition">Explore Catalog</Link>
              </li>
              <li>
                <Link to="/categories" className="text-navy-light hover:text-royal transition">Categories</Link>
              </li>
              <li>
                <Link to="/brands" className="text-navy-light hover:text-royal transition">Supported Brands</Link>
              </li>
              <li>
                <Link to="/about" className="text-navy-light hover:text-royal transition">About SmartNest</Link>
              </li>
            </ul>
          </div>

          {/* Solutions Category list */}
          <div>
            <h4 className="text-navy text-sm font-bold uppercase tracking-wider mb-6">Solutions</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/products?category=digital-door-locks" className="text-navy-light hover:text-royal transition">Digital Door Locks</Link>
              </li>
              <li>
                <Link to="/products?category=cctv-cameras" className="text-navy-light hover:text-royal transition">CCTV Surveillance</Link>
              </li>
              <li>
                <Link to="/products?category=touch-panels" className="text-navy-light hover:text-royal transition">Control Touch Panels</Link>
              </li>
              <li>
                <Link to="/products?category=lighting-control" className="text-navy-light hover:text-royal transition">Lighting Automation</Link>
              </li>
              <li>
                <Link to="/products?category=curtain-automation" className="text-navy-light hover:text-royal transition">Smart Curtain Motors</Link>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <h4 className="text-navy text-sm font-bold uppercase tracking-wider mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-navy-light">
              <li className="flex gap-3">
                <MapPin size={18} className="text-royal shrink-0" />
                <span>102 Premium Arcade, Link Road, Mumbai, MH - 400053, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-royal shrink-0" />
                <span>+91 82619 36781</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-royal shrink-0" />
                <span>info@smartnest.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E8E1D6] mt-16 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-navy-light/80">
          <p>&copy; {new Date().getFullYear()} SmartNest. All rights reserved. Platform showcasing luxury automation solutions.</p>
          <p className="flex items-center gap-1">
            Made with <Heart size={12} className="text-rose-500 fill-rose-500" /> for luxury smart homes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
