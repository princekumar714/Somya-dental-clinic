import React from 'react';
import Hero from '../components/Hero';
import ServiceCard from '../components/ServiceCard';
import Testimonials from '../components/Testimonials';
import { SERVICES, COMPANY_INFO } from '../constants';
import { CheckCircle2, Clock, Award, Star } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const Home: React.FC = () => {
  // Take top 6 services for homepage
  const featuredServices = SERVICES.slice(0, 6);

  return (
    <div className="space-y-0">
      <Hero />

      {/* Intro Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h4 className="text-primary font-bold uppercase tracking-wider text-sm">Welcome to Somya Dental</h4>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">Advanced Care, Personal Touch</h2>
              <p className="text-gray-600 leading-relaxed text-lg">
                Welcome to Somya Dental Clinic and Implant Centre, where your comfort and oral health come first. 
                Led by <span className="font-semibold text-gray-900">{COMPANY_INFO.doctor} ({COMPANY_INFO.doctorQual})</span>, 
                our clinic focuses on painless procedures, precise diagnosis, and personalized care.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {[
                  "Experienced and caring dentist",
                  "Latest tools & technology",
                  "Clean, hygienic environment",
                  "Complete range of treatments"
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-primary shrink-0" />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
              <div className="pt-6">
                 <NavLink to="/about" className="text-primary font-semibold hover:text-red-800 flex items-center gap-1 group">
                    Read More About Us 
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                 </NavLink>
              </div>
            </div>
            <div className="relative px-4 sm:px-0">
              <div className="absolute inset-0 bg-red-100 rounded-2xl transform rotate-3 scale-95 z-0"></div>
              <img 
                src={COMPANY_INFO.doctorImage}
                alt={COMPANY_INFO.doctor} 
                className="rounded-2xl shadow-2xl z-10 relative object-cover w-full max-w-md mx-auto border-4 border-white"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block border-l-4 border-primary">
                 <div className="flex items-center gap-4">
                    <div className="bg-red-100 p-3 rounded-full text-primary">
                        <Award size={32} />
                    </div>
                    <div>
                        <p className="text-3xl font-bold text-gray-900">10+</p>
                        <p className="text-sm text-gray-500 font-medium uppercase">Years Experience</p>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Featured Services</h2>
            <p className="text-gray-600">Complete dental care solutions tailored to your specific needs.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>

          <div className="text-center mt-12">
            <NavLink to="/services" className="inline-block px-8 py-3 border-2 border-primary text-primary font-bold rounded-lg hover:bg-primary hover:text-white transition-all">
              View All Services
            </NavLink>
          </div>
        </div>
      </section>

      <Testimonials />

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Healthy teeth start with the right care.</h2>
          <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto">
            Book an appointment today with Dr. Shweta Sharma and take the first step towards your perfect smile.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
             <NavLink 
                to="/contact" 
                className="bg-white text-primary px-8 py-4 rounded-lg font-bold text-lg hover:bg-gray-100 transition-colors shadow-lg"
             >
                Book Appointment
             </NavLink>
             <a 
                href={`tel:${COMPANY_INFO.phone.replace(/\s/g, '')}`} 
                className="bg-red-700 text-white border border-red-500 px-8 py-4 rounded-lg font-bold text-lg hover:bg-red-800 transition-colors flex items-center justify-center gap-2"
             >
                <Clock size={20} />
                Call Now
             </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;