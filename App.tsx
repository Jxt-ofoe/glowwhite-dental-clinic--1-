
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Hero from './components/Hero';
import { Page, BookingFormData } from './types';
import { SERVICES, PRICE_LIST, CLINIC_INFO } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');

  const handlePageChange = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'home':
        return (
          <>
            <Hero onPageChange={handlePageChange} />
            
            {/* Short Intro */}
            <section className="py-24 bg-white">
              <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-16">
                <div className="flex-1">
                  <div className="relative">
                    <img 
                      src="https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800" 
                      alt="Doctor Consultation" 
                      className="rounded-2xl shadow-2xl relative z-10 w-full h-auto object-cover aspect-[4/3]"
                    />
                    <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-amber-100 rounded-full -z-0"></div>
                  </div>
                </div>
                <div className="flex-1">
                  <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Welcome to GlowWhite</h2>
                  <h3 className="text-4xl font-bold text-blue-900 mb-6 leading-tight">Committed to Excellence in Dental Care</h3>
                  <p className="text-slate-600 mb-6 text-lg">
                    At GlowWhite Dental Clinic, we believe that a healthy smile is a beautiful smile. Located in the heart of North Legon, 
                    our clinic provides a serene and modern environment where patients receive professional and compassionate care.
                  </p>
                  <p className="text-slate-600 mb-8">
                    Our team of experienced dental professionals uses state-of-the-art equipment to ensure every procedure, from simple cleanings 
                    to complex surgeries, is performed with the highest precision and minimal discomfort.
                  </p>
                  <button 
                    onClick={() => handlePageChange('about')}
                    className="flex items-center gap-2 text-blue-800 font-bold border-b-2 border-blue-800 pb-1 hover:text-amber-500 hover:border-amber-500 transition-colors"
                  >
                    Learn More About Us <i className="fas fa-arrow-right"></i>
                  </button>
                </div>
              </div>
            </section>

            {/* Key Services Highlight */}
            <section className="py-24 bg-slate-50">
              <div className="max-w-7xl mx-auto px-4 text-center mb-16">
                <h3 className="text-3xl font-bold text-blue-900 mb-4">Our Specialized Services</h3>
                <p className="text-slate-600 max-w-2xl mx-auto">
                  We offer a wide range of dental services to meet the needs of every family member.
                </p>
              </div>
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
                {SERVICES.slice(1, 5).map(service => (
                  <div key={service.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all group overflow-hidden border-b-4 border-transparent hover:border-amber-500">
                    <div className="h-48 overflow-hidden relative">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur rounded-lg flex items-center justify-center text-blue-800 shadow-sm">
                        <i className={`fas ${service.icon}`}></i>
                      </div>
                    </div>
                    <div className="p-6">
                      <h4 className="text-lg font-bold text-blue-950 mb-3">{service.title}</h4>
                      <p className="text-slate-600 text-xs leading-relaxed mb-4 line-clamp-2">{service.description}</p>
                      <button onClick={() => handlePageChange('services')} className="text-blue-800 font-bold text-sm hover:text-amber-500 transition-colors">Read Details</button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="text-center mt-12">
                <button 
                  onClick={() => handlePageChange('services')}
                  className="px-8 py-3 bg-blue-900 text-white rounded-lg font-bold hover:bg-blue-800 shadow-lg hover:shadow-blue-900/20 transition-all"
                >
                  View All Services
                </button>
              </div>
            </section>
          </>
        );

      case 'about':
        return (
          <div className="animate-fadeIn">
            <section className="bg-blue-900 py-20 text-white text-center">
              <h2 className="text-4xl font-bold mb-4">About Our Clinic</h2>
              <p className="text-blue-200">GlowWhite Dental Clinic – Professional Excellence in North Legon</p>
            </section>
            
            <section className="py-20 bg-white">
              <div className="max-w-5xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-20">
                  <div>
                    <h3 className="text-3xl font-bold text-blue-900 mb-6">Patient-Centered Care</h3>
                    <p className="text-slate-600 mb-4 leading-relaxed">
                      Founded with a vision to redefine dental care in Accra, GlowWhite Dental Clinic focuses on four pillars: Patient Comfort, Hygiene, Professionalism, and Modern Technology.
                    </p>
                    <p className="text-slate-600 leading-relaxed">
                      We understand that many patients feel anxious about dental visits. That's why we've designed our clinic to be a calm, welcoming space where your concerns are listened to and addressed with patience.
                    </p>
                  </div>
                  <img src="https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800" alt="Modern Clinic" className="rounded-2xl shadow-lg aspect-video object-cover" />
                </div>

                <div className="bg-slate-50 p-12 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
                  <div>
                    <i className="fas fa-hand-holding-heart text-amber-500 text-4xl mb-4"></i>
                    <h4 className="text-xl font-bold text-blue-950 mb-2">Painless Tech</h4>
                    <p className="text-slate-500 text-sm">Modern techniques to minimize pain and recovery time.</p>
                  </div>
                  <div>
                    <i className="fas fa-microscope text-amber-500 text-4xl mb-4"></i>
                    <h4 className="text-xl font-bold text-blue-950 mb-2">High Standards</h4>
                    <p className="text-slate-500 text-sm">Strict adherence to international hygiene and safety protocols.</p>
                  </div>
                  <div>
                    <i className="fas fa-user-md text-amber-500 text-4xl mb-4"></i>
                    <h4 className="text-xl font-bold text-blue-950 mb-2">Expert Staff</h4>
                    <p className="text-slate-500 text-sm">Dedicated dental specialists with years of clinical experience.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );

      case 'services':
        return (
          <div className="animate-fadeIn">
            <section className="bg-blue-900 py-20 text-white text-center">
              <h2 className="text-4xl font-bold mb-4">Our Services</h2>
              <p className="text-blue-200">Comprehensive dental solutions for your whole family</p>
            </section>
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-10">
                {SERVICES.map(service => (
                  <div key={service.id} className="flex flex-col bg-white border rounded-2xl overflow-hidden hover:shadow-2xl transition-all hover:border-amber-400 group">
                    <div className="h-56 overflow-hidden relative">
                      <img src={service.image} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-black/60 to-transparent"></div>
                      <div className="absolute bottom-4 left-6 text-white flex items-center gap-3">
                        <i className={`fas ${service.icon} text-amber-400 text-xl`}></i>
                        <h4 className="text-xl font-bold">{service.title}</h4>
                      </div>
                    </div>
                    <div className="p-8">
                      <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.description}</p>
                      <button 
                        onClick={() => handlePageChange('booking')}
                        className="text-blue-800 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                      >
                        Book Appointment <i className="fas fa-chevron-right text-xs"></i>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        );

      case 'prices':
        return (
          <div className="animate-fadeIn">
            <section className="bg-blue-900 py-20 text-white text-center">
              <h2 className="text-4xl font-bold mb-4">Price List</h2>
              <p className="text-blue-200">Transparent pricing for all our procedures (GHS)</p>
            </section>
            <section className="py-20 bg-white">
              <div className="max-w-4xl mx-auto px-4">
                <div className="bg-blue-50 border border-blue-100 p-4 rounded-lg mb-8 text-blue-800 text-sm flex gap-3">
                  <i className="fas fa-info-circle mt-1"></i>
                  <p>Please note that these prices are estimates and may vary based on the complexity of each individual case. A final quote will be provided after consultation.</p>
                </div>
                
                <div className="space-y-12">
                  {PRICE_LIST.map((category, idx) => (
                    <div key={idx}>
                      <h3 className="text-2xl font-bold text-blue-950 mb-6 flex items-center gap-3">
                        <span className="w-2 h-8 bg-amber-400 rounded-full"></span>
                        {category.category}
                      </h3>
                      <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
                        <table className="w-full text-left">
                          <thead>
                            <tr className="bg-slate-50 border-b">
                              <th className="px-6 py-4 font-bold text-slate-700">Procedure</th>
                              <th className="px-6 py-4 font-bold text-slate-700 text-right">Price (GHS)</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y">
                            {category.items.map((item, i) => (
                              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                                <td className="px-6 py-4 text-slate-600">{item.name}</td>
                                <td className="px-6 py-4 text-blue-900 font-bold text-right">₵ {item.price}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          </div>
        );

      case 'booking':
        return <BookingPage />;

      case 'contact':
        return <ContactPage />;

      default:
        return <Hero onPageChange={handlePageChange} />;
    }
  };

  return (
    <Layout currentPage={currentPage} onPageChange={handlePageChange}>
      {renderContent()}
    </Layout>
  );
};

interface ValidationErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  date?: string;
}

const BookingPage: React.FC = () => {
  const [formData, setFormData] = useState<BookingFormData>({
    fullName: '',
    phone: '',
    email: '',
    date: '',
    message: ''
  });
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [showModal, setShowModal] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = (data: BookingFormData) => {
    const newErrors: ValidationErrors = {};
    
    // Full Name
    if (!data.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (data.fullName.trim().length < 2) {
      newErrors.fullName = 'Please enter your full name';
    }

    // Phone
    const phoneDigits = data.phone.replace(/\D/g, '');
    if (!data.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (phoneDigits.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    // Email (optional, but validate format if present)
    if (data.email.trim()) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(data.email)) {
        newErrors.email = 'Please enter a valid email address';
      }
    }

    // Date
    if (!data.date) {
      newErrors.date = 'Appointment date is required';
    } else {
      const selectedDate = new Date(data.date);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.date = 'Appointment cannot be in the past';
      }
    }

    return newErrors;
  };

  useEffect(() => {
    const newErrors = validate(formData);
    setErrors(newErrors);
  }, [formData]);

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalErrors = validate(formData);
    if (Object.keys(finalErrors).length === 0) {
      setShowModal(true);
    } else {
      setErrors(finalErrors);
      setTouched({
        fullName: true,
        phone: true,
        email: true,
        date: true
      });
    }
  };

  const handleFinalConfirm = () => {
    setShowModal(false);
    setSubmitted(true);
    const text = `Hello GlowWhite Dental! I would like to book an appointment.\nName: ${formData.fullName}\nPhone: ${formData.phone}\nDate: ${formData.date}\nMessage: ${formData.message}`;
    const waUrl = `https://wa.me/${CLINIC_INFO.whatsapp}?text=${encodeURIComponent(text)}`;
    setTimeout(() => {
      window.open(waUrl, '_blank');
    }, 2000);
  };

  const isFormValid = Object.keys(validate(formData)).length === 0;

  if (submitted) {
    return (
      <div className="py-32 text-center px-4 animate-fadeIn">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl mx-auto mb-6">
          <i className="fas fa-check"></i>
        </div>
        <h2 className="text-3xl font-bold text-blue-900 mb-4">Request Sent Successfully!</h2>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Thank you, {formData.fullName}. We have received your request and are redirecting you to WhatsApp to confirm your slot immediately.
        </p>
        <div className="flex justify-center items-center gap-2 text-slate-400">
          <div className="w-4 h-4 border-2 border-slate-300 border-t-blue-500 rounded-full animate-spin"></div>
          <span>Redirecting to WhatsApp...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-fadeIn relative">
      <section className="bg-blue-900 py-20 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Book an Appointment</h2>
        <p className="text-blue-200">Start your journey to a brighter smile today</p>
      </section>
      
      <section className="py-20 bg-white">
        <div className="max-w-2xl mx-auto px-4">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Full Name *</label>
                <input 
                  type="text" 
                  value={formData.fullName}
                  onChange={e => setFormData({...formData, fullName: e.target.value})}
                  onBlur={() => handleBlur('fullName')}
                  className={`w-full px-4 py-3 rounded-lg border outline-none transition-all ${
                    touched.fullName && errors.fullName ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'focus:ring-2 focus:ring-blue-500'
                  }`}
                  placeholder="John Doe"
                />
                {touched.fullName && errors.fullName && <p className="mt-1 text-xs text-red-500 font-medium">{errors.fullName}</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Phone Number *</label>
                <input 
                  type="tel" 
                  value={formData.phone}
                  onChange={e => setFormData({...formData, phone: e.target.value})}
                  onBlur={() => handleBlur('phone')}
                  className={`w-full px-4 py-3 rounded-lg border outline-none transition-all ${
                    touched.phone && errors.phone ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'focus:ring-2 focus:ring-blue-500'
                  }`}
                  placeholder="024 000 0000"
                />
                {touched.phone && errors.phone && <p className="mt-1 text-xs text-red-500 font-medium">{errors.phone}</p>}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  onBlur={() => handleBlur('email')}
                  className={`w-full px-4 py-3 rounded-lg border outline-none transition-all ${
                    touched.email && errors.email ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'focus:ring-2 focus:ring-blue-500'
                  }`}
                  placeholder="john@example.com"
                />
                {touched.email && errors.email && <p className="mt-1 text-xs text-red-500 font-medium">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Preferred Date *</label>
                <input 
                  type="date" 
                  value={formData.date}
                  onChange={e => setFormData({...formData, date: e.target.value})}
                  onBlur={() => handleBlur('date')}
                  className={`w-full px-4 py-3 rounded-lg border outline-none transition-all ${
                    touched.date && errors.date ? 'border-red-500 focus:ring-2 focus:ring-red-200' : 'focus:ring-2 focus:ring-blue-500'
                  }`}
                />
                {touched.date && errors.date && <p className="mt-1 text-xs text-red-500 font-medium">{errors.date}</p>}
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2">Message / Reason for visit</label>
              <textarea 
                rows={4}
                value={formData.message}
                onChange={e => setFormData({...formData, message: e.target.value})}
                className="w-full px-4 py-3 rounded-lg border focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                placeholder="Briefly describe your dental concern..."
              ></textarea>
            </div>

            <button 
              type="submit"
              disabled={!isFormValid && Object.keys(touched).length > 0}
              className={`w-full py-4 font-bold rounded-lg transition-all shadow-lg ${
                isFormValid 
                ? 'bg-blue-900 text-white hover:bg-blue-800 hover:shadow-blue-900/20' 
                : 'bg-slate-200 text-slate-500 cursor-not-allowed'
              }`}
            >
              Confirm Appointment Request
            </button>
          </form>
        </div>
      </section>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-blue-950/60 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden animate-slideUp">
            <div className="bg-blue-900 py-6 px-8 text-white">
              <h3 className="text-xl font-bold">Review Your Booking</h3>
              <p className="text-blue-200 text-sm">Please confirm your details before we redirect you.</p>
            </div>
            <div className="p-8 space-y-4">
              <div className="grid grid-cols-3 gap-2 border-b pb-3">
                <span className="text-slate-500 text-sm font-medium">Name:</span>
                <span className="text-slate-900 text-sm font-bold col-span-2">{formData.fullName}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-b pb-3">
                <span className="text-slate-500 text-sm font-medium">Phone:</span>
                <span className="text-slate-900 text-sm font-bold col-span-2">{formData.phone}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-b pb-3">
                <span className="text-slate-500 text-sm font-medium">Email:</span>
                <span className="text-slate-900 text-sm font-bold col-span-2">{formData.email || 'N/A'}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 border-b pb-3">
                <span className="text-slate-500 text-sm font-medium">Date:</span>
                <span className="text-slate-900 text-sm font-bold col-span-2">{formData.date ? new Date(formData.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'N/A'}</span>
              </div>
              {formData.message && (
                <div className="pt-2">
                  <span className="text-slate-500 text-sm font-medium block mb-1">Message:</span>
                  <p className="text-slate-700 text-sm italic bg-slate-50 p-3 rounded-lg border border-slate-100">"{formData.message}"</p>
                </div>
              )}
              
              <div className="flex flex-col gap-3 pt-6">
                <button 
                  onClick={handleFinalConfirm}
                  className="w-full py-4 bg-blue-900 text-white font-bold rounded-xl flex items-center justify-center gap-3 hover:bg-blue-800 transition-all shadow-lg active:scale-95"
                >
                  <i className="fab fa-whatsapp text-xl"></i>
                  Send to WhatsApp
                </button>
                <button 
                  onClick={() => setShowModal(false)}
                  className="w-full py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-all"
                >
                  Go Back & Edit
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ContactPage: React.FC = () => {
  return (
    <div className="animate-fadeIn">
      <section className="bg-blue-900 py-20 text-white text-center">
        <h2 className="text-4xl font-bold mb-4">Contact Us</h2>
        <p className="text-blue-200">We're here to help you smile brighter</p>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <h3 className="text-3xl font-bold text-blue-900 mb-8">Get In Touch</h3>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-800 shrink-0">
                    <i className="fas fa-location-dot"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Our Location</h4>
                    <p className="text-slate-600">{CLINIC_INFO.location}</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center text-blue-800 shrink-0">
                    <i className="fas fa-phone"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">Call Us Directly</h4>
                    <div className="flex flex-col text-slate-600">
                      {CLINIC_INFO.phones.map(p => (
                        <a key={p} href={`tel:${p}`} className="hover:text-amber-500">{p}</a>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 shrink-0">
                    <i className="fab fa-whatsapp"></i>
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">WhatsApp Chat</h4>
                    <a href={`https://wa.me/${CLINIC_INFO.whatsapp}`} target="_blank" rel="noreferrer" className="text-slate-600 hover:text-green-600">Message on WhatsApp</a>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="font-bold text-blue-900 mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href={CLINIC_INFO.social.facebook} target="_blank" rel="noreferrer" className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-blue-800 hover:bg-blue-800 hover:text-white transition-all">
                  <i className="fab fa-facebook-f text-xl"></i>
                </a>
                <a href={CLINIC_INFO.social.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-pink-600 hover:bg-pink-600 hover:text-white transition-all">
                  <i className="fab fa-instagram text-xl"></i>
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border shadow-xl h-[450px]">
            {/* Google Map Placeholder Iframe */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15881.246479707923!2d-0.1818165!3d5.6669915!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfdf9c9500000001%3A0x8670c538a7c2e008!2sNorth%20Legon%2C%20Accra!5e0!3m2!1sen!2sgh!4v1700000000000!5m2!1sen!2sgh" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
