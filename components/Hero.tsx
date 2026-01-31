
import React from 'react';
import { Page } from '../types';

interface HeroProps {
  onPageChange: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onPageChange }) => {
  return (
    <section className="relative h-[600px] flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/glo/pic1.jpg" 
          alt="Dental Clinic" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 to-blue-900/40"></div>
      </div>

      <div className="container max-w-7xl mx-auto px-4 relative z-10 text-white">
        <div className="max-w-2xl animate-fadeIn">
          <h2 className="text-amber-400 font-bold tracking-widest uppercase mb-4 text-sm md:text-base">
            Expert Dental Care in Accra
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Your Smile, <br /> <span className="text-amber-400">Our Priority</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-200 mb-10 leading-relaxed">
            Experience premium dental care at GlowWhite. From routine checkups to specialized treatments, 
            we combine modern technology with patient comfort to give you the perfect smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onPageChange('booking')}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-bold rounded-lg transition-all shadow-lg hover:shadow-amber-500/20"
            >
              Book an Appointment
            </button>
            <button 
              onClick={() => onPageChange('contact')}
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-bold rounded-lg transition-all backdrop-blur-sm border border-white/30"
            >
              Contact Us
            </button>
          </div>
        </div>
      </div>

      {/* Feature Badges */}
      <div className="absolute bottom-0 right-0 left-0 hidden lg:block">
        <div className="max-w-7xl mx-auto px-4">
          <div className="bg-white p-8 rounded-t-2xl shadow-2xl grid grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <i className="fas fa-clock text-xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Modern Care</h4>
                <p className="text-xs text-slate-500">Latest Dental Tech</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border-l pl-8">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <i className="fas fa-shield-alt text-xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Safe & Hygienic</h4>
                <p className="text-xs text-slate-500">Sterilized Equipment</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border-l pl-8">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <i className="fas fa-heart text-xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">Patient Comfort</h4>
                <p className="text-xs text-slate-500">Painless Procedures</p>
              </div>
            </div>
            <div className="flex items-center gap-4 border-l pl-8">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-blue-600">
                <i className="fas fa-map-marker-alt text-xl"></i>
              </div>
              <div>
                <h4 className="font-bold text-slate-900">North Legon</h4>
                <p className="text-xs text-slate-500">Accessible Location</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
