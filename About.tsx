import React from 'react';
import { COMPANY_INFO } from '../constants';
import { Target, Heart, Shield } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Header */}
      <div className="bg-gray-900 py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
             <img src="https://picsum.photos/1920/600?random=50" className="w-full h-full object-cover" alt="Clinic Background" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Us</h1>
          <p className="text-xl text-gray-300">Getting to know your dental care partners.</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-12 mb-20">
           <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Welcome to Somya Dental Clinic</h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                Located in the heart of Chandigarh, Somya Dental Clinic and Implant Centre is known for high-quality dental treatments delivered with compassion and precision. Our goal is simple: to give every patient a healthy, confident, and long-lasting smile.
              </p>
              <div className="bg-red-50 p-6 rounded-xl border-l-4 border-primary">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Our Mission</h3>
                <p className="text-gray-700">To provide reliable, ethical, and comfortable dental care for individuals and families across Chandigarh.</p>
              </div>
           </div>
           <div>
              <img src="/img/2.png" alt="Dental Interior" className="rounded-xl shadow-lg w-full h-64 object-cover" />
           </div>
        </div>

        {/* Doctor Profile */}
        <div className="mb-20">
          <div className="bg-gray-50 rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
             <div className="flex flex-col md:flex-row items-center gap-12">
                <div className="w-full md:w-1/3 flex justify-center">
                    <div className="relative">
                        <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-6"></div>
                        <img 
                            src={COMPANY_INFO.doctorImage} 
                            alt={COMPANY_INFO.doctor} 
                            className="w-full h-auto rounded-2xl shadow-2xl object-cover relative transform md:-rotate-2 hover:rotate-0 transition-transform duration-500 border-4 border-white" 
                        />
                    </div>
                </div>
                <div className="w-full md:w-2/3">
                    <div className="flex items-center gap-3 mb-2">
                        <span className="h-px w-8 bg-primary"></span>
                        <h3 className="text-primary font-bold uppercase tracking-wider text-sm">Meet the Expert</h3>
                    </div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">{COMPANY_INFO.doctor}</h2>
                    <p className="text-xl text-gray-500 font-medium mb-6">{COMPANY_INFO.doctorQual}</p>
                    
                    <p className="text-gray-600 leading-relaxed mb-8">
                        With years of clinical experience, Dr. Shweta specializes in preventive dentistry, cosmetic improvements, pain-free treatments, and advanced dental procedures. Her calm approach, clear communication, and focus on patient comfort make every visit stress-free.
                    </p>
                    
                    <div className="grid sm:grid-cols-2 gap-6">
                        <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm">
                            <Heart className="text-primary mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-gray-900">Patient-First Approach</h4>
                                <p className="text-sm text-gray-600 mt-1">We listen before we treat and explain every step.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm">
                            <Shield className="text-primary mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-gray-900">Ethical Practice</h4>
                                <p className="text-sm text-gray-600 mt-1">We recommend only what you truly need.</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 bg-white p-4 rounded-lg shadow-sm">
                            <Target className="text-primary mt-1 shrink-0" />
                            <div>
                                <h4 className="font-bold text-gray-900">Modern Precision</h4>
                                <p className="text-sm text-gray-600 mt-1">Advanced equipment for safe, accurate treatments.</p>
                            </div>
                        </div>
                    </div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;