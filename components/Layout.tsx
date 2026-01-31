
import React, { useState } from 'react';
import { Page } from '../types';
import { CLINIC_INFO } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onPageChange }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; value: Page }[] = [
    { label: 'Home', value: 'home' },
    { label: 'About', value: 'about' },
    { label: 'Services', value: 'services' },
    { label: 'Prices', value: 'prices' },
    { label: 'Booking', value: 'booking' },
    { label: 'Contact', value: 'contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <div className="bg-blue-900 text-white py-2 px-4 text-sm hidden md:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex gap-6">
            <span className="flex items-center gap-2">
              <i className="fas fa-phone"></i> {CLINIC_INFO.phones[0]}
            </span>
            <span className="flex items-center gap-2">
              <i className="fas fa-location-dot"></i> North Legon, Accra
            </span>
          </div>
          <div className="flex gap-4">
            <a href={CLINIC_INFO.social.facebook} target="_blank" rel="noreferrer"><i className="fab fa-facebook-f"></i></a>
            <a href={CLINIC_INFO.social.instagram} target="_blank" rel="noreferrer"><i className="fab fa-instagram"></i></a>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <header className="sticky top-0 bg-white shadow-sm z-50">
        <div className="max-w-7xl mx-auto px-4 h-20 flex justify-between items-center">
          <div 
            className="flex items-center gap-3 cursor-pointer" 
            onClick={() => onPageChange('home')}
          >
            <div className="bg-blue-800 p-2 rounded-lg">
              <i className="fas fa-tooth text-white text-2xl"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold text-blue-900 leading-none">GLOWWHITE</h1>
              <p className="text-xs text-amber-500 font-semibold tracking-widest uppercase">Dental Clinic</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onPageChange(item.value)}
                className={`text-sm font-semibold transition-colors ${
                  currentPage === item.value 
                    ? 'text-blue-800 border-b-2 border-amber-500' 
                    : 'text-slate-600 hover:text-blue-800'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-slate-700"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} text-2xl`}></i>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t py-4 px-6 flex flex-col gap-4 animate-fadeIn">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onPageChange(item.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`text-left font-medium py-2 ${
                  currentPage === item.value ? 'text-blue-800' : 'text-slate-600'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-blue-950 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <i className="fas fa-tooth text-3xl text-amber-400"></i>
              <div>
                <h3 className="text-xl font-bold leading-none">GLOWWHITE</h3>
                <p className="text-xs text-amber-400 font-semibold tracking-widest uppercase">Dental Clinic</p>
              </div>
            </div>
            <p className="text-slate-300 mb-6">
              Providing world-class dental care in the heart of North Legon. Your smile is our top priority.
            </p>
            <div className="flex gap-4">
               <a href={CLINIC_INFO.social.facebook} className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <i className="fab fa-facebook-f"></i>
               </a>
               <a href={CLINIC_INFO.social.instagram} className="w-10 h-10 rounded-full bg-blue-900 flex items-center justify-center hover:bg-amber-500 transition-colors">
                <i className="fab fa-instagram"></i>
               </a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-900 pb-2">Quick Links</h4>
            <ul className="space-y-3 text-slate-300">
              <li><button onClick={() => onPageChange('home')} className="hover:text-amber-400">Home</button></li>
              <li><button onClick={() => onPageChange('about')} className="hover:text-amber-400">About Us</button></li>
              <li><button onClick={() => onPageChange('services')} className="hover:text-amber-400">Services</button></li>
              <li><button onClick={() => onPageChange('prices')} className="hover:text-amber-400">Price List</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-900 pb-2">Our Services</h4>
            <ul className="space-y-3 text-slate-300">
              <li>Scaling & Polishing</li>
              <li>Teeth Whitening</li>
              <li>Root Canal Treatment</li>
              <li>Braces & Aligners</li>
              <li>Dental Implants</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6 border-b border-blue-900 pb-2">Contact Us</h4>
            <ul className="space-y-4 text-slate-300">
              <li className="flex gap-3">
                <i className="fas fa-map-marker-alt text-amber-400 mt-1"></i>
                <span>{CLINIC_INFO.location}</span>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-phone text-amber-400 mt-1"></i>
                <div className="flex flex-col">
                  {CLINIC_INFO.phones.map(p => <span key={p}>{p}</span>)}
                </div>
              </li>
              <li className="flex gap-3">
                <i className="fas fa-envelope text-amber-400 mt-1"></i>
                <span>{CLINIC_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-blue-900 text-center text-slate-400 text-sm">
          <p>&copy; {new Date().getFullYear()} GlowWhite Dental Clinic. All Rights Reserved.</p>
        </div>
      </footer>

      {/* Floating Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col gap-3 z-40">
        <a 
          href={`tel:${CLINIC_INFO.phones[0]}`}
          className="md:hidden w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg animate-bounce"
        >
          <i className="fas fa-phone text-xl"></i>
        </a>
        <a 
          href={`https://wa.me/${CLINIC_INFO.whatsapp}`}
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-green-600 transition-all hover:scale-110"
        >
          <i className="fab fa-whatsapp text-3xl"></i>
        </a>
      </div>
    </div>
  );
};

export default Layout;
